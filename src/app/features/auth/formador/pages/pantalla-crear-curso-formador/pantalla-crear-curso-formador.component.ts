import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';

interface Categoria {
  id: number;
  nombre: string;
  selected: boolean;
}

interface Requisito {
  texto: string;
}

interface Respuesta {
  texto: string;
  correcta: boolean;
}

interface Pregunta {
  texto: string;
  respuestas: Respuesta[];
}

interface Insignia {
  descripcion: string;
  imagen: string;
}

interface SeccionContenido {
  titulo: string;
  contenido: string;
  imagen: string;
  video: string;
}

interface Curso {
  titulo: string;
  descripcion: string;
  descripcionDetallada: string;
  imagen: string;
  requisitos: Requisito[];
  categorias: number[];
  insignia: Insignia;
  examenDiagnostico: Pregunta[];
  contenido: SeccionContenido[];
}

@Component({
  selector: 'app-pantalla-crear-curso-formador',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './pantalla-crear-curso-formador.component.html',
  styleUrl: './pantalla-crear-curso-formador.component.css'
})
export class PantallaCrearCursoFormadorComponent implements OnInit {
  showSuccessAlert: boolean = false;
  curso: Curso = {
    titulo: '',
    descripcion: '',
    descripcionDetallada: '',
    imagen: '',
    requisitos: [{ texto: '' }],
    categorias: [],
    insignia: {
      descripcion: '',
      imagen: ''
    },
    examenDiagnostico: [
      {
        texto: '',
        respuestas: [
          { texto: '', correcta: false },
          { texto: '', correcta: false }
        ]
      }
    ],
    contenido: [
      {
        titulo: '',
        contenido: '',
        imagen: '',
        video: ''
      }
    ]
  };

  categorias: Categoria[] = [
    { id: 1, nombre: 'Fútbol', selected: false },
    { id: 2, nombre: 'Baseball', selected: false },
    { id: 3, nombre: 'Acondicionamiento', selected: false },
    { id: 4, nombre: 'Etc', selected: false }
  ];

  constructor(private sanitizer: DomSanitizer,
    private router: Router
  ) { }

  ngOnInit(): void { }

  // Navegación
  goToProfile(): void {
    this.router.navigate(['/pantalla-perfil-estudiante']);

  }

   goToStudents() {

    this.router.navigate(['/pantalla-verEstudiante']);

  }
  goToMainMenu() {
    this.router.navigate(['/pantalla-inicio-formador']);

  }
  goToForo() {
    this.router.navigate(['/pantalla-verForo-formador']);
  }

  // Manejo de categorías
  toggleCategoria(categoria: Categoria): void {
    categoria.selected = !categoria.selected;

    if (categoria.selected) {
      if (!this.curso.categorias.includes(categoria.id)) {
        this.curso.categorias.push(categoria.id);
      }
    } else {
      const index = this.curso.categorias.indexOf(categoria.id);
      if (index > -1) {
        this.curso.categorias.splice(index, 1);
      }
    }
  }

  // Manejo de requisitos
  addRequisito(): void {
    this.curso.requisitos.push({ texto: '' });
  }

  removeRequisito(index: number): void {
    if (this.curso.requisitos.length > 1) {
      this.curso.requisitos.splice(index, 1);
    }
  }

  // Manejo de imágenes
  onImageSelect(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.curso.imagen = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onInsigniaSelect(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.curso.insignia.imagen = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSeccionImageSelect(event: any, seccionIndex: number): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.curso.contenido[seccionIndex].imagen = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  // Manejo de preguntas del examen diagnóstico
  addPregunta(): void {
    this.curso.examenDiagnostico.push({
      texto: '',
      respuestas: [
        { texto: '', correcta: false },
        { texto: '', correcta: false }
      ]
    });
  }

  removePregunta(index: number): void {
    if (this.curso.examenDiagnostico.length > 1) {
      this.curso.examenDiagnostico.splice(index, 1);
    }
  }

  // Manejo de respuestas
  addRespuesta(preguntaIndex: number): void {
    this.curso.examenDiagnostico[preguntaIndex].respuestas.push({
      texto: '',
      correcta: false
    });
  }

  removeRespuesta(preguntaIndex: number, respuestaIndex: number): void {
    if (this.curso.examenDiagnostico[preguntaIndex].respuestas.length > 2) {
      this.curso.examenDiagnostico[preguntaIndex].respuestas.splice(respuestaIndex, 1);
    }
  }

  // Manejo de respuestas correctas (solo una por pregunta)
  onRespuestaCorrectaChange(preguntaIndex: number, respuestaIndex: number): void {
    const pregunta = this.curso.examenDiagnostico[preguntaIndex];

    // Si se marca como correcta, desmarcar las demás
    if (pregunta.respuestas[respuestaIndex].correcta) {
      pregunta.respuestas.forEach((respuesta, index) => {
        if (index !== respuestaIndex) {
          respuesta.correcta = false;
        }
      });
    }
  }

  // Manejo de secciones de contenido
  addSeccion(): void {
    this.curso.contenido.push({
      titulo: '',
      contenido: '',
      imagen: '',
      video: ''
    });
  }

  removeSeccion(index: number): void {
    if (this.curso.contenido.length > 1) {
      this.curso.contenido.splice(index, 1);
    }
  }

  // Manejo de videos de YouTube
  getVideoEmbedUrl(url: string): SafeResourceUrl {
    if (!url) return '';

    let videoId = '';

    // Extraer ID del video de diferentes formatos de URL de YouTube
    if (url.includes('youtube.com/watch?v=')) {
      videoId = url.split('youtube.com/watch?v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    } else if (url.includes('youtube.com/embed/')) {
      videoId = url.split('youtube.com/embed/')[1].split('?')[0];
    }

    if (videoId) {
      const embedUrl = `https://www.youtube.com/embed/${videoId}`;
      return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
    }

    return '';
  }

  // Validación del formulario
  validarFormulario(): boolean {
    // Validar campos obligatorios
    if (!this.curso.titulo.trim()) {
      alert('El título del curso es obligatorio');
      return false;
    }

    if (!this.curso.descripcion.trim()) {
      alert('La descripción del curso es obligatoria');
      return false;
    }

    if (this.curso.categorias.length === 0) {
      alert('Debe seleccionar al menos una categoría');
      return false;
    }

    // Validar examen diagnóstico
    for (let i = 0; i < this.curso.examenDiagnostico.length; i++) {
      const pregunta = this.curso.examenDiagnostico[i];

      if (!pregunta.texto.trim()) {
        alert(`La pregunta ${i + 1} no puede estar vacía`);
        return false;
      }

      let tieneRespuestaCorrecta = false;
      let respuestasCompletas = true;

      pregunta.respuestas.forEach(respuesta => {
        if (!respuesta.texto.trim()) {
          respuestasCompletas = false;
        }
        if (respuesta.correcta) {
          tieneRespuestaCorrecta = true;
        }
      });

      if (!respuestasCompletas) {
        alert(`Todas las respuestas de la pregunta ${i + 1} deben estar completas`);
        return false;
      }

      if (!tieneRespuestaCorrecta) {
        alert(`La pregunta ${i + 1} debe tener al menos una respuesta correcta`);
        return false;
      }
    }

    // Validar contenido
    for (let i = 0; i < this.curso.contenido.length; i++) {
      const seccion = this.curso.contenido[i];

      if (!seccion.titulo.trim()) {
        alert(`El título de la sección ${i + 1} es obligatorio`);
        return false;
      }

      if (!seccion.contenido.trim()) {
        alert(`El contenido de la sección ${i + 1} es obligatorio`);
        return false;
      }
    }

    return true;
  }

  // Guardar curso


  // Método mejorado para guardar curso
  guardarCurso(): void {
    if (this.validarFormulario()) {
      // Mostrar alerta de éxito
      this.showSuccessAlert = true;

      // Auto-cerrar después de 3 segundos
      setTimeout(() => {
        this.closeSuccessAlert();
      }, 3000);

      // Navegar después de 2 segundos
      setTimeout(() => {
        this.router.navigate(['/pantalla-CrearExamen-formador']);
      }, 2000);
    }
  }
 
  // Métodos auxiliares para debugging
  logCurso(): void {
    console.log('Estado actual del curso:', this.curso);
  }

  resetForm(): void {
    if (confirm('¿Está seguro de que desea limpiar el formulario? Se perderán todos los datos ingresados.')) {
      this.curso = {
        titulo: '',
        descripcion: '',
        descripcionDetallada: '',
        imagen: '',
        requisitos: [{ texto: '' }],
        categorias: [],
        insignia: {
          descripcion: '',
          imagen: ''
        },
        examenDiagnostico: [
          {
            texto: '',
            respuestas: [
              { texto: '', correcta: false },
              { texto: '', correcta: false }
            ]
          }
        ],
        contenido: [
          {
            titulo: '',
            contenido: '',
            imagen: '',
            video: ''
          }
        ]
      };

      // Reset categorías
      this.categorias.forEach(categoria => {
        categoria.selected = false;
      });
    }
  }
  closeSuccessAlert(): void {
    this.showSuccessAlert = false;
  }

  // Método opcional para mostrar diferentes tipos de alertas
  showAlert(message: string, type: 'success' | 'warning' | 'error' = 'success', duration: number = 3000): void {

    if (type === 'success') {
      this.showSuccessAlert = true;
      setTimeout(() => {
        this.closeSuccessAlert();
      }, duration);
    }
  }
}