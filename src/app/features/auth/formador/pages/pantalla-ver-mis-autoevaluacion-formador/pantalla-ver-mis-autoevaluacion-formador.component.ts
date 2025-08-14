import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface StudentEvaluation {
  id: string;
  studentName: string;
  studentId: string;
  calidadCurso: 'si' | 'no';
  aprendizaje: string;
  calificacion: number;
  opinion: string;
  timestamp: string;
  courseId: string;
  courseName: string;
}
@Component({
  selector: 'app-pantalla-ver-mis-autoevaluacion-formador',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pantalla-ver-mis-autoevaluacion-formador.component.html',
  styleUrl: './pantalla-ver-mis-autoevaluacion-formador.component.css'
})
export class PantallaVerMisAutoevaluacionFormadorComponent implements OnInit {

  
  constructor(private router: Router) {}

  courseId = 'curso-fijo-123';
  courseName = 'Mi curso específico';
  instructorName = 'Instructor Demo';

  evaluations: StudentEvaluation[] = [];
  
 
  selectedRatingFilter: number | null = null;
  selectedQualityFilter: string | null = null;
  sortBy: 'fecha' | 'calificacion' | 'estudiante' = 'fecha';
  sortOrder: 'asc' | 'desc' = 'desc';
  

  isLoading = true;
  filteredEvaluations: StudentEvaluation[] = [];

  
  statistics = {
    totalEvaluations: 0,
    averageRating: 0,
    qualityYesPercentage: 0,
    qualityNoPercentage: 0,
    ratingDistribution: [0, 0, 0, 0, 0] // índices 0-4 para estrellas 1-5
  };

  private ratingTexts: { [key: number]: string } = {
    1: 'Muy malo',
    2: 'Malo', 
    3: 'Regular',
    4: 'Bueno',
    5: 'Excelente'
  };

  ngOnInit(): void {
    this.loadEvaluations();
  }


  private loadEvaluations(): void {
    this.isLoading = true;
    

    const mockEvaluations: StudentEvaluation[] = this.getMockEvaluations();

    // Simular delay de carga
    setTimeout(() => {
      this.evaluations = mockEvaluations;
      this.calculateStatistics();
      this.applyFilters();
      this.isLoading = false;
    }, 1000);
  }

  private getMockEvaluations(): StudentEvaluation[] {
    return [
      {
        id: '1',
        studentName: 'Ana García López',
        studentId: 'student-001',
        calidadCurso: 'si',
        aprendizaje: 'Aprendí técnicas avanzadas de liderazgo deportivo, especialmente sobre cómo motivar a los equipos en momentos difíciles. Las dinámicas grupales fueron muy efectivas.',
        calificacion: 5,
        opinion: 'Excelente curso, muy bien estructurado. El instructor dominaba completamente el tema y las actividades prácticas fueron de gran valor.',
        timestamp: '2025-01-20T14:30:00Z',
        courseId: this.courseId,
        courseName: this.courseName
      },
      {
        id: '2',
        studentName: 'Carlos Mendoza Ruiz',
        studentId: 'student-002', 
        calidadCurso: 'si',
        aprendizaje: 'Desarrollé habilidades de comunicación efectiva con deportistas jóvenes y aprendí sobre psicología del deporte aplicada.',
        calificacion: 4,
        opinion: 'Muy buen curso, aunque me hubiera gustado más tiempo para las prácticas. El contenido teórico fue excelente.',
        timestamp: '2025-01-20T10:15:00Z',
        courseId: this.courseId,
        courseName: this.courseName
      },
      {
        id: '3',
        studentName: 'María Elena Jiménez',
        studentId: 'student-003',
        calidadCurso: 'no',
        aprendizaje: 'Aprendí algunos conceptos básicos sobre entrenamiento deportivo, pero esperaba más contenido especializado.',
        calificacion: 2,
        opinion: 'El curso no cumplió mis expectativas. Faltó profundidad en los temas más avanzados y algunas explicaciones fueron confusas.',
        timestamp: '2025-01-19T16:45:00Z',
        courseId: this.courseId,
        courseName: this.courseName
      },
      {
        id: '4',
        studentName: 'Roberto Silva Torres',
        studentId: 'student-004',
        calidadCurso: 'si',
        aprendizaje: 'Excelente aprendizaje sobre planificación de entrenamientos y gestión de grupos deportivos. Los casos prácticos fueron muy útiles.',
        calificacion: 5,
        opinion: 'Superó mis expectativas. El instructor fue muy profesional y el material de apoyo de alta calidad.',
        timestamp: '2025-01-19T09:20:00Z',
        courseId: this.courseId,
        courseName: this.courseName
      },
      {
        id: '5',
        studentName: 'Laura Pérez Morales',
        studentId: 'student-005',
        calidadCurso: 'si',
        aprendizaje: 'Aprendí metodologías innovadoras para el entrenamiento juvenil y técnicas de evaluación del rendimiento deportivo.',
        calificacion: 4,
        opinion: 'Curso muy completo y bien organizado. La plataforma funcionó perfectamente y el contenido fue muy relevante.',
        timestamp: '2025-01-18T13:10:00Z',
        courseId: this.courseId,
        courseName: this.courseName
      },
      {
        id: '6',
        studentName: 'Diego Hernández Vega',
        studentId: 'student-006',
        calidadCurso: 'si',
        aprendizaje: 'Desarrollé competencias en liderazgo deportivo y aprendí sobre la importancia de la preparación mental en el deporte.',
        calificacion: 3,
        opinion: 'Curso bueno en general, aunque algunos módulos podrían ser más interactivos. El contenido fue relevante.',
        timestamp: '2025-01-18T11:30:00Z',
        courseId: this.courseId,
        courseName: this.courseName
      }
    ];
  }

  // Calcular estadísticas generales
  private calculateStatistics(): void {
    const total = this.evaluations.length;
    this.statistics.totalEvaluations = total;

    if (total === 0) {
      this.resetStatistics();
      return;
    }

    // Calificación promedio
    const totalRating = this.evaluations.reduce((sum, evaluation) => sum + evaluation.calificacion, 0);
    this.statistics.averageRating = Number((totalRating / total).toFixed(1));

    // Porcentajes de calidad
    const qualityYes = this.evaluations.filter(evaluation => evaluation.calidadCurso === 'si').length;
    this.statistics.qualityYesPercentage = Math.round((qualityYes / total) * 100);
    this.statistics.qualityNoPercentage = 100 - this.statistics.qualityYesPercentage;

    // Distribución de calificaciones
    this.statistics.ratingDistribution = [0, 0, 0, 0, 0];
    this.evaluations.forEach(evaluation => {
      const index = evaluation.calificacion - 1;
      if (index >= 0 && index < 5) {
        this.statistics.ratingDistribution[index]++;
      }
    });
  }

  private resetStatistics(): void {
    this.statistics = {
      totalEvaluations: 0,
      averageRating: 0,
      qualityYesPercentage: 0,
      qualityNoPercentage: 0,
      ratingDistribution: [0, 0, 0, 0, 0]
    };
  }

  // Aplicar filtros y ordenamiento
  applyFilters(): void {
    let filtered = [...this.evaluations];

    // Filtro por calificación
    if (this.selectedRatingFilter !== null) {
      filtered = filtered.filter(evaluation => evaluation.calificacion === this.selectedRatingFilter);
    }

    // Filtro por calidad del curso
    if (this.selectedQualityFilter !== null) {
      filtered = filtered.filter(evaluation => evaluation.calidadCurso === this.selectedQualityFilter);
    }

    // Ordenamiento
    filtered.sort((a, b) => {
      let comparison = 0;

      if (this.sortBy === 'fecha') {
        comparison = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      } else if (this.sortBy === 'calificacion') {
        comparison = a.calificacion - b.calificacion;
      } else if (this.sortBy === 'estudiante') {
        comparison = a.studentName.localeCompare(b.studentName);
      }

      return this.sortOrder === 'desc' ? -comparison : comparison;
    });

    this.filteredEvaluations = filtered;
  }

  // Métodos para filtros
  setRatingFilter(rating: number | null): void {
    this.selectedRatingFilter = rating;
    this.applyFilters();
  }

  setQualityFilter(quality: string | null): void {
    this.selectedQualityFilter = quality;
    this.applyFilters();
  }

  setSorting(sortBy: 'fecha' | 'calificacion' | 'estudiante'): void {
    if (this.sortBy === sortBy) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = sortBy;
      this.sortOrder = 'desc';
    }
    this.applyFilters();
  }

  // Métodos utilitarioss
  getRatingText(rating: number): string {
    return this.ratingTexts[rating] || '';
  }

 getStarsArray(rating: number): boolean[] {
  const totalStars = 5;
  const starsArray: boolean[] = [];
  
  for (let i = 1; i <= totalStars; i++) {
    starsArray.push(i <= rating);
  }
  
  return starsArray;
}
  formatDate(timestamp: string): string {
    return new Date(timestamp).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // Limpiar todos los filtros
  clearFilters(): void {
    this.selectedRatingFilter = null;
    this.selectedQualityFilter = null;
    this.sortBy = 'fecha';
    this.sortOrder = 'desc';
    this.applyFilters();
  }

  // Navegación
  goToPerfil(): void {
    this.router.navigate(['/pantalla-perfil-instructor']);
  }

  // Exportar evaluaciones (funcionalidad adicional)
  exportEvaluations(): void {
    // Aquí podrías implementar la exportación a CSV o PDF
    console.log('Exportando evaluaciones...', this.filteredEvaluations);
  }
}