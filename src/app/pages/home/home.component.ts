import { Router, RouterModule } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  constructor(private router: Router) { }
  goToLogin() {
    this.router.navigate(['/login']);

  }
  goToRegister() {
    this.router.navigate(['/register']);


  }
     cursos = [
    {
      id: 1,
      titulo: 'Fundamentos del Fútbol',
      descripcion: 'Aprende las bases técnicas y tácticas del fútbol. Desarrolla habilidades fundamentales para el juego.',
      imagen: 'https://cdn.pixabay.com/photo/2016/06/09/12/18/soccer-1446268_960_720.jpg',
      rating: 4.5,
      nivel: 'Principiante'
    },
    {
      id: 2,
      titulo: 'Arbitraje Deportivo',
      descripcion: 'Conviértete en árbitro profesional. Conoce las reglas y desarrolla criterio deportivo.',
      imagen: 'https://cdn.pixabay.com/photo/2016/11/29/09/36/football-1868110_960_720.jpg',
      rating: 4.8,
      nivel: 'Intermedio'
    },
    {
      id: 3,
      titulo: 'Liderazgo en el Deporte',
      descripcion: 'Desarrolla habilidades de liderazgo y trabajo en equipo a través del deporte.',
      imagen: 'https://cdn.pixabay.com/photo/2017/09/26/14/56/team-2788581_960_720.jpg',
      rating: 3.7,
      nivel: 'Avanzado'
    },
    {
      id: 4,
      titulo: 'Psicología Deportiva',
      descripcion: 'Entiende los aspectos psicológicos del rendimiento deportivo y la formación de valores.',
      imagen: 'https://cdn.pixabay.com/photo/2017/08/07/14/02/people-2604149_960_720.jpg',
      rating: 4.6,
      nivel: 'Intermedio'
    },
    {
      id: 5,
      titulo: 'Entrenamiento Juvenil',
      descripcion: 'Técnicas especializadas para el entrenamiento y desarrollo de jóvenes deportistas.',
      imagen: 'https://cdn.pixabay.com/photo/2016/11/29/13/00/analytics-1869025_960_720.jpg',
      rating: 4.9,
      nivel: 'Avanzado'
    },
    {
      id: 6,
      titulo: 'Fair Play y Valores',
      descripcion: 'Promoción del juego limpio y valores deportivos en la competencia juvenil.',
      imagen: 'https://cdn.pixabay.com/photo/2017/05/09/13/33/handshake-2298455_960_720.jpg',
      rating: 4.4,
      nivel: 'Principiante'
    }
  ];

  currentIndex = 0;
  cursosPerPage = 3; // Número de cursos visibles por página
  totalPages = 0;

  ngOnInit() {
    this.totalPages = Math.ceil(this.cursos.length / this.cursosPerPage);
  }

  // Obtener cursos visibles en la página actual
  get cursosVisibles() {
    const start = this.currentIndex * this.cursosPerPage;
    const end = start + this.cursosPerPage;
    return this.cursos.slice(start, end);
  }

  // Navegar a página específica
  goToPage(pageIndex: number) {
    if (pageIndex >= 0 && pageIndex < this.totalPages) {
      this.currentIndex = pageIndex;
    }
  }

  // Página anterior
  previousPage() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  // Página siguiente
  nextPage() {
    if (this.currentIndex < this.totalPages - 1) {
      this.currentIndex++;
    }
  }

  // Generar array para los indicadores
  get pageIndicators() {
    return Array(this.totalPages).fill(0).map((_, i) => i);
  }

  // Generar estrellas para rating
  getStarArray(rating: number) {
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

  // Navegar al curso
  entrarCurso(cursoId: number) {
    // Aquí implementarías la navegación al curso específico
    console.log('Navegando al curso:', cursoId);
    // this.router.navigate(['/curso', cursoId]);
  }
}
  

