import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
interface Respuesta {
    texto: string;
    correcta: boolean;
}

interface Pregunta {
    texto: string;
    respuestas: Respuesta[];
}

interface EstadoExamen {
    respuestasSeleccionadas: (number | null)[];
    examenCompleto: boolean;
    mostrandoResultados: boolean;
}
@Component({
  selector: 'app-pantalla-examen-final-alumno',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './pantalla-examen-final-alumno.component.html',
  styleUrl: './pantalla-examen-final-alumno.component.css'
})
export class PantallaExamenFinalAlumnoComponent implements OnInit {
constructor(private router:Router){}
  public readonly examenDiagnostico: Pregunta[] = [
    {
      texto: '¿Cuál es la principal función del sistema cardiovascular durante el ejercicio?',
      respuestas: [
        { texto: 'Transportar oxígeno y nutrientes a los músculos activos', correcta: true },
        { texto: 'Regular la temperatura corporal únicamente', correcta: false },
        { texto: 'Producir energía para los músculos', correcta: false },
        { texto: 'Eliminar únicamente el dióxido de carbono', correcta: false }
      ]
    },
    {
      texto: '¿Qué tipo de entrenamiento es más efectivo para mejorar la resistencia cardiovascular?',
      respuestas: [
        { texto: 'Entrenamiento de fuerza con pesas pesadas', correcta: false },
        { texto: 'Ejercicios de flexibilidad y estiramiento', correcta: false },
        { texto: 'Entrenamiento aeróbico continuo', correcta: true },
        { texto: 'Ejercicios de coordinación y equilibrio', correcta: false }
      ]
    },
    {
      texto: '¿Cuál es el principal beneficio de realizar un calentamiento antes del ejercicio?',
      respuestas: [
        { texto: 'Quemar más calorías durante el entrenamiento', correcta: false },
        { texto: 'Preparar el cuerpo y reducir el riesgo de lesiones', correcta: true },
        { texto: 'Aumentar la masa muscular', correcta: false },
        { texto: 'Mejorar la técnica de ejecución', correcta: false }
      ]
    },
    {
      texto: '¿Qué nutriente es la principal fuente de energía durante ejercicios de alta intensidad?',
      respuestas: [
        { texto: 'Proteínas', correcta: false },
        { texto: 'Grasas', correcta: false },
        { texto: 'Carbohidratos', correcta: true },
        { texto: 'Vitaminas', correcta: false }
      ]
    }
  ];

  // Estado del examen
  public estado: EstadoExamen = {
    respuestasSeleccionadas: [],
    examenCompleto: false,
    mostrandoResultados: false
  };

  // Progreso del examen
  public progreso = {
    respondidas: 0,
    total: 0,
    porcentaje: 0
  };

  // Resultado del examen
  public resultado = {
    porcentaje: 0,
    correctas: 0,
    mostrar: false,
     aprobado: false
  };
 public readonly PORCENTAJE_MINIMO_APROBACION = 75;
  ngOnInit(): void {
    this.inicializarExamen();
  }

  // Inicializar el examen
  public inicializarExamen(): void {
    this.estado = {
      respuestasSeleccionadas: new Array(this.examenDiagnostico.length).fill(null),
      examenCompleto: false,
      mostrandoResultados: false
    };
    
    this.resultado.mostrar = false;
    this.actualizarProgreso();
  }

  // Seleccionar respuesta
  public seleccionarRespuesta(indicePregunta: number, indiceRespuesta: number): void {
    if (this.estado.mostrandoResultados) return;

    // Actualizar respuesta seleccionada
    this.estado.respuestasSeleccionadas[indicePregunta] = indiceRespuesta;

    // Actualizar progreso
    this.actualizarProgreso();
    this.verificarExamenCompleto();
  }

  // Verificar si una respuesta está seleccionada
  public estaSeleccionada(indicePregunta: number, indiceRespuesta: number): boolean {
    return this.estado.respuestasSeleccionadas[indicePregunta] === indiceRespuesta;
  }

  // Verificar si una respuesta es correcta (solo para mostrar resultados)
  public esRespuestaCorrecta(indicePregunta: number, indiceRespuesta: number): boolean {
    if (!this.estado.mostrandoResultados) return false;
    return this.examenDiagnostico[indicePregunta].respuestas[indiceRespuesta].correcta;
  }

  // Verificar si una respuesta es incorrecta (solo para mostrar resultados)
  public esRespuestaIncorrecta(indicePregunta: number, indiceRespuesta: number): boolean {
    if (!this.estado.mostrandoResultados) return false;
    const respuestaSeleccionada = this.estado.respuestasSeleccionadas[indicePregunta];
    return respuestaSeleccionada === indiceRespuesta && 
           !this.examenDiagnostico[indicePregunta].respuestas[indiceRespuesta].correcta;
  }

  // Actualizar progreso
  private actualizarProgreso(): void {
    const respondidas = this.estado.respuestasSeleccionadas.filter(
      (respuesta: number | null) => respuesta !== null
    ).length;
    
    this.progreso = {
      respondidas,
      total: this.examenDiagnostico.length,
      porcentaje: (respondidas / this.examenDiagnostico.length) * 100
    };
  }

  // Verificar si el examen está completo
  private verificarExamenCompleto(): void {
    this.estado.examenCompleto = this.estado.respuestasSeleccionadas.every(
      (respuesta: number | null) => respuesta !== null
    );
  }

  // Obtener texto del botón de resultado
  public getTextoBotonResultado(): string {
    return this.estado.examenCompleto ? 'Ver resultado' : 'Responde todas las preguntas';
  }

  // Ver resultado
  public verResultado(): void {
    if (!this.estado.examenCompleto) return;

    this.estado.mostrandoResultados = true;
    let correctas = 0;

    // Calcular respuestas correctas
    this.examenDiagnostico.forEach((pregunta: Pregunta, indicePregunta: number) => {
      const respuestaSeleccionada = this.estado.respuestasSeleccionadas[indicePregunta];
      const esCorrecta = respuestaSeleccionada !== null && 
                        pregunta.respuestas[respuestaSeleccionada]?.correcta || false;
      
      if (esCorrecta) {
        correctas++;
      }
    });

    // Calcular porcentaje
    const porcentaje = Math.round((correctas / this.examenDiagnostico.length) * 100);

    if( porcentaje >= this.PORCENTAJE_MINIMO_APROBACION){
    // Actualizar resultado
    this.resultado = {
      porcentaje,
      correctas,
      mostrar: true,
       aprobado: true

    };
  }else{
    this.resultado = {
      porcentaje,
      correctas,
      mostrar: true,
       aprobado: false
    };

  }
///Corregir esto.

    // Scroll al resultado después de un pequeño delay para que Angular actualice la vista
    setTimeout(() => {
      const resultadoElement = document.getElementById('resultado-container');
      resultadoElement?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    }, 100);
  }

  // Repetir examen
  public repetirExamen(){
   this.router.navigate(['/pantalla-contenido-estudiante/1']); //cursoIdsas
  }
 public DescargarPdf(){
   this.router.navigate(['/pantalla-ticket-de-salida-alumno']); //cursoIdsas
  }

  // Volver al inicio
  public volverInicio() {
    this.router.navigate(['/pantalla-contenido-estudiante/1']);
  }

  // Método auxiliar para obtener el número de pregunta (1-indexed)
  public getNumeroPregunta(indice: number): number {
    return indice + 1;
  }

  // Método auxiliar para verificar si el examen puede ser enviado
  public puedeVerResultado(): boolean {
    return this.estado.examenCompleto && !this.estado.mostrandoResultados;
  }
  // Método para obtener el mensaje de estado del examen
  public getMensajeEstado(): string {
    if (this.resultado.aprobado == true) {
      return '¡Felicidades! Has aprobado el examen.';
    } else {
      return 'Has reprobado el examen. Debes repetir el curso para volver a intentarlo.';
    }
  }

  // Método para obtener el texto del botón según el resultado
  public getTextoBotonFinal(): string {
    if (this.resultado.aprobado) {
      return 'Pasar a la autoevaluación';
    } else {
      return 'Repetir curso';
    }
  }
}


