import { Component, OnInit } from '@angular/core';

import { OrderService } from '../../core/services/order.service';
import { Order } from '../../core/models/order.model';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {
  order: Order | null = null;
  readonly activeStepIndex = 1;

  constructor(private readonly orderService: OrderService) {}

  ngOnInit(): void {
    this.order = (history.state?.order as Order | undefined) ?? this.orderService.getLastOrder();
  }

  get trackingSteps(): string[] {
    return this.order?.fulfillmentType === 'pickup'
      ? ['Order placed', 'Preparing your food', 'Ready for pickup']
      : ['Order placed', 'Preparing your food', 'Out for delivery', 'Delivered'];
  }
}
