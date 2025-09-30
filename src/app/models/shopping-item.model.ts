// src/app/models/shopping-item.model.ts
export interface ShoppingItem {
    id: string;
    name: string;
    quantity: number;
    category: string;
    isPurchased: boolean;
    isCleared: boolean;
    addedDate: Date;
    purchasedDate?: Date;
  }