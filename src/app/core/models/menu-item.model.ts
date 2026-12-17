export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isVeg: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
}
