import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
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

interface PreguntaEvaluacion {
  textoE: string;
  respuestasE: RespuestaEvaluacion[];
}

interface RespuestaEvaluacion {
  textoE: string;
  correctaE: boolean;
}

interface PreguntaAutoEvaluacion {
  textoAE: string;
  respuestasAE: RespuestaAutoEvaluacion[];
}

interface RespuestaAutoEvaluacion {
  textoAE: string;
  correctaAE: boolean;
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
  Evaluacion:PreguntaEvaluacion[];
  AutoEvaluacion:PreguntaAutoEvaluacion[];
}
@Component({
  selector: 'app-pantalla-crear-examen-formador',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './pantalla-crear-examen-formador.component.html',
  styleUrl: './pantalla-crear-examen-formador.component.css'
})
export class PantallaCrearExamenFormadorComponent implements OnInit {
// Navegación
 validationErrors: string[] = [];
showValidationAlert: boolean = false;

   goToStudents() {

    this.router.navigate(['/pantalla-verEstudiante']);

  }
  goToMainMenu() {
    this.router.navigate(['/pantalla-inicio-formador']);

  }
  goToForo() {
    this.router.navigate(['/pantalla-verForo-formador']);
  }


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
    ],
     Evaluacion: [
      {
        textoE: '',
        respuestasE: [
          { textoE: '', correctaE: false },
          { textoE: '', correctaE: false }
        ]
      }
    ],
   AutoEvaluacion: [
      {
        textoAE: '',
        respuestasAE: [
          { textoAE: '', correctaAE: false },
          { textoAE: '', correctaAE: false }
        ]
      }
    ],
  };

  categorias: Categoria[] = [
    { id: 1, nombre: 'Fútbol', selected: false },
    { id: 2, nombre: 'Baseball', selected: false },
    { id: 3, nombre: 'Acondicionamiento', selected: false },
    { id: 4, nombre: 'Etc', selected: false }
  ];
   constructor(private sanitizer: DomSanitizer,
      private router: Router
    ) {}
  ngOnInit(): void {}
  
  // Navegación
  goToProfile(): void {
  this.router.navigate(['/pantalla-perfil-estudiante']);
  
  }

  goToInicio(): void {
    this.router.navigate(['pantalla-inicio-formador']);
  }

  // Manejo de preguntas del examen 
  addPregunta(): void {
    this.curso.Evaluacion.push({
      textoE: '',
      respuestasE: [
        { textoE: '', correctaE: false },
        { textoE: '', correctaE: false }
      ]
    });
  }

  removePregunta(index: number): void {
    if (this.curso.Evaluacion.length > 1) {
      this.curso.Evaluacion.splice(index, 1);
    }
  }

  // Manejo de respuestas
  addRespuesta(preguntaIndex: number): void {
    this.curso.Evaluacion[preguntaIndex].respuestasE.push({
      textoE: '',
      correctaE: false
    });
  }

  removeRespuesta(preguntaIndex: number, respuestaIndex: number): void {
    if (this.curso.Evaluacion[preguntaIndex].respuestasE.length > 2) {
      this.curso.Evaluacion[preguntaIndex].respuestasE.splice(respuestaIndex, 1);
    }
  }

  // Manejo de respuestas correctas (solo una por pregunta)
  onRespuestaCorrectaChange(preguntaIndex: number, respuestaIndex: number): void {
    const pregunta = this.curso.Evaluacion[preguntaIndex];
    
    // Si se marca como correcta, desmarcar las demás
    if (pregunta.respuestasE[respuestaIndex].correctaE) {
      pregunta.respuestasE.forEach((respuestaE, index) => {
        if (index !== respuestaIndex) {
          respuestaE.correctaE = false;
        }
      });
    }
  }



    // Manejo de preguntas del examen diagnóstico
  addPreguntaAuto(): void {
    this.curso.AutoEvaluacion.push({
      textoAE: '',
      respuestasAE: [
        { textoAE: '', correctaAE: false },
        { textoAE: '', correctaAE: false }
      ]
    });
  }

  removePreguntaAuto(index: number): void {
    if (this.curso.AutoEvaluacion.length > 1) {
      this.curso.AutoEvaluacion.splice(index, 1);
    }
  }

  // Manejo de respuestas
  addRespuestaAuto(preguntaIndex: number): void {
    this.curso.AutoEvaluacion[preguntaIndex].respuestasAE.push({
      textoAE: '',
      correctaAE: false
    });
  }

  removeRespuestaAuto(preguntaIndex: number, respuestaIndex: number): void {
    if (this.curso.AutoEvaluacion[preguntaIndex].respuestasAE.length > 2) {
      this.curso.AutoEvaluacion[preguntaIndex].respuestasAE.splice(respuestaIndex, 1);
    }
  }

  // Manejo de respuestas correctas (solo una por pregunta)
  onRespuestaCorrectaChangeAuto(preguntaIndex: number, respuestaIndex: number): void {
    const pregunta = this.curso.AutoEvaluacion[preguntaIndex];
    
    // Si se marca como correcta, desmarcar las demás
    if (pregunta.respuestasAE[respuestaIndex].correctaAE) {
      pregunta.respuestasAE.forEach((respuestaAE, index) => {
        if (index !== respuestaIndex) {
          respuestaAE.correctaAE = false;
        }
      });
    }
  }
  closeSuccessAlert() {
    this.showSuccessAlert = false;
  }
  private validateEvaluacion(): boolean {
  const errors: string[] = [];

  this.curso.Evaluacion.forEach((pregunta, index) => {
    // Validar que la pregunta tenga texto
    if (!pregunta.textoE || pregunta.textoE.trim() === '') {
      errors.push(`La pregunta ${index + 1} de Evaluación no puede estar vacía`);
    }

    // Validar que tenga al menos 2 respuestas
    if (pregunta.respuestasE.length < 2) {
      errors.push(`La pregunta ${index + 1} de Evaluación debe tener al menos 2 respuestas`);
    }

    // Validar que todas las respuestas tengan texto
    let respuestasVacias = 0;
    pregunta.respuestasE.forEach((respuesta, respIndex) => {
      if (!respuesta.textoE || respuesta.textoE.trim() === '') {
        respuestasVacias++;
      }
    });

    if (respuestasVacias > 0) {
      errors.push(`La pregunta ${index + 1} de Evaluación tiene ${respuestasVacias} respuesta(s) vacía(s)`);
    }

    // Validar que tenga exactamente una respuesta correcta
    const respuestasCorrectas = pregunta.respuestasE.filter(r => r.correctaE).length;
    if (respuestasCorrectas === 0) {
      errors.push(`La pregunta ${index + 1} de Evaluación debe tener una respuesta correcta`);
    } else if (respuestasCorrectas > 1) {
      errors.push(`La pregunta ${index + 1} de Evaluación solo puede tener una respuesta correcta`);
    }
  });

  if (errors.length > 0) {
    this.validationErrors = errors;
    return false;
  }

  return true;
}

// Validación para la sección de AutoEvaluación
private validateAutoEvaluacion(): boolean {
  const errors: string[] = [];

  this.curso.AutoEvaluacion.forEach((pregunta, index) => {
    // Validar que la pregunta tenga texto
    if (!pregunta.textoAE || pregunta.textoAE.trim() === '') {
      errors.push(`La pregunta ${index + 1} de AutoEvaluación no puede estar vacía`);
    }

    // Validar que tenga al menos 2 respuestas
    if (pregunta.respuestasAE.length < 2) {
      errors.push(`La pregunta ${index + 1} de AutoEvaluación debe tener al menos 2 respuestas`);
    }

    // Validar que todas las respuestas tengan texto
    let respuestasVacias = 0;
    pregunta.respuestasAE.forEach((respuesta, respIndex) => {
      if (!respuesta.textoAE || respuesta.textoAE.trim() === '') {
        respuestasVacias++;
      }
    });

    if (respuestasVacias > 0) {
      errors.push(`La pregunta ${index + 1} de AutoEvaluación tiene ${respuestasVacias} respuesta(s) vacía(s)`);
    }

    // Validar que tenga exactamente una respuesta correcta
    const respuestasCorrectas = pregunta.respuestasAE.filter(r => r.correctaAE).length;
    if (respuestasCorrectas === 0) {
      errors.push(`La pregunta ${index + 1} de AutoEvaluación debe tener una respuesta correcta`);
    } else if (respuestasCorrectas > 1) {
      errors.push(`La pregunta ${index + 1} de AutoEvaluación solo puede tener una respuesta correcta`);
    }
  });

  if (errors.length > 0) {
    this.validationErrors = [...this.validationErrors, ...errors];
    return false;
  }

  return true;
}

// Validación general del formulario
private validateForm(): boolean {
  this.validationErrors = [];
  
  // Validar que haya al menos una pregunta en cada sección
  if (this.curso.Evaluacion.length === 0) {
    this.validationErrors.push('Debe haber al menos una pregunta en la sección de Evaluación');
  }

  if (this.curso.AutoEvaluacion.length === 0) {
    this.validationErrors.push('Debe haber al menos una pregunta en la sección de AutoEvaluación');
  }

  // Validar ambas secciones
  const evaluacionValid = this.validateEvaluacion();
  const autoEvaluacionValid = this.validateAutoEvaluacion();

  return evaluacionValid && autoEvaluacionValid && this.validationErrors.length === 0;
}

// Método para cerrar alerta de validación
closeValidationAlert(): void {
  this.showValidationAlert = false;
  this.validationErrors = [];
}

// Método para mostrar errores de validación
private showValidationErrors(): void {
  this.showValidationAlert = true;
  
  // Auto-cerrar después de 8 segundos
  setTimeout(() => {
    this.closeValidationAlert();
  }, 8000);
}
  guardarCurso(): void {
   
     if (!this.validateForm()) {
    this.showValidationErrors();
    return;
  }

  // Si pasa todas las validaciones, continuar con el proceso original
  this.showSuccessAlert = true;

  // Auto-cerrar después de 3 segundos
  setTimeout(() => {
    this.closeSuccessAlert();
  }, 3000);

  // Navegar después de 2 segundos
  setTimeout(() => {
    this.router.navigate(['/pantalla-solicitarCurso']);
  }, 2000);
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