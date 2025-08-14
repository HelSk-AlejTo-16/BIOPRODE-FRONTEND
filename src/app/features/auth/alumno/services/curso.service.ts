import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';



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

@Injectable({
  providedIn: 'root'
})
export class CursoService {
  private apiUrl = 'http://localhost:3000/api'; // Ajusta según tu API

  // Datos de ejemplo para pruebas
  private cursosEjemplo: Curso[] = [
    {
      id: 1,
      nombre: 'Introducción a Angular',
      descripcion: 'Aprende los fundamentos de Angular desde cero',
      contenido: [
        {
          titulo: 'Fundamentos de Angular',
          contenido: 'Angular es un framework de desarrollo web creado por Google que permite crear aplicaciones web dinámicas y robustas. En esta sección aprenderás los conceptos básicos que necesitas para empezar a desarrollar con Angular.',
          imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1HEJfdETqvnO7y-9vG61DMAibMVCCA6LDpA&s'
        },//Corregir formato, que pueda agarrar videos de youtube.S
        {
          titulo: 'Instalación y Configuración',
          contenido: 'Para comenzar con Angular, necesitarás instalar Node.js y el CLI de Angular. Te mostraremos paso a paso cómo configurar tu entorno de desarrollo para estar listo para crear tu primera aplicación.',
          video: 'https://videos.pexels.com/video-files/5532765/5532765-uhd_1440_2732_25fps.mp4'
        },
        {
          titulo: 'Componentes y Templates',
          contenido: 'Los componentes son la base de Angular. Aprenderás cómo crear componentes, cómo usar templates para definir la interfaz de usuario, y cómo conectar los datos con la vista usando data binding.',
          imagen: 'https://via.placeholder.com/300x200?text=Componentes'
        },
        {
          titulo: 'Servicios y Dependency Injection',
          contenido: 'Los servicios en Angular te permiten compartir datos y funcionalidad entre componentes. Aprenderás cómo crear servicios, cómo inyectarlos en tus componentes usando dependency injection, y las mejores prácticas para organizarlos.',
          video: 'https://www.w3schools.com/html/mov_bbb.mp4'
        },
        {
          titulo: 'Routing y Navegación',
          contenido: 'El routing en Angular te permite crear aplicaciones de una sola página (SPA) con múltiples vistas. Aprenderás cómo configurar rutas, cómo navegar entre diferentes componentes, y cómo pasar parámetros entre rutas.'
        }
      ]
    },
    {
      id: 2,
      nombre: 'TypeScript Avanzado',
      descripcion: 'Profundiza en TypeScript y sus características avanzadas',
      contenido: [
        {
          titulo: 'Tipos Avanzados',
          contenido: 'TypeScript ofrece un sistema de tipos muy potente que va más allá de los tipos básicos. Aprenderás sobre tipos unión, intersección, tipos condicionales, y cómo crear tipos personalizados complejos.',
          imagen: 'https://via.placeholder.com/300x200?text=TypeScript'
        },
        {
          titulo: 'Generics y Utilidades',
          contenido: 'Los generics te permiten crear código reutilizable y type-safe. Descubrirás cómo usar generics en funciones, clases e interfaces, y cómo aprovechar los utility types que ofrece TypeScript.',
          video: 'https://www.w3schools.com/html/mov_bbb.mp4'
        },
        {
          titulo: 'Decoradores y Metadatos',
          contenido: 'Los decoradores son una característica experimental de TypeScript que permite agregar metadatos a clases, métodos y propiedades. Aprenderás cómo usar decoradores existentes y cómo crear los tuyos propios.'
        }
      ]
    }
  ];

  constructor(private http: HttpClient) {}

  obtenerCursos(): Observable<Curso[]> {
    // En producción, esto sería una llamada HTTP real:
    // return this.http.get<Curso[]>(`${this.apiUrl}/cursos`);
    
    // Para desarrollo, usamos datos de ejemplo:
    return of(this.cursosEjemplo);
  }

  obtenerCurso(id: number): Observable<Curso> {
    // En producción:
    // return this.http.get<Curso>(`${this.apiUrl}/cursos/${id}`);
    
    // Para desarrollo:
    const curso = this.cursosEjemplo.find(c => c.id === id);
    if (curso) {
      return of(curso);
    } else {
      throw new Error(`Curso con ID ${id} no encontrado`);
    }
  }

  actualizarProgresoCurso(cursoId: number, seccionCompletada: number): Observable<any> {
    // En producción:
    // return this.http.put(`${this.apiUrl}/cursos/${cursoId}/progreso`, { seccionCompletada });
    
    // Para desarrollo:
    console.log(`Progreso actualizado - Curso: ${cursoId}, Sección: ${seccionCompletada}`);
    return of({ success: true });
  }

  marcarCursoCompletado(cursoId: number): Observable<any> {
    // En producción:
    // return this.http.put(`${this.apiUrl}/cursos/${cursoId}/completado`, {});
    
    // Para desarrollo:
    console.log(`Curso ${cursoId} marcado como completado`);
    return of({ success: true });
  }
}