// src/app/components/add-item-form/add-item-form.component.ts
import { Component } from '@angular/core';
import { ShoppingService } from '../../services/shopping.service';

@Component({
  selector: 'app-add-item-form',
  templateUrl: './add-item-form.component.html',
  styleUrls: ['./add-item-form.component.scss']
})
export class AddItemFormComponent {
  itemName: string = '';
  quantity: number = 1;
  category: string = 'Groceries';
  
  categories = ['Groceries', 'Vegetables', 'Fruits', 'Dairy', 'Meat', 'Bakery', 'Beverages', 'Snacks', 'Other'];

  constructor(private shoppingService: ShoppingService) {}

  addItem(): void {
    if (this.itemName.trim()) {
      this.shoppingService.addItem(
        this.itemName.trim(),
        this.quantity,
        this.category
      );
      this.resetForm();
    }
  }

  resetForm(): void {
    this.itemName = '';
    this.quantity = 1;
    this.category = 'Groceries';
  }
}