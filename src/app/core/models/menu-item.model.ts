export interface MenuItemOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface MenuItemOptionGroup {
  id: string;
  label: string;
  required: boolean;
  multiple: boolean;
  options: MenuItemOption[];
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
  isVeg: boolean;
  isPopular?: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
  calories?: number;
  rating?: number;
  optionGroups?: MenuItemOptionGroup[];
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
}

export interface SelectedOption {
  groupId: string;
  groupLabel: string;
  optionId: string;
  optionLabel: string;
  priceDelta: number;
}
