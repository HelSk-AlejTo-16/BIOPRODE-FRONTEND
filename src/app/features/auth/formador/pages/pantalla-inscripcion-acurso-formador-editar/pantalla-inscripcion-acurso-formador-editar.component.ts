import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
interface Curso {
  id: number;
  titulo: string;
  descripcion: string;
  imagen: string;
  rating: number;
  nivel: string;
  categoria: string;
  contenido: string[];
  requisitos: string[];
  instructor: string;
  duracion: string;
  precio: number;
  fechaInicio: string;
}
@Component({
  selector: 'app-pantalla-inscripcion-acurso-formador-editar',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './pantalla-inscripcion-acurso-formador-editar.component.html',
  styleUrl: './pantalla-inscripcion-acurso-formador-editar.component.css'
})
export class PantallaInscripcionACursoFormadorEditarComponent implements OnInit {
  cursoId=0;
    curso: Curso | null = null;
  
    cursos: Curso[] = [
      {
        id: 1,
        titulo: 'Fundamentos del Fútbol',
        descripcion: 'Aprende las bases técnicas y tácticas del fútbol. Desarrolla habilidades fundamentales para el juego y comprende los aspectos esenciales de este deporte.',
        imagen: 'https://cdn.pixabay.com/photo/2016/06/09/12/18/soccer-1446268_960_720.jpg',
        rating: 4.5,
        nivel: 'Principiante',
        categoria: 'Fútbol',
        contenido: [
          'Técnicas básicas de control de balón',
          'Fundamentos del pase y recepción',
          'Conceptos tácticos elementales',
          'Reglas básicas del juego',
          'Preparación física inicial'
        ],
        requisitos: [
          'No se requiere experiencia previa',
          'Equipo deportivo básico',
          'Ganas de aprender'
        ],
        instructor: 'Carlos Mendoza',
        duracion: '8 semanas',
        precio: 1500,
        fechaInicio: '2025-07-15'
      },
      {
        id: 2,
        titulo: 'Arbitraje Deportivo',
        descripcion: 'Conviértete en árbitro profesional. Conoce las reglas y desarrolla criterio deportivo para dirigir partidos con autoridad y justicia.',
        imagen: 'https://cdn.pixabay.com/photo/2016/11/29/09/36/football-1868110_960_720.jpg',
        rating: 4.8,
        nivel: 'Intermedio',
        categoria: 'Arbitraje',
        contenido: [
          'Reglamento oficial de fútbol',
          'Técnicas de arbitraje',
          'Manejo de situaciones conflictivas',
          'Comunicación efectiva en el campo',
          'Evaluación práctica de partidos'
        ],
        requisitos: [
          'Conocimientos básicos de fútbol',
          'Examen médico vigente',
          'Disponibilidad para prácticas'
        ],
        instructor: 'María González',
        duracion: '12 semanas',
        precio: 2200,
        fechaInicio: '2025-08-01'
      },
      {
        id: 3,
        titulo: 'Liderazgo en el Deporte',
        descripcion: 'Desarrolla habilidades de liderazgo y trabajo en equipo a través del deporte. Aprende a motivar y guiar equipos hacia el éxito.',
        imagen: 'https://cdn.pixabay.com/photo/2017/09/26/14/56/team-2788581_960_720.jpg',
        rating: 3.7,
        nivel: 'Avanzado',
        categoria: 'Liderazgo',
        contenido: [
          'Fundamentos del liderazgo deportivo',
          'Técnicas de motivación grupal',
          'Resolución de conflictos',
          'Planificación estratégica',
          'Desarrollo de equipos de alto rendimiento'
        ],
        requisitos: [
          'Experiencia en deportes de equipo',
          'Capacidad de comunicación',
          'Compromiso con el desarrollo personal'
        ],
        instructor: 'Roberto Silva',
        duracion: '10 semanas',
        precio: 1800,
        fechaInicio: '2025-07-22'
      },
      {
        id: 4,
        titulo: 'Psicología Deportiva',
        descripcion: 'Entiende los aspectos psicológicos del rendimiento deportivo y la formación de valores. Desarrolla la mentalidad ganadora.',
        imagen: 'https://cdn.pixabay.com/photo/2017/08/07/14/02/people-2604149_960_720.jpg',
        rating: 4.6,
        nivel: 'Intermedio',
        categoria: 'Psicología',
        contenido: [
          'Psicología del rendimiento deportivo',
          'Manejo del estrés y la presión',
          'Motivación y autoconfianza',
          'Concentración y atención',
          'Preparación mental para competencias'
        ],
        requisitos: [
          'Interés en el desarrollo personal',
          'Experiencia deportiva básica',
          'Disposición para la autoreflexión'
        ],
        instructor: 'Ana López',
        duracion: '6 semanas',
        precio: 1600,
        fechaInicio: '2025-08-15'
      },
      {
        id: 5,
        titulo: 'Entrenamiento Juvenil',
        descripcion: 'Técnicas especializadas para el entrenamiento y desarrollo de jóvenes deportistas. Metodología adaptada a cada etapa de crecimiento.',
        imagen: 'https://cdn.pixabay.com/photo/2016/11/29/13/00/analytics-1869025_960_720.jpg',
        rating: 4.9,
        nivel: 'Avanzado',
        categoria: 'Entrenamiento',
        contenido: [
          'Desarrollo motor en jóvenes',
          'Planificación de entrenamientos',
          'Prevención de lesiones',
          'Nutrición deportiva juvenil',
          'Aspectos pedagógicos del entrenamiento'
        ],
        requisitos: [
          'Certificación en educación física o deporte',
          'Experiencia con jóvenes deportistas',
          'Conocimientos de fisiología básica'
        ],
        instructor: 'Diego Ramírez',
        duracion: '14 semanas',
        precio: 2500,
        fechaInicio: '2025-09-01'
      },
      {
        id: 6,
        titulo: 'Fair Play y Valores',
        descripcion: 'Promoción del juego limpio y valores deportivos en la competencia juvenil. Forma deportistas íntegros y respetuosos.',
        imagen: 'https://cdn.pixabay.com/photo/2017/05/09/13/33/handshake-2298455_960_720.jpg',
        rating: 4.4,
        nivel: 'Principiante',
        categoria: 'Valores',
        contenido: [
          'Ética y valores en el deporte',
          'Respeto hacia compañeros y rivales',
          'Manejo de la frustración y el éxito',
          'Responsabilidad social del deportista',
          'Construcción de carácter a través del deporte'
        ],
        requisitos: [
          'Interés en la formación integral',
          'No se requiere experiencia previa',
          'Compromiso con los valores deportivos'
        ],
        instructor: 'Patricia Herrera',
        duracion: '4 semanas',
        precio: 1200,
        fechaInicio: '2025-07-08'
      }
    ];
  
    // Otros cursos para mostrar en la sección "Otros cursos"
    otrosCursos: Curso[] = [];
  
    constructor(
      private route: ActivatedRoute,
      private router: Router
    ) {}
   showSuccessAlert: boolean = false;
   showSuccessAlerto: boolean = false;
    ngOnInit() {
      // Obtener el ID del curso desde la URL
      this.route.params.subscribe(params => {
        this.cursoId = +params['id']; // El + convierte string a number
        this.cargarCurso();
        this.cargarOtrosCursos();
      });
    }
  
    cargarCurso() {
      this.curso = this.cursos.find(curso => curso.id === this.cursoId) || null;
      
      if (!this.curso) {
        // Si no encuentra el curso, redirigir a la página principal
        this.router.navigate(['/pantalla-inicio-alumno']);
      }
    }
  
    cargarOtrosCursos() {
      // Cargar otros cursos excluyendo el actual
      this.otrosCursos = this.cursos
        .filter(curso => curso.id !== this.cursoId)
        .slice(0, 3); // Mostrar solo 3 cursos
    }
  
    // Generar estrellas para rating
    getStarArray(rating: number): string[] {
      const fullStars = Math.floor(rating);
      const hasHalfStar = rating % 1 !== 0;
      const stars = [];
  
      for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
          stars.push('full');
        } else if (i === fullStars && hasHalfStar) {
          stars.push('half');
        } else {
          stars.push('empty');
        }
      }
      return stars;
    }
  
    // Inscribirse al curso
    inscribirse() {
       this.showSuccessAlert = true;
        setTimeout(() => {
          this.router.navigate(['/pantalla-ExamenDiagnostico']); //depende del ID del examen diagnostico
      }, 1000);
    }
   EditarCurso() {
       this.showSuccessAlerto = true;
        setTimeout(() => {
          this.router.navigate(['/pantalla-EditarCurso-formador']); //depende del ID del examen diagnostico
      }, 1000);
    }
  
    // Navegar a otro curso
    verOtroCurso(cursoId: number) {
      this.router.navigate(['/pantalla-inscripcionACurso-estudiante/', cursoId]);
       window.scrollTo(0, 0);
    }
  
    // Volver a la pantalla principal
    volverInicio() {
      this.router.navigate(['/pantalla-inicio-estudiante']);
    }
  
    // Método para formatear el precio
    formatearPrecio(precio: number): string {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
      }).format(precio);
    }
  
    // Método para formatear la fecha
    formatearFecha(fecha: string): string {
      const date = new Date(fecha);
      return date.toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    
    closeSuccessAlert() {
      this.showSuccessAlert = false;
    }

      closeSuccessAlerto() {
      this.showSuccessAlerto = false;
    }

}
