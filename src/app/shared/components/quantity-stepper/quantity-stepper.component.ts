import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-quantity-stepper',
  templateUrl: './quantity-stepper.component.html',
  styleUrls: ['./quantity-stepper.component.scss']
})
export class QuantityStepperComponent {
  @Input() quantity = 1;
  @Input() min = 1;
  @Input() max = 20;
  @Input() size: 'sm' | 'md' = 'md';
  @Input() allowRemoveBelowMin = false;
  @Output() quantityChange = new EventEmitter<number>();

  decrement(): void {
    if (this.quantity > this.min) {
      this.quantityChange.emit(this.quantity - 1);
    } else if (this.allowRemoveBelowMin) {
      this.quantityChange.emit(this.min - 1);
    }
  }

  increment(): void {
    if (this.quantity < this.max) {
      this.quantityChange.emit(this.quantity + 1);
    }
  }
}
