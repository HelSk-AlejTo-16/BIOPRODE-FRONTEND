import { Router } from '@angular/router';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Interfaces
export interface ForumData {
  title: string;
  description: string;
  createdAt: Date;
  authorId: string;
}

export interface EditorConfig {
  fontFamily: string;
  fontSize: string;
}
@Component({
  selector: 'app-pantalla-crear-foro-formador',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './pantalla-crear-foro-formador.component.html',
  styleUrl: './pantalla-crear-foro-formador.component.css'
})
export class PantallaCrearForoFormadorComponent implements OnInit {
   goToForos(){

this.router.navigate(['/pantalla-verForo-formador']);

  }
  goToCreate(){
this.router.navigate(['/pantalla-crearCurso-formador']);

  }
  goToStudents(){
this.router.navigate(['/pantalla-verEstudiante']);
  }

 @ViewChild('editor', { static: false }) editorRef!: ElementRef<HTMLDivElement>;

  // Formulario reactivo
  forumForm: FormGroup;
  
  // Estado del editor
  editorConfig: EditorConfig = {
    fontFamily: "'Inter', sans-serif",
    fontSize: '16px'
  };

  // Opciones del editor
  fontFamilies = [
    { value: "'Inter', sans-serif", label: 'Inter' },
    { value: "'Times New Roman', serif", label: 'Times New Roman' },
    { value: "'Arial', sans-serif", label: 'Arial' },
    { value: "'Georgia', serif", label: 'Georgia' },
    { value: "'Courier New', monospace", label: 'Courier New' },
    { value: "'Helvetica', sans-serif", label: 'Helvetica' }
  ];

  fontSizes = [
    { value: '14px', label: '14px' },
    { value: '16px', label: '16px' },
    { value: '18px', label: '18px' },
    { value: '20px', label: '20px' },
    { value: '22px', label: '22px' },
    { value: '24px', label: '24px' }
  ];

  // Estado de la UI
  isLoading = false;
  showPreview = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.forumForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {
    // Inicialización del componente
    this.setupEditorListeners();
  }

  // Métodos de navegación
  goToProfile(): void {
    this.router.navigate(['/pantalla-perfil-estudiante']);
  }

  goToInicio(): void {
    this.router.navigate(['/pantalla-inicio-formador']);
  }

  // Métodos del editor
 formatText(command: string): void {
  if (!this.editorRef?.nativeElement) return;
  
  // document.execCommand está deprecated, pero aún funciona
  // Para producción, considera usar una librería moderna
  try {
    document.execCommand(command, false, undefined);
  } catch (error) {
    console.warn(`No se pudo ejecutar el comando: ${command}`, error);
  }
  
  this.editorRef.nativeElement.focus();
  this.updateFormDescription();
}

changeFontFamily(font: string): void {
  if (!this.editorRef?.nativeElement) return;
  
  this.editorConfig.fontFamily = font;
  document.execCommand('fontName', false, font);
  this.editorRef.nativeElement.focus();
  this.updateFormDescription();
}

changeFontSize(size: string): void {
  if (!this.editorRef?.nativeElement) return;
  
  this.editorConfig.fontSize = size;
  const selection = window.getSelection();
  
  if (selection && selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    const span = document.createElement('span');
    span.style.fontSize = size;
    
    try {
      range.surroundContents(span);
    } catch (e) {
      span.appendChild(range.extractContents());
      range.insertNode(span);
    }
    
    selection.removeAllRanges();
  }
  
  this.editorRef.nativeElement.focus();
  this.updateFormDescription();
}
  insertImage(): void {
    if (!this.editorRef?.nativeElement) return;
    
    const url = prompt('Ingresa la URL de la imagen:');
    if (url && this.isValidUrl(url)) {
      document.execCommand('insertImage', false, url);
      this.editorRef.nativeElement.focus();
      this.updateFormDescription();
    } else if (url) {
      alert('Por favor, ingresa una URL válida');
    }
  }

  // Métodos de validación
  private isValidUrl(string: string): boolean {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  }

  // Actualizar el valor del formulario desde el editor
  private updateFormDescription(): void {
    if (this.editorRef?.nativeElement) {
      const content = this.editorRef.nativeElement.innerHTML;
      this.forumForm.patchValue({ description: content });
    }
  }

  // Configurar listeners del editor
  private setupEditorListeners(): void {
    setTimeout(() => {
      if (this.editorRef?.nativeElement) {
        // Listener para cambios en el contenido
        this.editorRef.nativeElement.addEventListener('input', () => {
          this.updateFormDescription();
        });

        // Listener para paste
        this.editorRef.nativeElement.addEventListener('paste', (e: ClipboardEvent) => {
          e.preventDefault();
          const text = e.clipboardData?.getData('text/plain') || '';
          document.execCommand('insertText', false, text);
          this.updateFormDescription();
        });

        // Listener para keydown
        this.editorRef.nativeElement.addEventListener('keydown', (e: KeyboardEvent) => {
          // Atajos de teclado
          if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
              case 'b':
                e.preventDefault();
                this.formatText('bold');
                break;
              case 'i':
                e.preventDefault();
                this.formatText('italic');
                break;
              case 'u':
                e.preventDefault();
                this.formatText('underline');
                break;
            }
          }
        });
      }
    }, 100);
  }

  // Métodos de formulario
  onSubmit(): void {
    if (this.forumForm.valid) {
      this.saveForum();
    } else {
      this.markFormGroupTouched(this.forumForm);
      this.showValidationErrors();
    }
  }

  private saveForum(): void {
    this.isLoading = true;
    
    const forumData: ForumData = {
      title: this.forumForm.value.title,
      description: this.forumForm.value.description,
      createdAt: new Date(),
      authorId: 'current-user-id' // Obtener del servicio de autenticación
    };

    // Simular llamada al servicio
    setTimeout(() => {
      console.log('Guardando foro:', forumData);
      this.isLoading = false;
      
      // Mostrar mensaje de éxito
      alert('¡Foro creado exitosamente!');
      
      // Navegar a la lista de foros o al foro creado
      this.router.navigate(['/foros']);
    }, 1500);
  }

  cancelForm(): void {
    const hasContent = this.forumForm.get('title')?.value || 
                      this.forumForm.get('description')?.value;
    
    if (hasContent) {
      const confirmCancel = confirm('¿Estás seguro de que quieres cancelar? Se perderán todos los cambios.');
      if (confirmCancel) {
        this.resetForm();
        this.router.navigate(['/foros']);
      }
    } else {
      this.router.navigate(['/foros']);
    }
  }

  private resetForm(): void {
    this.forumForm.reset();
    if (this.editorRef?.nativeElement) {
      this.editorRef.nativeElement.innerHTML = '';
    }
  }

  // Métodos de validación del formulario
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  private showValidationErrors(): void {
    let errorMessage = 'Por favor, corrige los siguientes errores:\n';
    
    if (this.forumForm.get('title')?.hasError('required')) {
      errorMessage += '• El título es obligatorio\n';
    } else if (this.forumForm.get('title')?.hasError('minlength')) {
      errorMessage += '• El título debe tener al menos 5 caracteres\n';
    } else if (this.forumForm.get('title')?.hasError('maxlength')) {
      errorMessage += '• El título no puede exceder 100 caracteres\n';
    }

    if (this.forumForm.get('description')?.hasError('required')) {
      errorMessage += '• La descripción es obligatoria\n';
    } else if (this.forumForm.get('description')?.hasError('minlength')) {
      errorMessage += '• La descripción debe tener al menos 10 caracteres\n';
    }

    alert(errorMessage);
  }

  // Getters para validación en template
  get titleControl() {
    return this.forumForm.get('title');
  }

  get descriptionControl() {
    return this.forumForm.get('description');
  }

  get isFormValid(): boolean {
    return this.forumForm.valid;
  }

  // Método para preview
  togglePreview(): void {
    this.showPreview = !this.showPreview;
  }

  // Método para limpiar HTML
  getCleanDescription(): string {
    const div = document.createElement('div');
    div.innerHTML = this.forumForm.get('description')?.value || '';
    return div.textContent || div.innerText || '';
  }
  // Agregar estos métodos helper para obtener valores de los eventos
getFontFamilyFromEvent(event: Event): string {
  const target = event.target as HTMLSelectElement;
  return target?.value || this.editorConfig.fontFamily;
}

getFontSizeFromEvent(event: Event): string {
  const target = event.target as HTMLSelectElement;
  return target?.value || this.editorConfig.fontSize;
}

}