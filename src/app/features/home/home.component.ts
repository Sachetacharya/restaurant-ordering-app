import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MessageService } from 'primeng/api';

import { MenuService } from '../../core/services/menu.service';
import { CartService } from '../../core/services/cart.service';
import { MenuCategory, MenuItem } from '../../core/models/menu-item.model';
import { RestaurantInfo } from '../../core/models/restaurant.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  restaurant$!: Observable<RestaurantInfo>;
  categories$!: Observable<MenuCategory[]>;
  popularItems$!: Observable<MenuItem[]>;
  searchTerm = '';

  constructor(
    private readonly menuService: MenuService,
    private readonly cartService: CartService,
    private readonly messageService: MessageService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.restaurant$ = this.menuService.getRestaurant();
    this.categories$ = this.menuService.getCategories();
    this.popularItems$ = this.menuService.getPopularItems();
  }

  goToCategory(categoryId: string): void {
    this.router.navigate(['/menu'], { queryParams: { category: categoryId } });
  }

  submitSearch(): void {
    this.router.navigate(['/menu'], {
      queryParams: this.searchTerm.trim() ? { search: this.searchTerm.trim() } : {}
    });
  }

  viewItem(item: MenuItem): void {
    this.router.navigate(['/menu'], { queryParams: { item: item.id } });
  }

  quickAdd(item: MenuItem): void {
    if (item.optionGroups?.some((group) => group.required)) {
      this.viewItem(item);
      return;
    }
    this.cartService.addItem(item, 1);
    this.messageService.add({
      severity: 'success',
      summary: 'Added to cart',
      detail: item.name,
      life: 2000
    });
  }
}
