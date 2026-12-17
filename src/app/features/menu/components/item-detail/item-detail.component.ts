import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MessageService } from 'primeng/api';

import { MenuItem } from '../../../../core/models/menu-item.model';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-item-detail',
  templateUrl: './item-detail.component.html',
  styleUrls: ['./item-detail.component.scss']
})
export class ItemDetailComponent implements OnChanges {
  @Input() item: MenuItem | null = null;
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();

  quantity = 1;
  specialInstructions = '';

  constructor(
    private readonly cartService: CartService,
    private readonly messageService: MessageService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['item'] && this.item) {
      this.quantity = 1;
      this.specialInstructions = '';
    }
  }

  get totalPrice(): number {
    return (this.item?.price ?? 0) * this.quantity;
  }

  updateQuantity(value: number): void {
    this.quantity = Math.max(1, value);
  }

  addToCart(): void {
    if (!this.item) {
      return;
    }

    this.cartService.addItem(this.item, this.quantity, this.specialInstructions);
    this.messageService.add({
      severity: 'success',
      summary: 'Added to cart',
      detail: `${this.quantity} x ${this.item.name}`,
      life: 2000
    });
    this.dismiss();
  }

  dismiss(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.closed.emit();
  }
}
