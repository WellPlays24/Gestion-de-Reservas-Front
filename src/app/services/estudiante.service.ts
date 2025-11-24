import { Injectable } from '@angular/core';
import { Curso } from '../models/curso';
import { Estudiante } from '../models/estudiante';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {

  constructor() { }
  
  private estudiantes = [
    { id: 1, nombre: 'Jersy Cornejo', carrera: 'Medicina', promedio: 7.5 },
    { id: 2, nombre: 'Jorge Gallardo', carrera: 'Educacion Inicial', promedio: 8.2 },
    { id: 3, nombre: 'Fabian Redrovan', carrera: 'Ingeniería Civil', promedio: 7.9 }

  ]

  getCursos() {
    return this.estudiantes;
  }

  getEstudiante(id: number) {
    return this.estudiantes.find(curso => curso.id === id);
  }

  addEstudiante(estudiante: Estudiante) {
    this.estudiantes.push(estudiante);
  }


}
