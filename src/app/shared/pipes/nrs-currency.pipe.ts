import { CurrencyPipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'nrsCurrency' })
export class NrsCurrencyPipe implements PipeTransform {
  private readonly currencyPipe = new CurrencyPipe('en-US');

  transform(value: number | null | undefined): string {
    return this.currencyPipe.transform(value ?? 0, 'NPR', 'Rs. ', '1.0-0') ?? '';
  }
}
