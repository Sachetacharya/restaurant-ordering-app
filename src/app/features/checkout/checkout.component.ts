import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable, Subject, combineLatest } from 'rxjs';
import { map, startWith, takeUntil } from 'rxjs/operators';
import { MessageService } from 'primeng/api';

import { CartService } from '../../core/services/cart.service';
import { MenuService } from '../../core/services/menu.service';
import { OrderService } from '../../core/services/order.service';
import { CartItem } from '../../core/models/cart-item.model';
import { RestaurantInfo } from '../../core/models/restaurant.model';
import { FulfillmentType, OrderTotals } from '../../core/models/order.model';
import { calculateTotals } from '../../core/utils/pricing.util';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  items$!: Observable<CartItem[]>;
  totals$!: Observable<OrderTotals>;
  restaurant$!: Observable<RestaurantInfo>;
  submitting = false;

  private readonly destroyed$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly cartService: CartService,
    private readonly menuService: MenuService,
    private readonly orderService: OrderService,
    private readonly messageService: MessageService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    if (!this.cartService.snapshot.length) {
      this.router.navigate(['/cart']);
      return;
    }

    this.items$ = this.cartService.items$;
    this.restaurant$ = this.menuService.getRestaurant();

    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+()\-\s]{7,15}$/)]],
      email: ['', [Validators.required, Validators.email]],
      fulfillmentType: ['delivery' as FulfillmentType, Validators.required],
      address: this.fb.group({
        line1: ['', Validators.required],
        line2: [''],
        city: ['', Validators.required],
        postalCode: ['', Validators.required],
        instructions: ['']
      })
    });

    const addressGroup = this.form.get('address') as FormGroup;

    this.form
      .get('fulfillmentType')!
      .valueChanges.pipe(startWith(this.form.get('fulfillmentType')!.value), takeUntil(this.destroyed$))
      .subscribe((type: FulfillmentType) => {
        if (type === 'pickup') {
          addressGroup.disable({ emitEvent: false });
        } else {
          addressGroup.enable({ emitEvent: false });
        }
      });

    this.totals$ = combineLatest([
      this.cartService.subtotal$,
      this.restaurant$,
      this.form.get('fulfillmentType')!.valueChanges.pipe(
        startWith(this.form.get('fulfillmentType')!.value)
      )
    ]).pipe(
      map(([subtotal, restaurant, fulfillmentType]) =>
        calculateTotals(
          subtotal,
          fulfillmentType,
          restaurant.deliveryFee,
          restaurant.freeDeliveryThreshold,
          restaurant.taxRate
        )
      )
    );
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  get fulfillmentType(): FulfillmentType {
    return this.form.get('fulfillmentType')!.value;
  }

  isInvalid(controlPath: string): boolean {
    const control = this.form.get(controlPath);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  placeOrder(totals: OrderTotals): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Missing details',
        detail: 'Please check the highlighted fields before placing your order.'
      });
      return;
    }

    this.submitting = true;
    const value = this.form.getRawValue();
    const items = this.cartService.snapshot;

    const order = this.orderService.placeOrder(
      items,
      value.fulfillmentType,
      { fullName: value.fullName, phone: value.phone, email: value.email },
      totals,
      value.fulfillmentType === 'delivery' ? value.address : undefined
    );

    this.cartService.clearCart();
    this.router.navigate(['/orders'], { state: { order } });
  }
}
