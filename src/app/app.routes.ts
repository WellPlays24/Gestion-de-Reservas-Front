import { Routes } from '@angular/router';
import { ListaCursosComponent } from './components/lista-reservas/lista-reservas.component';
import { DetalleCursoComponent } from './components/detalle-reserva/detalle-reserva.component';
import { AgregarCursoComponent } from './components/agregar-reserva/agregar-reserva.component';

export const routes: Routes = [
    {path: '', component: ListaCursosComponent },
    {path: 'curso/:id', component: DetalleCursoComponent },
    {path: 'agregar', component: AgregarCursoComponent },
    {path: '**', redirectTo: '' }
];
