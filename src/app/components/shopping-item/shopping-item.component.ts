// src/app/components/shopping-item/shopping-item.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ShoppingItem } from '../../models/shopping-item.model';

@Component({
  selector: 'app-shopping-item',
  templateUrl: './shopping-item.component.html',
  styleUrls: ['./shopping-item.component.scss']
})
export class ShoppingItemComponent {
  @Input() item!: ShoppingItem;
  @Output() toggle = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  onToggle(): void {
    if (!this.item.isCleared) {
      this.toggle.emit(this.item.id);
    }
  }

  onDelete(): void {
    this.delete.emit(this.item.id);
  }
}