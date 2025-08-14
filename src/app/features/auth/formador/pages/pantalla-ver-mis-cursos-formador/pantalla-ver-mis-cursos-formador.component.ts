import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Curso {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  imagen?: string;
  numeroAlumnos: number;
  calificacion: number;
  fechaCreacion: Date;
  estado: 'activo' | 'inactivo' | 'pendiente';
}
@Component({
  selector: 'app-pantalla-ver-mis-cursos-formador',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './pantalla-ver-mis-cursos-formador.component.html',
  styleUrl: './pantalla-ver-mis-cursos-formador.component.css'
})
export class PantallaVerMisCursosFormadorComponent implements OnInit {
 
  cursos: Curso[] = [
    {
      id: 1,
      titulo: 'Fútbol Básico para Principiantes',
      descripcion: 'Curso introductorio de fútbol enfocado en técnicas básicas, control de balón y fundamentos del juego. Ideal para niños y jóvenes que inician en este deporte.',
      categoria: 'Deportes - Fútbol',
      numeroAlumnos: 25,
      calificacion: 4,
      fechaCreacion: new Date('2024-01-15'),
      estado: 'activo'
    },
    {
      id: 2,
      titulo: 'Natación Avanzada',
      descripcion: 'Perfecciona tu técnica de natación con este curso avanzado que incluye diferentes estilos, técnicas de respiración y entrenamiento de resistencia.',
      categoria: 'Deportes - Natación',
      numeroAlumnos: 18,
      calificacion: 5,
      fechaCreacion: new Date('2024-02-10'),
      estado: 'activo'
    },
    {
      id: 3,
      titulo: 'Basketball Juvenil',
      descripcion: 'Desarrollo de habilidades fundamentales del basketball para jóvenes, incluyendo dribleo, tiro, pase y estrategias básicas de juego en equipo.',
      categoria: 'Deportes - Basketball',
      numeroAlumnos: 32,
      calificacion: 3,
      fechaCreacion: new Date('2024-03-05'),
      estado: 'activo'
    }
  ];

  cursosFiltered: Curso[] = [];
  filterStatus: string = 'todos';

  constructor() { }

  ngOnInit(): void {
    this.cursosFiltered = [...this.cursos];
  }

  // Método para filtrar cursos
  onFilterChange(): void {
    if (this.filterStatus === 'todos') {
      this.cursosFiltered = [...this.cursos];
    } else {
      this.cursosFiltered = this.cursos.filter(curso => curso.estado === this.filterStatus);
    }
  }

  // Método para ver detalles del curso
  verDetallesCurso(cursoId: number): void {
    console.log(`Navegando a detalles del curso ${cursoId}`);
    // Aquí puedes implementar la navegación usando Router
    // this.router.navigate(['/curso-detalle', cursoId]);
  }

  // Método para regresar al perfil
  goToProfile(): void {
    console.log('Navegando al perfil...');
    // Implementar navegación al perfil
    // this.router.navigate(['/perfil']);
  }

  // Método para generar array de estrellas
  getStarsArray(calificacion: number): boolean[] {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= calificacion);
    }
    return stars;
  }

  // Método para formatear fecha
  formatDate(fecha: Date): string {
    return fecha.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
