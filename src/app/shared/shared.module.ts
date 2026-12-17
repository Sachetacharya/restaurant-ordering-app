import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppPrimeNgModule } from './primeng.module';
import { HeaderComponent } from './components/header/header.component';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav.component';
import { FoodItemCardComponent } from './components/food-item-card/food-item-card.component';
import { QuantityStepperComponent } from './components/quantity-stepper/quantity-stepper.component';
import { NrsCurrencyPipe } from './pipes/nrs-currency.pipe';

const COMPONENTS = [
  HeaderComponent,
  BottomNavComponent,
  FoodItemCardComponent,
  QuantityStepperComponent
];

@NgModule({
  declarations: [...COMPONENTS, NrsCurrencyPipe],
  imports: [CommonModule, FormsModule, RouterModule, AppPrimeNgModule],
  exports: [CommonModule, FormsModule, RouterModule, AppPrimeNgModule, ...COMPONENTS, NrsCurrencyPipe]
})
export class SharedModule {}
