import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { ConfirmationService } from 'primeng/api';

import { CartService } from '../../core/services/cart.service';
import { MenuService } from '../../core/services/menu.service';
import { CartItem } from '../../core/models/cart-item.model';
import { RestaurantInfo } from '../../core/models/restaurant.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  items$!: Observable<CartItem[]>;
  subtotal$!: Observable<number>;
  restaurant$!: Observable<RestaurantInfo>;
  amountToFreeDelivery$!: Observable<number>;

  constructor(
    private readonly cartService: CartService,
    private readonly menuService: MenuService,
    private readonly confirmationService: ConfirmationService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.items$ = this.cartService.items$;
    this.subtotal$ = this.cartService.subtotal$;
    this.restaurant$ = this.menuService.getRestaurant();

    this.amountToFreeDelivery$ = combineLatest([this.subtotal$, this.restaurant$]).pipe(
      map(([subtotal, restaurant]) => Math.max(restaurant.freeDeliveryThreshold - subtotal, 0))
    );
  }

  optionsSummary(item: CartItem): string {
    return item.selectedOptions.map((option) => option.optionLabel).join(', ');
  }

  updateQuantity(cartItemId: string, quantity: number): void {
    this.cartService.updateQuantity(cartItemId, quantity);
  }

  removeItem(cartItemId: string): void {
    this.cartService.removeItem(cartItemId);
  }

  confirmClearCart(): void {
    this.confirmationService.confirm({
      header: 'Clear cart?',
      message: 'This will remove all items from your cart.',
      acceptLabel: 'Clear cart',
      rejectLabel: 'Cancel',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => this.cartService.clearCart()
    });
  }

  goToCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}
