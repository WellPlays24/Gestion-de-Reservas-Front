import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatoMoneda'
})
export class FormatoMonedaPipe implements PipeTransform {

  transform(value: number, moneda: string = '$', decimales: number = 2): string {
    if (value == null || isNaN(value)) return '';

    // Convierte el número al formato con separadores de miles y comas
    const partes = value.toFixed(decimales).split('.');
    const entero = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    const decimal = partes[1];

    return `${moneda}${entero},${decimal}`;
  }

}
