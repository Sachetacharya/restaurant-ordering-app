import { Component } from '@angular/core';
import { Observable } from 'rxjs';

import { CartService } from '../../../core/services/cart.service';

interface NavTab {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-bottom-nav',
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.scss']
})
export class BottomNavComponent {
  readonly tabs: NavTab[] = [
    { label: 'Home', icon: 'pi-home', route: '/home' },
    { label: 'Menu', icon: 'pi-book', route: '/menu' },
    { label: 'Cart', icon: 'pi-shopping-cart', route: '/cart' },
    { label: 'Orders', icon: 'pi-receipt', route: '/orders' }
  ];

  readonly itemCount$: Observable<number>;

  constructor(private readonly cartService: CartService) {
    this.itemCount$ = this.cartService.itemCount$;
  }
}
