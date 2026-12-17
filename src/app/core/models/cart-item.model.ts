import { MenuItem } from './menu-item.model';

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
  unitPrice: number;
}
