export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  isVeg: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
}
