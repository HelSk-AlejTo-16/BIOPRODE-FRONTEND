import { Route, Router } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { text } from 'stream/consumers';

@Component({
  selector: 'app-pantalla-inicio-alumno',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pantalla-inicio-alumno.component.html',
  styleUrl: './pantalla-inicio-alumno.component.css'
})
export class PantallaInicioAlumnoComponent {

  constructor(private router: Router) { }
  goToProfile() {
    this.router.navigate(['/pantalla-perfil-estudiante']);

  }
  goToSolicito(){
this.router.navigate(['/pantalla-solicitar-estudiante']);


  }
  categorias = [
    'Todas',
    'Fútbol',
    'Arbitraje',
    'Liderazgo',
    'Psicología',
    'Entrenamiento',
    'Valores',
    'Técnica',
    'Táctica',
    'Físico'
  ];

  categoriaSeleccionada = 'Todas';

  cursos = [
    {
      id: 1,
      titulo: 'Fundamentos del Fútbol',
      descripcion: 'Aprende las bases técnicas y tácticas del fútbol. Desarrolla habilidades fundamentales para el juego.',
      imagen: 'https://cdn.pixabay.com/photo/2016/06/09/12/18/soccer-1446268_960_720.jpg',
      rating: 4.5,
      nivel: 'Principiante',
      categoria: 'Valores'
    },
    {
      id: 2,
      titulo: 'Arbitraje Deportivo',
      descripcion: 'Conviértete en árbitro profesional. Conoce las reglas y desarrolla criterio deportivo.',
      imagen: 'https://cdn.pixabay.com/photo/2016/11/29/09/36/football-1868110_960_720.jpg',
      rating: 2,
      nivel: 'Intermedio',
      categoria: 'Valores'
    },
    {
      id: 3,
      titulo: 'Liderazgo en el Deporte',
      descripcion: 'Desarrolla habilidades de liderazgo y trabajo en equipo a través del deporte.',
      imagen: 'https://cdn.pixabay.com/photo/2017/09/26/14/56/team-2788581_960_720.jpg',
      rating: 3.7,
      nivel: 'Avanzado',
      categoria: 'Valores'
    },
    {
      id: 4,
      titulo: 'Psicología Deportiva',
      descripcion: 'Entiende los aspectos psicológicos del rendimiento deportivo y la formación de valores.',
      imagen: 'https://cdn.pixabay.com/photo/2017/08/07/14/02/people-2604149_960_720.jpg',
      rating: 4.6,
      nivel: 'Intermedio',
      categoria: 'Valores'
    },
    {
      id: 5,
      titulo: 'Entrenamiento Juvenil',
      descripcion: 'Técnicas especializadas para el entrenamiento y desarrollo de jóvenes deportistas.',
      imagen: 'https://cdn.pixabay.com/photo/2016/11/29/13/00/analytics-1869025_960_720.jpg',
      rating: 4.9,
      nivel: 'Avanzado',
      categoria: 'Valores'
    },
    {
      id: 6,
      titulo: 'Fair Play y Valores',
      descripcion: 'Promoción del juego limpio y valores deportivos en la competencia juvenil.',
      imagen: 'https://cdn.pixabay.com/photo/2017/05/09/13/33/handshake-2298455_960_720.jpg',
      rating: 4.4,
      nivel: 'Principiante',
      categoria: 'Valores'
    }
  ];
  cursos1 = [
    {
      id: 1,
      titulo: 'Fundamentos del Fútbol',
      descripcion: 'Aprende las bases técnicas y tácticas del fútbol. Desarrolla habilidades fundamentales para el juego.',
      imagen: 'https://cdn.pixabay.com/photo/2016/06/09/12/18/soccer-1446268_960_720.jpg',
      rating: 4.5,
      categoria: 'Fútbol',
      nivel: 'Avanzado'
    },
    {
      id: 2,
      titulo: 'Arbitraje Deportivo',
      descripcion: 'Conviértete en árbitro profesional. Conoce las reglas y desarrolla criterio deportivo.',
      imagen: 'https://cdn.pixabay.com/photo/2016/11/29/09/36/football-1868110_960_720.jpg',
      rating: 4.8,
      categoria: 'Arbitraje',
      nivel: 'Avanzado'
    },
    {
      id: 3,
      titulo: 'Liderazgo en el Deporte',
      descripcion: 'Desarrolla habilidades de liderazgo y trabajo en equipo a través del deporte.',
      imagen: 'https://cdn.pixabay.com/photo/2017/09/26/14/56/team-2788581_960_720.jpg',
      rating: 3.7,
      categoria: 'Psicología',
      nivel: 'Avanzado'
    },
    {
      id: 4,
      titulo: 'Psicología Deportiva',
      descripcion: 'Entiende los aspectos psicológicos del rendimiento deportivo y la formación de valores.',
      imagen: 'https://cdn.pixabay.com/photo/2017/08/07/14/02/people-2604149_960_720.jpg',
      rating: 4.6,
      categoria: 'Psicología',
      nivel: 'Avanzado'
    },
    {
      id: 5,
      titulo: 'Entrenamiento Juvenil',
      descripcion: 'Técnicas especializadas para el entrenamiento y desarrollo de jóvenes deportistas.',
      imagen: 'https://cdn.pixabay.com/photo/2016/11/29/13/00/analytics-1869025_960_720.jpg',
      rating: 4.9,
      categoria: 'Físico',
      nivel: 'Avanzado'
    },
    {
      id: 6,
      titulo: 'Fair Play y Valores',
      descripcion: 'Promoción del juego limpio y valores deportivos en la competencia juvenil.',
      imagen: 'https://cdn.pixabay.com/photo/2017/05/09/13/33/handshake-2298455_960_720.jpg',
      rating: 4.4,
      categoria: 'Valores', nivel: 'Avanzado'
    }
  ];

  currentIndex = 0;
  cursosPerPage = 4; // Número de cursos visibles por página
  totalPages = 0;

  ngOnInit() {
    this.totalPages = Math.ceil(this.cursos.length / this.cursosPerPage);
    this.filtrarCursos(); // Inicializar los cursos filtrados
  }

  // Obtener cursos visibles en la página actual
  get cursosVisibles() {
    const start = this.currentIndex * this.cursosPerPage;
    const end = start + this.cursosPerPage;
    return this.cursos.slice(start, end);
  }
  get cursosVisibles1() {
    const start = this.currentIndex * this.cursosPerPage;
    const end = start + this.cursosPerPage;
    return this.cursosFiltrados.slice(start, end);
  }

  // Navegar a página específica
  goToPage(pageIndex: number) {
    if (pageIndex >= 0 && pageIndex < this.totalPages) {
      this.currentIndex = pageIndex;
    }
  }

  // Página anterior
  previousPage():void {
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
  this.router.navigate(['/pantalla-inscripcionACurso-estudiante/', cursoId]);
  }


  cursosFiltrados = [...this.cursos1];
  cambiarCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
    this.filtrarCursos();
    // Resetear el índice del carrusel al cambiar categoría
    this.currentIndex = 0;
  }

  // Método para filtrar cursos
  filtrarCursos() {
    if (this.categoriaSeleccionada === 'Todas') {
      this.cursosFiltrados = [...this.cursos1];
    } else {
      this.cursosFiltrados = this.cursos1.filter(curso =>
        curso.categoria === this.categoriaSeleccionada
      );
    }
    // Recalcular el total de páginas después del filtrado
    this.totalPages = Math.ceil(this.cursosFiltrados.length / this.cursosPerPage);
  }



  //Modal (Ayuda ya son 243 Líneas de código...)

  mostrarModal = false;
  pasoActual = 1;
  totalPasos = 3;

  encuestaData1 = {
    paso1: {
      pregunta1: 0,
      pregunta2: 0,
      pregunta3: 0,
      pregunta4: 0,
      pregunta5: 0,
      pregunta6: 0,
      pregunta7: 0,
    },

    paso2: {
      textBox1: '',
      textBox2: '',
      textBox3: ''
    },
    paso3: {
      combo1: '',
      combo2: '',

    }

  };
  preguntasPaso1 = [
  'El deporte infantil mejora el rendimiento escolar.',
  'El deporte ayuda a desarrollar habilidades sociales como la empatía.',
  'El deporte es esencial para la salud mental de los niños y niñas.',
  'El fútbol puede formar valores como el respeto y el trabajo en equipo.',
  'Los niños deben tener las mismas oportunidades que las niñas en el deporte.',
  'La actividad física debe ser parte central del sistema educativo.',
  'El deporte puede ayudar a prevenir adicciones y conductas de riesgo.'
];
  preguntaPaso2 =[
    '¿Qué beneficios principales crees que tiene el deporte para los niños y niñas?',
    '¿Qué obstáculos has observado para los niños practiquen deporte en tu comunidad?',
    '¿Qué tipo de apoyo consideras más urgente en tu comunidad para fortalecer el deporte infantil?'
  ];

  preguntaPaso3= [
    '¿Te gustaría que usemos la información para una investigación más a fondo?',
    'Te gustaría recibir un resumen de los resultados de esta encuesta?'

  ];

abrirModal() {
  this.mostrarModal = true;
  this.pasoActual = 1;
  
}

cerrarModal() {
  this.mostrarModal = false;
  this.pasoActual = 1;
}

// Navegación entre pasos
siguientePaso() {
  if (this.validarPasoActual()) {
    if (this.pasoActual < this.totalPasos) {
      this.pasoActual++;
    }
  }
}

pasoAnterior() {
  if (this.pasoActual > 1) {
    this.pasoActual--;
  }
}

// Validación de pasos
validarPasoActual(): boolean {
  switch (this.pasoActual) {
    case 1:
      return this.validarPaso1();
    case 2:
      return this.validarPaso2();
    case 3:
      return this.validarPaso3();
    default:
      return true;
  }
}

validarPaso1(): boolean {
  const respuestas = Object.values(this.encuestaData1.paso1) as number[];
  const todasRespondidas = respuestas.every(respuesta => respuesta > 0);
 
  if (!todasRespondidas) {
    alert('Por favor responde todas las preguntas antes de continuar.');
    return false;
  }
  return true;
}

validarPaso2(): boolean {
  const { textBox1, textBox2, textBox3 } = this.encuestaData1.paso2;
  if (!textBox1.trim() || !textBox2.trim() || !textBox3.trim()) {
    alert('Por favor completa todos los campos obligatorios.');
    return false;
  }
  return true;
}

validarPaso3(): boolean {
  const { combo1, combo2 } = this.encuestaData1.paso3;
  
  if (!combo1 || combo1 === '') {
    alert('Por favor selecciona si aceptas el tratamiento confidencial de tu información.');
    return false;
  }
  
  if (!combo2 || combo2 === '') {
    alert('Por favor selecciona si deseas recibir un resumen de los resultados.');
    return false;
  }
  
  return true;
}


// Finalizar encuesta
finalizarEncuesta() {
  if (this.validarPaso3()) {
    console.log('Datos de la encuesta:', this.encuestaData1);
    // Aquí puedes enviar los datos al servidor
    alert('¡Encuesta completada con éxito!');
    this.cerrarModal();
  }
}

// Método para obtener el array de números del 1 al 5
getRatingArray(): number[] {
  return [1, 2, 3, 4, 5];
}

// Método para obtener el título del paso actual
getTituloPaso(): string {
  switch (this.pasoActual) {
    case 1:
      return 'Sección 1. Afirmaciones';
    case 2:
      return 'Sección 2. Preguntas abiertas';
    case 3:
      return 'Sección 3. Consentimiento';
    default:
      return 'Encuesta';
  }
}
getPreguntaValue(index: number): number {
  const key = `pregunta${index + 1}` as keyof typeof this.encuestaData1.paso1;
  return this.encuestaData1.paso1[key];
}

// Método para seleccionar respuesta
seleccionarRespuesta(index: number, valor: number): void {
  const key = `pregunta${index + 1}` as keyof typeof this.encuestaData1.paso1;
  this.encuestaData1.paso1[key] = valor;
}

}
