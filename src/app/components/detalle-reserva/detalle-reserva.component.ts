import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Curso } from '../../models/curso';
import { NgIf } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ReservaService } from '../../services/reserva.service';
import { Reserva } from '../../models/reserva';


@Component({
  selector: 'app-detalle-reservas',
  imports: [NgIf, RouterLink, RouterLinkActive],
  standalone: true,
  templateUrl: './detalle-reserva.component.html',
  styleUrl: './detalle-reserva.component.css'
})
export class DetalleCursoComponent  {

  //curso?: Curso;
  reserva?: Reserva;

  constructor(private route: ActivatedRoute, private reservaService: ReservaService) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.reserva = this.reservaService.getReserva(id);
  }


}
