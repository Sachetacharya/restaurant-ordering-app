import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MessageService } from 'primeng/api';

import { MenuItem, MenuItemOptionGroup, SelectedOption } from '../../../../core/models/menu-item.model';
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
  selections: Record<string, string[]> = {};
  attemptedAdd = false;

  constructor(
    private readonly cartService: CartService,
    private readonly messageService: MessageService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['item'] && this.item) {
      this.resetState();
    }
  }

  get unitPrice(): number {
    if (!this.item) {
      return 0;
    }
    const optionsTotal = Object.values(this.selections)
      .flat()
      .reduce((sum, optionId) => sum + this.priceDeltaFor(optionId), 0);
    return this.item.price + optionsTotal;
  }

  get totalPrice(): number {
    return this.unitPrice * this.quantity;
  }

  get isValid(): boolean {
    if (!this.item?.optionGroups) {
      return true;
    }
    return this.item.optionGroups
      .filter((group) => group.required)
      .every((group) => (this.selections[group.id]?.length ?? 0) > 0);
  }

  isSelected(groupId: string, optionId: string): boolean {
    return !!this.selections[groupId]?.includes(optionId);
  }

  isGroupInvalid(group: MenuItemOptionGroup): boolean {
    return this.attemptedAdd && group.required && (this.selections[group.id]?.length ?? 0) === 0;
  }

  selectSingle(groupId: string, optionId: string): void {
    this.selections = { ...this.selections, [groupId]: [optionId] };
  }

  toggleMultiple(groupId: string, optionId: string): void {
    const current = this.selections[groupId] ?? [];
    const next = current.includes(optionId)
      ? current.filter((id) => id !== optionId)
      : [...current, optionId];
    this.selections = { ...this.selections, [groupId]: next };
  }

  updateQuantity(value: number): void {
    this.quantity = Math.max(1, value);
  }

  addToCart(): void {
    this.attemptedAdd = true;
    if (!this.item || !this.isValid) {
      return;
    }

    const selectedOptions: SelectedOption[] = [];
    for (const group of this.item.optionGroups ?? []) {
      for (const optionId of this.selections[group.id] ?? []) {
        const option = group.options.find((o) => o.id === optionId);
        if (option) {
          selectedOptions.push({
            groupId: group.id,
            groupLabel: group.label,
            optionId: option.id,
            optionLabel: option.label,
            priceDelta: option.priceDelta
          });
        }
      }
    }

    this.cartService.addItem(this.item, this.quantity, selectedOptions, this.specialInstructions);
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

  private priceDeltaFor(optionId: string): number {
    for (const group of this.item?.optionGroups ?? []) {
      const option = group.options.find((o) => o.id === optionId);
      if (option) {
        return option.priceDelta;
      }
    }
    return 0;
  }

  private resetState(): void {
    this.quantity = 1;
    this.specialInstructions = '';
    this.selections = {};
    this.attemptedAdd = false;
  }
}
