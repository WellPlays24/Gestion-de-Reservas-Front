import { Injectable } from '@angular/core';
import { Reserva } from '../models/reserva';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {

  constructor() { }
  
  private reservas = [
    { id: 1, cliente: 'Jersy Cornejo', habitacion: '101', fechaEntrada: "12/04/2025", fechaSalida: "19/04/2025", totalPago: 500 },
    { id: 2, cliente: 'Jorge Gallardo', habitacion: '302', fechaEntrada: "01/08/2025", fechaSalida: "12/08/2025", totalPago: 300 },
    { id: 3, cliente: 'Fabian Redrovan', habitacion: '782', fechaEntrada: "19/11/2025", fechaSalida: "28/11/2025", totalPago: 400 }

  ]

  getReservas() {
    return this.reservas;
  }

  getReserva(id: number) {
    return this.reservas.find(reserva => reserva.id === id);
  }

  addReserva(reserva: Reserva) {
    this.reservas.push(reserva);
  }


}
