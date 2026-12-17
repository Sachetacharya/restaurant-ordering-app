import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BehaviorSubject, Observable, Subject, combineLatest } from 'rxjs';
import { debounceTime, map, switchMap, takeUntil } from 'rxjs/operators';
import { MessageService } from 'primeng/api';

import { MenuService } from '../../core/services/menu.service';
import { CartService } from '../../core/services/cart.service';
import { MenuCategory, MenuItem } from '../../core/models/menu-item.model';

const ALL_CATEGORY = 'all';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit, OnDestroy {
  categories$!: Observable<MenuCategory[]>;
  filteredItems$!: Observable<MenuItem[]>;

  readonly selectedCategory$ = new BehaviorSubject<string>(ALL_CATEGORY);
  readonly searchTerm$ = new BehaviorSubject<string>('');
  searchTerm = '';

  selectedItem: MenuItem | null = null;
  itemDialogVisible = false;

  private readonly destroyed$ = new Subject<void>();

  constructor(
    private readonly menuService: MenuService,
    private readonly cartService: CartService,
    private readonly messageService: MessageService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.categories$ = this.menuService.getCategories();

    this.filteredItems$ = combineLatest([
      this.menuService.getItems(),
      this.selectedCategory$,
      this.searchTerm$.pipe(debounceTime(200))
    ]).pipe(
      map(([items, categoryId, term]) => {
        const query = term.trim().toLowerCase();
        return items.filter((item) => {
          const matchesCategory = categoryId === ALL_CATEGORY || item.categoryId === categoryId;
          const matchesQuery =
            !query ||
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.tags.some((tag) => tag.toLowerCase().includes(query));
          return matchesCategory && matchesQuery;
        });
      })
    );

    this.route.queryParamMap.pipe(takeUntil(this.destroyed$)).subscribe((params) => {
      const category = params.get('category');
      const search = params.get('search');
      const itemId = params.get('item');

      this.selectedCategory$.next(category ?? ALL_CATEGORY);
      this.searchTerm = search ?? '';
      this.searchTerm$.next(this.searchTerm);

      if (itemId) {
        this.openItemById(itemId);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  selectCategory(categoryId: string): void {
    this.updateQueryParams({ category: categoryId === ALL_CATEGORY ? null : categoryId });
  }

  onSearchChange(term: string): void {
    this.searchTerm$.next(term);
    this.updateQueryParams({ search: term || null });
  }

  isCategorySelected(categoryId: string): boolean {
    return this.selectedCategory$.value === categoryId;
  }

  readonly allCategoryId = ALL_CATEGORY;

  openItem(item: MenuItem): void {
    this.selectedItem = item;
    this.itemDialogVisible = true;
  }

  onDialogClosed(): void {
    this.itemDialogVisible = false;
    this.updateQueryParams({ item: null });
  }

  quickAdd(item: MenuItem): void {
    if (item.optionGroups?.some((group) => group.required)) {
      this.openItem(item);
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

  private openItemById(itemId: string): void {
    this.menuService
      .getItemById(itemId)
      .pipe(takeUntil(this.destroyed$))
      .subscribe((item) => {
        if (item) {
          this.openItem(item);
        }
      });
  }

  private updateQueryParams(params: Record<string, string | null>): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: params,
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }
}
