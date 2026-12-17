import { FulfillmentType, OrderTotals } from '../models/order.model';

export function calculateTotals(
  subtotal: number,
  fulfillmentType: FulfillmentType,
  deliveryFee: number,
  freeDeliveryThreshold: number,
  taxRate: number,
  discount = 0
): OrderTotals {
  const resolvedDeliveryFee =
    fulfillmentType === 'pickup' || subtotal >= freeDeliveryThreshold ? 0 : deliveryFee;
  const taxableAmount = subtotal - discount;
  const tax = Math.max(taxableAmount, 0) * taxRate;
  const total = Math.max(taxableAmount, 0) + tax + resolvedDeliveryFee;

  return {
    subtotal: round(subtotal),
    deliveryFee: round(resolvedDeliveryFee),
    tax: round(tax),
    discount: round(discount),
    total: round(total)
  };
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}
