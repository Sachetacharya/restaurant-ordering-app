import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';

import { MenuService } from '../../../core/services/menu.service';
import { RestaurantInfo } from '../../../core/models/restaurant.model';

interface HeaderRouteData {
  title?: string;
  showBack?: boolean;
  variant?: 'brand' | 'page';
}

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  title = 'Spice Route Kitchen';
  showBack = false;
  variant: 'brand' | 'page' = 'brand';
  restaurant: RestaurantInfo | null = null;

  private readonly destroyed$ = new Subject<void>();

  constructor(
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private readonly menuService: MenuService
  ) {}

  ngOnInit(): void {
    this.applyRouteData(this.router.routerState.snapshot.root);

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntil(this.destroyed$)
      )
      .subscribe(() => this.applyRouteData(this.activatedRoute.snapshot));

    this.menuService
      .getRestaurant()
      .pipe(takeUntil(this.destroyed$))
      .subscribe((restaurant) => (this.restaurant = restaurant));
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  goBack(): void {
    window.history.length > 1 ? window.history.back() : this.router.navigate(['/home']);
  }

  private applyRouteData(snapshot: ActivatedRouteSnapshot): void {
    let deepest = snapshot;
    while (deepest.firstChild) {
      deepest = deepest.firstChild;
    }
    const data = deepest.data as HeaderRouteData;
    this.title = data.title ?? 'Spice Route Kitchen';
    this.showBack = !!data.showBack;
    this.variant = data.variant ?? 'page';
  }
}
