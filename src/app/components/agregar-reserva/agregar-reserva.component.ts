import { Component } from '@angular/core';
import { ReservaService } from '../../services/reserva.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import Swal from 'sweetalert2';
import { Reserva } from '../../models/reserva';



@Component({
  selector: 'app-agregar-reserva',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  
  templateUrl: './agregar-reserva.component.html',
  styleUrl: './agregar-reserva.component.css'
})
export class AgregarCursoComponent {
  //nuevoCurso: Curso = { id: Date.now(), nombre: '', profesor: '',  creditos:  0};
  nuevaReserva: Reserva = {id: Date.now(),cliente: '', habitacion: '',  fechaEntrada:  '', fechaSalida: '', totalPago: 0 };

  constructor(private reservaService: ReservaService, private router: Router) { }
  agregarReserva() {
    this.reservaService.addReserva(this.nuevaReserva);
    
    Swal.fire({
      icon: 'success',
      title: 'Reserva agregada correctamente',
      text: `La Reserva "${this.nuevaReserva.id}" ha sido agregada exitosamente.`,
      confirmButtonText: 'OK'
    });

    this.router.navigate(['/']);
  }

}
