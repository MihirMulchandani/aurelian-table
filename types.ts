export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  isVegetarian: boolean;
  isSignature?: boolean;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export type Theme = 'light' | 'dark';

export interface NavLink {
  path: string;
  label: string;
}