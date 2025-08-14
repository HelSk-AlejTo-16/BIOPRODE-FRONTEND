import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import jsPDF from 'jspdf';
// Interfaces para tipado fuerte
interface EvaluationData {
  calidadCurso: 'si' | 'no' | '';
  aprendizaje: string;
  calificacion: number;
  opinion: string;
}

interface UserData {
  id: string;
  nombre: string;
  apellidos: string;
  email: string;
}

interface CourseData {
  id: string;
  nombre: string;
  instructor: string;
  fechaInicio: string;
  fechaFin: string;
  duracionHoras: number;
}


@Component({
  selector: 'app-pantalla-ticket-de-salida-formador',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './pantalla-ticket-de-salida-formador.component.html',
  styleUrl: './pantalla-ticket-de-salida-formador.component.css'
})
export class PantallaTicketDeSalidaFormadorComponent {
   constructor(private router: Router) {}

  // Datos que vendrán de la base de datos
  userData: UserData | null = null;
  courseData: CourseData | null = null;
  
  evaluationData: EvaluationData = {
    calidadCurso: '',
    aprendizaje: '',
    calificacion: 0,
    opinion: ''
  };
  
  isSubmitting: boolean = false;
  showSuccessMessage: boolean = false;
  isEvaluationSubmitted: boolean = false;
  
  // Array para generar las estrellas
  stars: number[] = [1, 2, 3, 4, 5];
  hoveredStar: number = 0;
  
  // Textos descriptivos para cada calificación
  private ratingTexts: { [key: number]: string } = {
    1: 'Muy malo',
    2: 'Malo',
    3: 'Regular',
    4: 'Bueno',
    5: 'Excelente'
  };

  ngOnInit(): void {
    this.loadUserData();
    this.loadCourseData();
  }

  // Métodos para cargar datos de la base de datos
  private loadUserData(): void {
    // TODO: Reemplazar con llamada real a tu servicio de usuario
    // this.userService.getCurrentUser().subscribe(user => {
    //   this.userData = user;
    // });
    
    // Datos de ejemplo mientras no tengas BD
    this.userData = {
      id: 'user123',
      nombre: 'Juan Carlos',
      apellidos: 'García López',
      email: 'juan.garcia@email.com'
    };
  }

  private loadCourseData(): void {
    // TODO: Reemplazar con llamada real a tu servicio de cursos
    // const courseId = this.route.snapshot.params['courseId'];
    // this.courseService.getCourse(courseId).subscribe(course => {
    //   this.courseData = course;
    // });
    
    // Datos de ejemplo mientras no tengas BD
    this.courseData = {
      id: 'course456',
      nombre: 'Liderazgo Deportivo Avanzado',
      instructor: 'Ing. María Fernández',
      fechaInicio: '2025-01-15',
      fechaFin: '2025-02-15',
      duracionHoras: 40
    };
  }

  goToPerfil() {
    this.router.navigate(['/pantalla-perfil-estudiante']);
  }

  onSubmit(): void {
    if (this.isValidForm()) {
      this.isSubmitting = true;
      
      this.submitEvaluation().then(() => {
        this.isSubmitting = false;
        this.showSuccessMessage = true;
        this.isEvaluationSubmitted = true;
        
        setTimeout(() => {
          // this.router.navigate(['/courses']);
        }, 3000);
        
      }).catch((error) => {
        this.isSubmitting = false;
        console.error('Error al enviar la evaluación:', error);
      });
    }
  }

  // Método para generar PDF con datos reales o genérico
  downloadCertificate(): void {
    try {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    
    // Fondo decorativo
    doc.setFillColor(245, 250, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    
    // Borde decorativo
    doc.setDrawColor(41, 128, 185);
    doc.setLineWidth(3);
    doc.rect(15, 15, pageWidth - 30, pageHeight - 30);
    
    // Borde interno
    doc.setLineWidth(1);
    doc.rect(20, 20, pageWidth - 40, pageHeight - 40);
    
    // Título principal
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(32);
    doc.setTextColor(41, 128, 185);
    const title = 'CERTIFICADO DE PARTICIPACIÓN';
    const titleWidth = doc.getTextWidth(title);
    doc.text(title, (pageWidth - titleWidth) / 2, 50);
    
    // Línea decorativa bajo el título
    doc.setDrawColor(41, 128, 185);
    doc.setLineWidth(2);
    doc.line(60, 58, pageWidth - 60, 58);
    
    // Texto principal
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(18);
    doc.setTextColor(52, 73, 94);
    
    const mainText = 'Se certifica que';
    const mainTextWidth = doc.getTextWidth(mainText);
    doc.text(mainText, (pageWidth - mainTextWidth) / 2, 80);
    
    // NOMBRE DEL PARTICIPANTE (dinámico o genérico)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(24);
    doc.setTextColor(41, 128, 185);
    
    const participantName = this.userData 
      ? `${this.userData.nombre} ${this.userData.apellidos}`.toUpperCase()
      : '___________________________________';
    
    const nameWidth = doc.getTextWidth(participantName);
    doc.text(participantName, (pageWidth - nameWidth) / 2, 100);
    
    // Si no hay datos, mostrar etiqueta
    if (!this.userData) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(12);
      doc.setTextColor(127, 140, 141);
      const nameLabel = '(Nombre completo)';
      const nameLabelWidth = doc.getTextWidth(nameLabel);
      doc.text(nameLabel, (pageWidth - nameLabelWidth) / 2, 110);
    }
    
    // Texto de participación (dinámico o genérico)
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(16);
    doc.setTextColor(52, 73, 94);
    
    const participationText = this.courseData 
      ? `ha completado exitosamente el curso "${this.courseData.nombre}"`
      : 'ha participado exitosamente en el programa de capacitación';
    
    // Dividir texto largo en múltiples líneas si es necesario
    const maxWidth = pageWidth - 80;
    const lines = doc.splitTextToSize(participationText, maxWidth);
    
    let yPosition = this.userData ? 120 : 130;
    lines.forEach((line: string, index: number) => {
      const lineWidth = doc.getTextWidth(line);
      doc.text(line, (pageWidth - lineWidth) / 2, yPosition + (index * 10));
    });
    
    // Información adicional del curso (si existe)
    if (this.courseData) {
      yPosition += (lines.length * 10) + 15;
      
      doc.setFontSize(14);
      doc.setTextColor(127, 140, 141);
      
      const durationText = `Duración: ${this.courseData.duracionHoras} horas académicas`;
      const durationWidth = doc.getTextWidth(durationText);
      doc.text(durationText, (pageWidth - durationWidth) / 2, yPosition);
      
      const instructorText = `Instructor: ${this.courseData.instructor}`;
      const instructorWidth = doc.getTextWidth(instructorText);
      doc.text(instructorText, (pageWidth - instructorWidth) / 2, yPosition + 10);
      
      // Calificación obtenida
      const ratingText = `Calificación obtenida: ${this.evaluationData.calificacion}/5 estrellas (${this.getRatingText()})`;
      const ratingWidth = doc.getTextWidth(ratingText);
      doc.text(ratingText, (pageWidth - ratingWidth) / 2, yPosition + 20);
      
      yPosition += 35;
    } else {
      const genericText = 'ofrecido por BIOPRODE';
      const genericWidth = doc.getTextWidth(genericText);
      doc.text(genericText, (pageWidth - genericWidth) / 2, yPosition + 15);
      yPosition += 35;
    }
    
    // Fecha
    const currentDate = new Date().toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.setTextColor(52, 73, 94);
    const dateText = `Expedido el ${currentDate}`;
    const dateWidth = doc.getTextWidth(dateText);
    doc.text(dateText, (pageWidth - dateWidth) / 2, yPosition);
    
    // Área de firma
    doc.setDrawColor(127, 140, 141);
    doc.setLineWidth(0.5);
    doc.line(50, yPosition + 20, 120, yPosition + 20);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(127, 140, 141);
    doc.text('Firma del Director', 60, yPosition + 27);
    
    // Logo/Sello área
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(41, 128, 185);
    doc.text('BIOPRODE', pageWidth - 100, yPosition + 10);
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(127, 140, 141);
    doc.text('Formando líderes a través del deporte', pageWidth - 120, yPosition + 20);
    
    // Generar nombre del archivo
    const fileName = this.userData && this.courseData
      ? `certificado_${this.userData.nombre}_${this.userData.apellidos}_${this.courseData.nombre.replace(/\s+/g, '_')}.pdf`
      : `certificado_participacion_${new Date().getTime()}.pdf`;
    
    doc.save(fileName);
    console.log('Certificado generado:', fileName);
    this.goToMenuPrincipal();
  } catch (error) {
    console.error('Error al generar el PDF:', error);
    alert('Error al generar el certificado. Por favor, intenta de nuevo.');
  }
}
private goToMenuPrincipal():void{
    setTimeout(() => {
      this.router.navigate(['/pantalla-inicio-estudiante']); 
     
    }, 1500); 


}

  setRating(rating: number): void {
    this.evaluationData.calificacion = rating;
  }

  onStarHover(rating: number): void {
    this.hoveredStar = rating;
  }

  onStarLeave(): void {
    this.hoveredStar = 0;
  }

  getRatingText(): string {
    return this.ratingTexts[this.evaluationData.calificacion] || '';
  }

  private isValidForm(): boolean {
    return !!(
      this.evaluationData.calidadCurso &&
      this.evaluationData.aprendizaje.trim() &&
      this.evaluationData.calificacion > 0
    );
  }

  private async submitEvaluation(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const submissionData = {
          ...this.evaluationData,
          userId: this.userData?.id || 'anonymous',
          courseId: this.courseData?.id || 'generic',
          courseName: this.courseData?.nombre || 'Programa genérico',
          timestamp: new Date().toISOString()
        };
        
        console.log('Datos de evaluación enviados:', submissionData);
        
        // TODO: Aquí harías la llamada real a tu API
        // this.evaluationService.submitEvaluation(submissionData).subscribe(...)
        
        resolve();
      }, 2000);
    });
  }

  getEvaluationSummary(): any {
    return {
      hasPositiveQuality: this.evaluationData.calidadCurso === 'si',
      learningLength: this.evaluationData.aprendizaje.length,
      rating: this.evaluationData.calificacion,
      ratingText: this.getRatingText(),
      hasOpinion: this.evaluationData.opinion.trim().length > 0,
      completionPercentage: this.getCompletionPercentage()
    };
  }

  private getCompletionPercentage(): number {
    let completed = 0;
    let total = 4;
    
    if (this.evaluationData.calidadCurso) completed++;
    if (this.evaluationData.aprendizaje.trim()) completed++;
    if (this.evaluationData.calificacion > 0) completed++;
    if (this.evaluationData.opinion.trim()) completed++;
    
    return Math.round((completed / total) * 100);
  }
}