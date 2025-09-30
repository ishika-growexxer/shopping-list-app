// src/app/services/shopping.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ShoppingItem } from '../models/shopping-item.model';

@Injectable({
  providedIn: 'root'
})
export class ShoppingService {
  private readonly STORAGE_KEY = 'shopping_items';
  private itemsSubject = new BehaviorSubject<ShoppingItem[]>(this.loadItems());
  public items$: Observable<ShoppingItem[]> = this.itemsSubject.asObservable();

  constructor() { }

  private loadItems(): ShoppingItem[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored).map((item: any) => ({
        ...item,
        addedDate: new Date(item.addedDate),
        purchasedDate: item.purchasedDate ? new Date(item.purchasedDate) : undefined,
        isCleared: item.isCleared || false  // Handle old data
      }));
    }
    return [];
  }

  private saveItems(items: ShoppingItem[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    this.itemsSubject.next(items);
  }

  addItem(name: string, quantity: number, category: string): void {
    const items = this.itemsSubject.value;
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name,
      quantity,
      category,
      isPurchased: false,
      isCleared: false,
      addedDate: new Date()
    };
    this.saveItems([...items, newItem]);
  }

  togglePurchased(id: string): void {
    const items = this.itemsSubject.value.map(item =>
      item.id === id ? { 
        ...item, 
        isPurchased: !item.isPurchased,
        purchasedDate: !item.isPurchased ? new Date() : undefined
      } : item
    );
    this.saveItems(items);
  }

  deleteItem(id: string): void {
    const items = this.itemsSubject.value.filter(item => item.id !== id);
    this.saveItems(items);
  }

  updateItem(id: string, updates: Partial<ShoppingItem>): void {
    const items = this.itemsSubject.value.map(item =>
      item.id === id ? { ...item, ...updates } : item
    );
    this.saveItems(items);
  }

  // Mark purchased items as cleared (archived)
  clearPurchased(): void {
    const items = this.itemsSubject.value.map(item =>
      item.isPurchased ? { ...item, isCleared: true } : item
    );
    this.saveItems(items);
  }

  // Permanently delete cleared items
  deleteClearedItems(): void {
    const items = this.itemsSubject.value.filter(item => !item.isCleared);
    this.saveItems(items);
  }

  // Show all items including cleared ones
  getAllItems(): ShoppingItem[] {
    return this.itemsSubject.value;
  }
}