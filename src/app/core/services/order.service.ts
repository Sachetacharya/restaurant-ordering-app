import { Injectable } from '@angular/core';

import { CartItem } from '../models/cart-item.model';
import {
  CustomerInfo,
  DeliveryAddress,
  FulfillmentType,
  Order,
  OrderTotals
} from '../models/order.model';

const LAST_ORDER_KEY = 'restaurant-ordering-app.last-order.v1';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  placeOrder(
    items: CartItem[],
    fulfillmentType: FulfillmentType,
    customer: CustomerInfo,
    totals: OrderTotals,
    address?: DeliveryAddress
  ): Order {
    const order: Order = {
      orderId: this.generateOrderId(),
      placedAt: new Date().toISOString(),
      items,
      fulfillmentType,
      customer,
      address: fulfillmentType === 'delivery' ? address : undefined,
      totals,
      estimatedMinutes: fulfillmentType === 'delivery' ? 35 : 15
    };

    try {
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
      // Non-fatal: confirmation page falls back to in-memory navigation state.
    }

    return order;
  }

  getLastOrder(): Order | null {
    try {
      const raw = localStorage.getItem(LAST_ORDER_KEY);
      return raw ? (JSON.parse(raw) as Order) : null;
    } catch {
      return null;
    }
  }

  private generateOrderId(): string {
    const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    return `SRK-${datePart}-${randomPart}`;
  }
}
