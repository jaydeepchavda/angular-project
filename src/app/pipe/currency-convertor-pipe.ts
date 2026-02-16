import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConvertor',
})
export class CurrencyConvertorPipe implements PipeTransform {

  transform(value: number, rate: number = 90): number {
    if (isNaN(value)) return 0;
    
    return value * rate;
  }

}
