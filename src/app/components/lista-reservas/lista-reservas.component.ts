import { Component } from '@angular/core';

import { NgForOf } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Reserva } from '../../models/reserva';
import { ReservaService } from '../../services/reserva.service';

import { FormatoMonedaPipe } from './../../pipes/formato-moneda.pipe';


@Component({
  selector: 'app-lista-reservas',
  imports: [NgForOf, RouterLink, FormatoMonedaPipe],
  templateUrl: './lista-reservas.component.html',
  styleUrl: './lista-reservas.component.css'
})
export class ListaCursosComponent {

  reservas: Reserva[] = [];

  constructor(private reservaService: ReservaService) { }

  ngOnInit(): void {
    this.reservas = this.reservaService.getReservas();
  }

  

}
