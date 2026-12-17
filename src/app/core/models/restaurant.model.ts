import { MenuCategory, MenuItem } from './menu-item.model';

export interface RestaurantInfo {
  name: string;
  tagline: string;
  address: string;
  rating: number;
  etaMinutes: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  taxRate: number;
}

export interface MenuData {
  restaurant: RestaurantInfo;
  categories: MenuCategory[];
  items: MenuItem[];
}
