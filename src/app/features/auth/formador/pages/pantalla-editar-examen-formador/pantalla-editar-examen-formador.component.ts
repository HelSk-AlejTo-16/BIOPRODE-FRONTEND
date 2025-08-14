import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
interface Respuesta {
  textoE: string;
  correctaE: boolean;
}

interface RespuestaAE {
  textoAE: string;
  correctaAE: boolean;
}

interface Pregunta {
  textoE: string;
  respuestasE: Respuesta[];
}

interface PreguntaAE {
  textoAE: string;
  respuestasAE: RespuestaAE[];
}

interface Curso {
  id?: number;
  nombre: string;
  Evaluacion: Pregunta[];
  AutoEvaluacion: PreguntaAE[];
}
@Component({
  selector: 'app-pantalla-editar-examen-formador',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './pantalla-editar-examen-formador.component.html',
  styleUrl: './pantalla-editar-examen-formador.component.css'
})
export class PantallaEditarExamenFormadorComponent implements OnInit {

  curso: Curso = {
    nombre: '',
    Evaluacion: [],
    AutoEvaluacion: []
  };

  esModoEdicion: boolean = false;
  cursoId: number | null = null;
  cursoOriginal: Curso | null = null; // Para restaurar en caso de cancelar

  constructor(
    private route: ActivatedRoute,
    private router: Router
    // Aquí inyectarías tu servicio de cursos
  ) { }

  ngOnInit(): void {
    // Verificar si estamos en modo edición
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.cursoId = +params['id'];
        this.esModoEdicion = true;
        this.cargarCurso(this.cursoId);
      } else {
        this.inicializarCursoNuevo();
      }
    });
  }

  inicializarCursoNuevo(): void {
    this.curso = {
      nombre: '',
      Evaluacion: [this.crearPreguntaVacia()],
      AutoEvaluacion: [this.crearPreguntaAEVacia()]
    };
  }

  cargarCurso(id: number): void {
    // Aquí harías la llamada al servicio para cargar el curso
    // Por ahora simulo datos de ejemplo
    // this.cursoService.obtenerCurso(id).subscribe(curso => {
    //   this.curso = { ...curso };
    //   this.cursoOriginal = { ...curso };
    // });
    
    // Datos de ejemplo para testing
    this.curso = {
      id: id,
      nombre: 'Curso de Ejemplo',
      Evaluacion: [
        {
          textoE: 'Pregunta de ejemplo 1',
          respuestasE: [
            { textoE: 'Respuesta 1', correctaE: true },
            { textoE: 'Respuesta 2', correctaE: false }
          ]
        }
      ],
      AutoEvaluacion: [
        {
          textoAE: 'Pregunta de autoevaluación 1',
          respuestasAE: [
            { textoAE: 'Respuesta A', correctaAE: true },
            { textoAE: 'Respuesta B', correctaAE: false }
          ]
        }
      ]
    };
    
    // Guardamos una copia para poder cancelar
    this.cursoOriginal = JSON.parse(JSON.stringify(this.curso));
  }

  crearPreguntaVacia(): Pregunta {
    return {
      textoE: '',
      respuestasE: [
        { textoE: '', correctaE: false },
        { textoE: '', correctaE: false }
      ]
    };
  }

  crearPreguntaAEVacia(): PreguntaAE {
    return {
      textoAE: '',
      respuestasAE: [
        { textoAE: '', correctaAE: false },
        { textoAE: '', correctaAE: false }
      ]
    };
  }

  // Métodos para Evaluación
  addPregunta(): void {
    this.curso.Evaluacion.push(this.crearPreguntaVacia());
  }

  removePregunta(index: number): void {
    if (this.curso.Evaluacion.length > 1) {
      this.curso.Evaluacion.splice(index, 1);
    }
  }

  addRespuesta(preguntaIndex: number): void {
    this.curso.Evaluacion[preguntaIndex].respuestasE.push({ textoE: '', correctaE: false });
  }

  removeRespuesta(preguntaIndex: number, respuestaIndex: number): void {
    const pregunta = this.curso.Evaluacion[preguntaIndex];
    if (pregunta.respuestasE.length > 2) {
      pregunta.respuestasE.splice(respuestaIndex, 1);
    }
  }

  onRespuestaCorrectaChange(preguntaIndex: number, respuestaIndex: number): void {
    const pregunta = this.curso.Evaluacion[preguntaIndex];
    // Desmarcar otras respuestas si se marca esta como correcta
    if (pregunta.respuestasE[respuestaIndex].correctaE) {
      pregunta.respuestasE.forEach((resp, index) => {
        if (index !== respuestaIndex) {
          resp.correctaE = false;
        }
      });
    }
  }

  // Métodos para AutoEvaluación
  addPreguntaAuto(): void {
    this.curso.AutoEvaluacion.push(this.crearPreguntaAEVacia());
  }

  removePreguntaAuto(index: number): void {
    if (this.curso.AutoEvaluacion.length > 1) {
      this.curso.AutoEvaluacion.splice(index, 1);
    }
  }

  addRespuestaAuto(preguntaIndex: number): void {
    this.curso.AutoEvaluacion[preguntaIndex].respuestasAE.push({ textoAE: '', correctaAE: false });
  }

  removeRespuestaAuto(preguntaIndex: number, respuestaIndex: number): void {
    const pregunta = this.curso.AutoEvaluacion[preguntaIndex];
    if (pregunta.respuestasAE.length > 2) {
      pregunta.respuestasAE.splice(respuestaIndex, 1);
    }
  }

  onRespuestaCorrectaChangeAuto(preguntaIndex: number, respuestaIndex: number): void {
    const pregunta = this.curso.AutoEvaluacion[preguntaIndex];
    // Desmarcar otras respuestas si se marca esta como correcta
    if (pregunta.respuestasAE[respuestaIndex].correctaAE) {
      pregunta.respuestasAE.forEach((resp, index) => {
        if (index !== respuestaIndex) {
          resp.correctaAE = false;
        }
      });
    }
  }

  // Métodos de navegación
  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  goToInicio(): void {
    this.router.navigate(['/inicio']);
  }

  // Métodos principales
  guardarCurso(): void {
    if (this.validarCurso()) {
      if (this.esModoEdicion) {
        this.actualizarCurso();
      } else {
        this.crearCurso();
      }
    }
  }

  crearCurso(): void {
    // Aquí harías la llamada al servicio para crear el curso
    // this.cursoService.crearCurso(this.curso).subscribe(response => {
    //   console.log('Curso creado exitosamente');
    //   this.router.navigate(['/cursos']);
    // });
    
    console.log('Creando curso:', this.curso);
    // Simular navegación
    alert('Curso creado exitosamente');
  }

  actualizarCurso(): void {
    // Aquí harías la llamada al servicio para actualizar el curso
    // this.cursoService.actualizarCurso(this.cursoId, this.curso).subscribe(response => {
    //   console.log('Curso actualizado exitosamente');
    //   this.router.navigate(['/cursos']);
    // });
    
    console.log('Actualizando curso:', this.curso);
    // Simular navegación
    alert('Curso actualizado exitosamente');
  }

  cancelarEdicion(): void {
    if (this.cursoOriginal) {
      // Restaurar el curso original
      this.curso = JSON.parse(JSON.stringify(this.cursoOriginal));
    }
    this.router.navigate(['/cursos']);
  }

  validarCurso(): boolean {
    // Validar que al menos hay una pregunta en evaluación
    if (this.curso.Evaluacion.length === 0) {
      alert('Debe haber al menos una pregunta en la evaluación');
      return false;
    }

    // Validar que todas las preguntas tengan texto
    for (let pregunta of this.curso.Evaluacion) {
      if (!pregunta.textoE.trim()) {
        alert('Todas las preguntas deben tener texto');
        return false;
      }

      // Validar que todas las respuestas tengan texto
      for (let respuesta of pregunta.respuestasE) {
        if (!respuesta.textoE.trim()) {
          alert('Todas las respuestas deben tener texto');
          return false;
        }
      }

      // Validar que haya al menos una respuesta correcta
      if (!pregunta.respuestasE.some(resp => resp.correctaE)) {
        alert('Cada pregunta debe tener al menos una respuesta correcta');
        return false;
      }
    }

    // Validar AutoEvaluación
    if (this.curso.AutoEvaluacion.length === 0) {
      alert('Debe haber al menos una pregunta en la autoevaluación');
      return false;
    }

    for (let pregunta of this.curso.AutoEvaluacion) {
      if (!pregunta.textoAE.trim()) {
        alert('Todas las preguntas de autoevaluación deben tener texto');
        return false;
      }

      for (let respuesta of pregunta.respuestasAE) {
        if (!respuesta.textoAE.trim()) {
          alert('Todas las respuestas de autoevaluación deben tener texto');
          return false;
        }
      }

      if (!pregunta.respuestasAE.some(resp => resp.correctaAE)) {
        alert('Cada pregunta de autoevaluación debe tener al menos una respuesta correcta');
        return false;
      }
    }

    return true;
  }
}
