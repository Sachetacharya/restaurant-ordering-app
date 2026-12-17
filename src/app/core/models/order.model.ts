import { CartItem } from './cart-item.model';

export type FulfillmentType = 'delivery' | 'pickup';

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email: string;
}

export interface DeliveryAddress {
  line1: string;
  line2?: string;
  city: string;
  postalCode: string;
  instructions?: string;
}

export interface OrderTotals {
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  total: number;
}

export interface Order {
  orderId: string;
  placedAt: string;
  items: CartItem[];
  fulfillmentType: FulfillmentType;
  customer: CustomerInfo;
  address?: DeliveryAddress;
  totals: OrderTotals;
  estimatedMinutes: number;
}
