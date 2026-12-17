import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

import { MenuData } from '../models/restaurant.model';
import { MenuCategory, MenuItem } from '../models/menu-item.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private readonly menuData$: Observable<MenuData>;

  constructor(private readonly http: HttpClient) {
    this.menuData$ = this.http
      .get<MenuData>('assets/data/menu.json')
      .pipe(shareReplay({ bufferSize: 1, refCount: false }));
  }

  getMenuData(): Observable<MenuData> {
    return this.menuData$;
  }

  getRestaurant() {
    return this.menuData$.pipe(map((data) => data.restaurant));
  }

  getCategories(): Observable<MenuCategory[]> {
    return this.menuData$.pipe(map((data) => data.categories));
  }

  getItems(): Observable<MenuItem[]> {
    return this.menuData$.pipe(map((data) => data.items));
  }

  getPopularItems(): Observable<MenuItem[]> {
    return this.getItems().pipe(map((items) => items.filter((item) => item.isPopular)));
  }

  getItemsByCategory(categoryId: string): Observable<MenuItem[]> {
    return this.getItems().pipe(
      map((items) => items.filter((item) => item.categoryId === categoryId))
    );
  }

  getItemById(itemId: string): Observable<MenuItem | undefined> {
    return this.getItems().pipe(map((items) => items.find((item) => item.id === itemId)));
  }

  searchItems(term: string): Observable<MenuItem[]> {
    const query = term.trim().toLowerCase();
    return this.getItems().pipe(
      map((items) =>
        query
          ? items.filter(
              (item) =>
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.tags.some((tag) => tag.toLowerCase().includes(query))
            )
          : items
      )
    );
  }
}
