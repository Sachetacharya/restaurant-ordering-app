import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { CartItem } from '../models/cart-item.model';
import { MenuItem } from '../models/menu-item.model';

const STORAGE_KEY = 'restaurant-ordering-app.cart.v1';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.restoreFromStorage());
  readonly items$: Observable<CartItem[]> = this.itemsSubject.asObservable();

  readonly itemCount$: Observable<number> = this.items$.pipe(
    map((items) => items.reduce((sum, item) => sum + item.quantity, 0))
  );

  readonly subtotal$: Observable<number> = this.items$.pipe(
    map((items) => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0))
  );

  get snapshot(): CartItem[] {
    return this.itemsSubject.value;
  }

  addItem(menuItem: MenuItem, quantity: number, specialInstructions = ''): void {
    const cartItemId = this.buildCartItemId(menuItem.id, specialInstructions);

    const items = [...this.itemsSubject.value];
    const existingIndex = items.findIndex((item) => item.cartItemId === cartItemId);

    if (existingIndex > -1) {
      items[existingIndex] = {
        ...items[existingIndex],
        quantity: items[existingIndex].quantity + quantity
      };
    } else {
      items.push({
        cartItemId,
        menuItem,
        quantity,
        specialInstructions,
        unitPrice: menuItem.price
      });
    }

    this.commit(items);
  }

  updateQuantity(cartItemId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(cartItemId);
      return;
    }
    const items = this.itemsSubject.value.map((item) =>
      item.cartItemId === cartItemId ? { ...item, quantity } : item
    );
    this.commit(items);
  }

  removeItem(cartItemId: string): void {
    const items = this.itemsSubject.value.filter((item) => item.cartItemId !== cartItemId);
    this.commit(items);
  }

  clearCart(): void {
    this.commit([]);
  }

  private buildCartItemId(menuItemId: string, specialInstructions: string): string {
    return `${menuItemId}::${specialInstructions.trim()}`;
  }

  private commit(items: CartItem[]): void {
    this.itemsSubject.next(items);
    this.persistToStorage(items);
  }

  private restoreFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private persistToStorage(items: CartItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable (e.g. private browsing quota) - cart stays in-memory only.
    }
  }
}
