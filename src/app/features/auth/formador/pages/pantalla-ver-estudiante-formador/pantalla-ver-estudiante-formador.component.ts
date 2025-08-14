import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
interface Alumno {
  id: number;
  nombre: string;
  edad: number;
  ubicacion: string;
  telefono: string;
  email: string;
  fechaInscripcion: Date;
  foto: string;
  cursos:string[];
  rol:string;
}
@Component({
  selector: 'app-pantalla-ver-estudiante-formador',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pantalla-ver-estudiante-formador.component.html',
  styleUrl: './pantalla-ver-estudiante-formador.component.css'
})
export class PantallaVerEstudianteFormadorComponent implements OnInit {

  constructor(private router:Router){}
   goToCreate() {

    this.router.navigate(['/pantalla-crearCurso-formador']);

  }
  goToMainMenu() {
    this.router.navigate(['/pantalla-inicio-formador']);

  }
  goToForo() {
    this.router.navigate(['/pantalla-verForo-formador']);
  }
goToProfile() {
    this.router.navigate(['/pantalla-perfil-estudiante']);
}
alumnos: Alumno[] = [
    {
      id: 1,
      nombre: 'María González Pérez',
      edad: 20,
      ubicacion: 'Ciudad de México, México',
      telefono: '+52 55 1234-5678',
      email: 'maria.gonzalez@email.com',
      fechaInscripcion: new Date('2024-02-15'),
      foto: 'assets/images/students/maria.jpg',
      cursos: ['Matemáticas Básicas', 'Álgebra', 'Geometría'],
      rol:'Estudiante'
    },
    {
      id: 2,
      nombre: 'Carlos Rodríguez López',
      edad: 22,
      ubicacion: 'Guadalajara, Jalisco',
      telefono: '+52 33 9876-5432',
      email: 'carlos.rodriguez@email.com',
      fechaInscripcion: new Date('2024-01-20'),
      foto: 'assets/images/students/carlos.jpg',
      cursos: ['Física', 'Cálculo Diferencial', 'Química'],
      rol:'Estudiante'
    },
    {
      id: 3,
      nombre: 'Ana Sofía Martínez',
      edad: 19,
      ubicacion: 'Monterrey, Nuevo León',
      telefono: '+52 81 5555-1234',
      email: 'ana.martinez@email.com',
      fechaInscripcion: new Date('2024-03-10'),
      foto: 'assets/images/students/ana.jpg',
      cursos: ['Historia', 'Literatura', 'Filosofía', 'Arte'],
      rol:'Estudiante'
    },
    {
      id: 4,
      nombre: 'Diego Hernández Silva',
      edad: 23,
      ubicacion: 'Puebla, Puebla',
      telefono: '+52 22 7777-8888',
      email: 'diego.hernandez@email.com',
      fechaInscripcion: new Date('2023-11-05'),
      foto: 'assets/images/students/diego.jpg',
      cursos: ['Programación', 'Base de Datos', 'Desarrollo Web'],
      rol:'Estudiante'
    },
    {
      id: 5,
      nombre: 'Valeria Castillo Moreno',
      edad: 21,
      ubicacion: 'Tijuana, Baja California',
      telefono: '+52 66 4444-9999',
      email: 'valeria.castillo@email.com',
      fechaInscripcion: new Date('2023-09-12'),
      foto: 'assets/images/students/valeria.jpg',
      cursos: ['Inglés', 'Francés'],
      rol:'Estudiante'
    },
    {
      id: 6,
      nombre: 'Sebastián Torres Ruiz',
      edad: 24,
      ubicacion: 'Mérida, Yucatán',
      telefono: '+52 99 3333-7777',
      email: 'sebastian.torres@email.com',
      fechaInscripcion: new Date('2024-01-08'),
      foto: 'assets/images/students/sebastian.jpg',
      cursos: ['Biología', 'Matemáticas Básicas', 'Química', 'Física'],
      rol:'Estudiante'
    }
  ];

  // Array de todos los cursos disponibles (para filtros)
  cursosDisponibles: string[] = [
    'Matemáticas Básicas',
    'Álgebra',
    'Geometría',
    'Física',
    'Cálculo Diferencial',
    'Química',
    'Historia',
    'Literatura',
    'Filosofía',
    'Arte',
    'Programación',
    'Base de Datos',
    'Desarrollo Web',
    'Inglés',
    'Francés',
    'Biología'
  ];

  // Variables para el carousel
  alumnosVisibles: Alumno[] = [];
  alumnosPorPagina = 3;
  currentIndex = 0;
  pageIndicators: number[] = [];


  ngOnInit(): void {
    this.initializeCarousel();
  }

  // Inicializar el carousel
  initializeCarousel(): void {
    this.updateVisibleStudents();
    this.generatePageIndicators();
  }
filtrarPorCursoConRef(curso: string): void {
  if (curso === 'todos') {
    this.updateVisibleStudents();
  } else {
    const alumnosFiltrados = this.alumnos.filter(alumno => 
      alumno.cursos.includes(curso)
    );
    this.alumnosVisibles = alumnosFiltrados.slice(0, this.alumnosPorPagina);
  }
  this.currentIndex = 0;
  this.generatePageIndicators();
}

// ========================================
// 3. SOLUCIÓN PARA BÚSQUEDA SEGURA
// ========================================

// Método mejorado para la búsqueda
buscarAlumno(termino: string | null): void {
  // Verificar que el término no sea null o undefined
  if (!termino || !termino.trim()) {
    this.updateVisibleStudents();
    return;
  }
  
  const terminoLower = termino.toLowerCase().trim();
  const alumnosEncontrados = this.alumnos.filter(alumno => 
    alumno.nombre.toLowerCase().includes(terminoLower) ||
    alumno.email.toLowerCase().includes(terminoLower)
  );
  
  this.alumnosVisibles = alumnosEncontrados.slice(0, this.alumnosPorPagina);
  this.currentIndex = 0;
  this.generatePageIndicators();
}
  // Actualizar alumnos visibles según la página actual
  updateVisibleStudents(): void {
    const startIndex = this.currentIndex * this.alumnosPorPagina;
    const endIndex = startIndex + this.alumnosPorPagina;
    this.alumnosVisibles = this.alumnos.slice(startIndex, endIndex);
  }

  // Generar indicadores de página
  generatePageIndicators(): void {
    const totalPages = Math.ceil(this.alumnos.length / this.alumnosPorPagina);
    this.pageIndicators = Array.from({ length: totalPages }, (_, i) => i);
  }

  // Ir a una página específica
  goToPage(pageIndex: number): void {
    this.currentIndex = pageIndex;
    this.updateVisibleStudents();
  }

  // Página anterior
  previousPage(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateVisibleStudents();
    }
  }

  // Página siguiente
  nextPage(): void {
    const maxPages = Math.ceil(this.alumnos.length / this.alumnosPorPagina);
    if (this.currentIndex < maxPages - 1) {
      this.currentIndex++;
      this.updateVisibleStudents();
    }
  }

  // Ver detalle del alumno
  verDetalleAlumno(): void {
    //alumnoId: number)
    //const alumno = this.alumnos.find(a => a.id === alumnoId);
   // if (alumno) {
      //console.log('Ver detalle del alumno:', alumno);
      // Aquí puedes agregar la lógica para mostrar el detalle
      // Por ejemplo, navegar a otra página o abrir un modal
      // this.router.navigate(['/alumno', alumnoId]);
      //alert(`Mostrando detalles de: ${alumno.nombre}`);


 this.router.navigate(['/pantalla-verEstudianteADetalle']);

    }
  

  // Métodos auxiliares para filtros
  filtrarPorCurso(curso: string): void {
    if (curso === 'todos') {
      this.updateVisibleStudents();
    } else {
      const alumnosFiltrados = this.alumnos.filter(alumno => 
        alumno.cursos.includes(curso)
      );
      this.alumnosVisibles = alumnosFiltrados.slice(0, this.alumnosPorPagina);
    }
    this.currentIndex = 0;
    this.generatePageIndicators();
  }

  // Filtrar por múltiples cursos
  filtrarPorCursos(cursos: string[]): void {
    if (cursos.length === 0) {
      this.updateVisibleStudents();
      return;
    }
    
    const alumnosFiltrados = this.alumnos.filter(alumno => 
      cursos.some(curso => alumno.cursos.includes(curso))
    );
    
    this.alumnosVisibles = alumnosFiltrados.slice(0, this.alumnosPorPagina);
    this.currentIndex = 0;
    this.generatePageIndicators();
  }

  // Obtener alumnos que están en un curso específico
  getAlumnosPorCurso(curso: string): Alumno[] {
    return this.alumnos.filter(alumno => alumno.cursos.includes(curso));
  }

  // Obtener el número de alumnos por curso
  getNumeroAlumnosPorCurso(curso: string): number {
    return this.alumnos.filter(alumno => alumno.cursos.includes(curso)).length;
  }

  // Obtener todos los cursos únicos de todos los alumnos
  getCursosUnicos(): string[] {
    const todosCursos = this.alumnos.flatMap(alumno => alumno.cursos);
    return [...new Set(todosCursos)].sort();
  }


  // Obtener el total de alumnos
  getTotalAlumnos(): number {
    return this.alumnos.length;
  }

  // Obtener la cantidad de cursos únicos
  getTotalCursos(): number {
    return this.getCursosUnicos().length;
  }

  // Obtener estadísticas de cursos
  getEstadisticasCursos(): { [curso: string]: number } {
    const estadisticas: { [curso: string]: number } = {};
    this.cursosDisponibles.forEach(curso => {
      estadisticas[curso] = this.getNumeroAlumnosPorCurso(curso);
    });
    return estadisticas;
  }

  // Obtener el curso más popular
  getCursoMasPopular(): { nombre: string, cantidad: number } {
    const estadisticas = this.getEstadisticasCursos();
    let cursoMasPopular = '';
    let maxAlumnos = 0;
    
    Object.entries(estadisticas).forEach(([curso, cantidad]) => {
      if (cantidad > maxAlumnos) {
        maxAlumnos = cantidad;
        cursoMasPopular = curso;
      }
    });
    
    return { nombre: cursoMasPopular, cantidad: maxAlumnos };
  }
}



