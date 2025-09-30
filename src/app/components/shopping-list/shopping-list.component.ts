// src/app/components/shopping-list/shopping-list.component.ts
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ShoppingItem } from '../../models/shopping-item.model';
import { ShoppingService } from '../../services/shopping.service';

@Component({
  selector: 'app-shopping-list',
  templateUrl: './shopping-list.component.html',
  styleUrls: ['./shopping-list.component.scss']
})
export class ShoppingListComponent implements OnInit {
  items$!: Observable<ShoppingItem[]>;
  hasPurchasedItems$!: Observable<boolean>;
  hasClearedItems$!: Observable<boolean>;
  filterStatus: 'all' | 'active' | 'purchased' | 'cleared' = 'all';

  constructor(private shoppingService: ShoppingService) {}

  ngOnInit(): void {
    this.items$ = this.shoppingService.items$;
    this.hasPurchasedItems$ = this.items$.pipe(
      map(items => items.some(item => item.isPurchased && !item.isCleared))
    );
    this.hasClearedItems$ = this.items$.pipe(
      map(items => items.some(item => item.isCleared))
    );
  }

  toggleItem(id: string): void {
    this.shoppingService.togglePurchased(id);
  }

  deleteItem(id: string): void {
    this.shoppingService.deleteItem(id);
  }

  clearPurchased(): void {
    if (confirm('Move all purchased items to cleared/archived?')) {
      this.shoppingService.clearPurchased();
    }
  }

  deleteClearedItems(): void {
    if (confirm('Permanently delete all cleared items? This cannot be undone.')) {
      this.shoppingService.deleteClearedItems();
    }
  }

  filterItems(items: ShoppingItem[]): ShoppingItem[] {
    if (this.filterStatus === 'active') {
      return items.filter(item => !item.isPurchased && !item.isCleared);
    } else if (this.filterStatus === 'purchased') {
      return items.filter(item => item.isPurchased && !item.isCleared);
    } else if (this.filterStatus === 'cleared') {
      return items.filter(item => item.isCleared);
    }
    return items.filter(item => !item.isCleared); // 'all' shows non-cleared items
  }

  getStats(items: ShoppingItem[]) {
    return {
      total: items.filter(i => !i.isCleared).length,
      purchased: items.filter(i => i.isPurchased && !i.isCleared).length,
      active: items.filter(i => !i.isPurchased && !i.isCleared).length,
      cleared: items.filter(i => i.isCleared).length
    };
  }
}