import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { CursoService } from '../../../alumno/services/curso.service';
export interface ContenidoCurso {
  titulo: string;
  contenido: string;
  imagen?: string;
  video?: string;
}
export interface Curso {
  id: number;
  nombre: string;
  descripcion: string;
  contenido: ContenidoCurso[];
}
@Component({
  selector: 'app-pantalla-ver-contenido-administrador',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './pantalla-ver-contenido-administrador.component.html',
  styleUrl: './pantalla-ver-contenido-administrador.component.css'
})
export class PantallaVerContenidoAdministradorComponent implements OnInit {
 curso: Curso | null = null;
  seccionActual: number = 0;
  cursoId: number = 0;
  leccionesCompletadas: boolean[] = [];
  cursoCompletado: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cursoService: CursoService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.cursoId = +params['id'];
      this.cargarCurso();
    });
  }

  cargarCurso(): void {
    this.cursoService.obtenerCurso(this.cursoId).subscribe(
      (curso: Curso) => {
        this.curso = curso;
        // Inicializar array de lecciones completadas
        this.leccionesCompletadas = new Array(curso.contenido.length).fill(false);
        this.verificarCursoCompletado();
      },
      error => {
        console.error('Error al cargar el curso:', error);
      }
    );
  }

  irASeccion(indice: number): void {
    if (this.curso && indice >= 0 && indice < this.curso.contenido.length) {
      this.seccionActual = indice;
    }
  }

  siguienteSeccion(): void {
    if (this.curso && this.seccionActual < this.curso.contenido.length - 1) {
      // Marcar la lección actual como completada
      this.marcarLeccionCompletada(this.seccionActual);
      this.seccionActual++;
    }
  }

  seccionAnterior(): void {
    if (this.seccionActual > 0) {
      this.seccionActual--;
    }
  }

  marcarLeccionCompletada(indice: number): void {
    this.leccionesCompletadas[indice] = true;
    this.verificarCursoCompletado();
  }

  verificarCursoCompletado(): void {
    if (this.leccionesCompletadas.length > 0) {
      this.cursoCompletado = this.leccionesCompletadas.every(completada => completada);
    }
  }

  // Marcar manualmente como completada la lección actual
  marcarComoCompletada(): void {
    this.marcarLeccionCompletada(this.seccionActual);
  }

  // Navegar al examen final
  irAExamenFinal(): void {
    this.router.navigate(['/pantalla-ExamenFinal-estudiante']);
  }

  // Verificar si es la última lección
  esUltimaLeccion(): boolean {
    return this.curso ? this.seccionActual === this.curso.contenido.length - 1 : false;
  }

  // Verificar si la lección actual está completada
  leccionActualCompletada(): boolean {
    return this.leccionesCompletadas[this.seccionActual] || false;
  }

  // Obtener número de lecciones completadas
  obtenerLeccionesCompletadas(): number {
    return this.leccionesCompletadas.filter(completada => completada).length;
  }

  // Calcular progreso basado en lecciones completadas
  obtenerProgresoCompletado(): number {
    if (!this.curso) return 0;
    return (this.obtenerLeccionesCompletadas() / this.curso.contenido.length) * 100;
  }

  goToProfile(): void {
    this.router.navigate(['/perfil']);
  }

  volverACursos(): void {
    this.router.navigate(['/cursos']);
  }

  obtenerContenidoActual(): ContenidoCurso | null {
    return this.curso && this.curso.contenido[this.seccionActual] || null;
  }

  obtenerProgreso(): number {
    if (!this.curso) return 0;
    return ((this.seccionActual + 1) / this.curso.contenido.length) * 100;
  }

  generarPaginasArray(): number[] {
    if (!this.curso) return [];
    return Array.from({ length: this.curso.contenido.length }, (_, i) => i + 1);
  }
}

