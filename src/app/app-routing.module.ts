import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    data: { title: 'Spice Route Kitchen', variant: 'brand', showBack: false },
    loadChildren: () => import('./features/home/home.module').then((m) => m.HomeModule)
  },
  {
    path: 'menu',
    data: { title: 'Menu', variant: 'page', showBack: false },
    loadChildren: () => import('./features/menu/menu.module').then((m) => m.MenuModule)
  },
  {
    path: 'cart',
    data: { title: 'Your Cart', variant: 'page', showBack: true },
    loadChildren: () => import('./features/cart/cart.module').then((m) => m.CartModule)
  },
  {
    path: 'checkout',
    data: { title: 'Checkout', variant: 'page', showBack: true },
    loadChildren: () => import('./features/checkout/checkout.module').then((m) => m.CheckoutModule)
  },
  {
    path: 'orders',
    data: { title: 'Your Order', variant: 'page', showBack: false },
    loadChildren: () => import('./features/orders/orders.module').then((m) => m.OrdersModule)
  },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
