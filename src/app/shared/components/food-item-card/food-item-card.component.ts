import { Component, EventEmitter, Input, Output } from '@angular/core';

import { MenuItem } from '../../../core/models/menu-item.model';

@Component({
  selector: 'app-food-item-card',
  templateUrl: './food-item-card.component.html',
  styleUrls: ['./food-item-card.component.scss']
})
export class FoodItemCardComponent {
  @Input() item!: MenuItem;
  @Input() layout: 'grid' | 'row' = 'grid';
  @Output() view = new EventEmitter<MenuItem>();
  @Output() quickAdd = new EventEmitter<MenuItem>();

  onAddClick(event: Event): void {
    event.stopPropagation();
    this.quickAdd.emit(this.item);
  }
}
