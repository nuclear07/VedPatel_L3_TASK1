export interface IUser {
  _id?: string;
  name: string;
  email: string;
  isAdmin?: boolean;
}

export type IngredientCategory = 'base' | 'sauce' | 'cheese' | 'veggie' | 'meat';

export interface IInventoryItem {
  name: string;
  category: IngredientCategory;
  stock: number;
  threshold?: number;
}
