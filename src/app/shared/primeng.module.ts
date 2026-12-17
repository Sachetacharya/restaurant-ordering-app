import { NgModule } from '@angular/core';

import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { InputTextModule } from 'primeng/inputtext';
import { BadgeModule } from 'primeng/badge';
import { TagModule } from 'primeng/tag';
import { ChipModule } from 'primeng/chip';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { SkeletonModule } from 'primeng/skeleton';
import { DividerModule } from 'primeng/divider';
import { RadioButtonModule } from 'primeng/radiobutton';
import { StepsModule } from 'primeng/steps';
import { CardModule } from 'primeng/card';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { AvatarModule } from 'primeng/avatar';

const PRIME_MODULES = [
  ButtonModule,
  RippleModule,
  InputTextModule,
  BadgeModule,
  TagModule,
  ChipModule,
  DialogModule,
  ToastModule,
  SkeletonModule,
  DividerModule,
  RadioButtonModule,
  StepsModule,
  CardModule,
  ConfirmDialogModule,
  ProgressSpinnerModule,
  AvatarModule
];

@NgModule({
  imports: PRIME_MODULES,
  exports: PRIME_MODULES
})
export class AppPrimeNgModule { }
