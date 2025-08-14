import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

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

interface Seccion {
  titulo: string;
  contenido: string;
  imagen?: string;
  video?: string;
}

interface Insignia {
  descripcion: string;
  imagen?: string;
}

interface Categoria {
  id: number;
  nombre: string;
  selected: boolean;
}

interface Curso {
  id?: number;
  titulo: string;
  descripcion: string;
  descripcionDetallada: string;
  imagen?: string;
  requisitos: Requisito[];
  insignia: Insignia;
  examenDiagnostico: Pregunta[];
  contenido: Seccion[];
  estado: string;
  fechaCreacion: Date;
  fechaModificacion?: Date;
}
@Component({
  selector: 'app-pantalla-editar-curso-formador',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './pantalla-editar-curso-formador.component.html',
  styleUrl: './pantalla-editar-curso-formador.component.css'
})
export class PantallaEditarCursoFormadorComponent implements OnInit {
curso: Curso = this.initializeCurso();
  originalCurso: Curso = this.initializeCurso();
  cursoId: number = 0;
  
  categorias: Categoria[] = [
    { id: 1, nombre: 'Programación', selected: false },
    { id: 2, nombre: 'Diseño', selected: false },
    { id: 3, nombre: 'Marketing', selected: false },
    { id: 4, nombre: 'Deportes', selected: false },
    { id: 5, nombre: 'Idiomas', selected: false }
  ];

  // Control de cambios
  private changesTracker = new Map<string, any>();
  isLoading = false;
  hasUnsavedChanges = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.cursoId = +params['id'];
      this.loadCurso();
    });
  }

  private initializeCurso(): Curso {
    return {
      titulo: '',
      descripcion: '',
      descripcionDetallada: '',
      requisitos: [{ texto: '' }],
      insignia: { descripcion: '' },
      examenDiagnostico: [this.createEmptyPregunta()],
      contenido: [this.createEmptySeccion()],
      estado: 'borrador',
      fechaCreacion: new Date()
    };
  }

  private createEmptyPregunta(): Pregunta {
    return {
      texto: '',
      respuestas: [
        { texto: '', correcta: false },
        { texto: '', correcta: false }
      ]
    };
  }

  private createEmptySeccion(): Seccion {
    return {
      titulo: '',
      contenido: ''
    };
  }

  // CARGA Y GUARDADO
  private loadCurso(): void {
    this.isLoading = true;
    // Simular carga desde API
    setTimeout(() => {
      // Aquí harías la llamada real a tu servicio
      this.curso = this.getMockCurso();
      this.originalCurso = this.deepClone(this.curso);
      this.setupCategorias();
      this.isLoading = false;
    }, 1000);
  }

  private getMockCurso(): Curso {
    return {
      id: this.cursoId,
      titulo: 'Curso de Angular Avanzado',
      descripcion: 'Aprende Angular desde cero hasta nivel avanzado',
      descripcionDetallada: 'Este curso te enseñará todo lo necesario para convertirte en un desarrollador Angular experto...',
      imagen: 'https://example.com/curso-angular.jpg',
      requisitos: [
        { texto: 'Conocimientos básicos de JavaScript' },
        { texto: 'HTML y CSS intermedio' }
      ],
      insignia: {
        descripcion: 'Insignia de Angular Expert',
        imagen: 'https://example.com/insignia-angular.png'
      },
      examenDiagnostico: [
        {
          texto: '¿Qué es Angular?',
          respuestas: [
            { texto: 'Un framework de JavaScript', correcta: true },
            { texto: 'Un lenguaje de programación', correcta: false },
            { texto: 'Una base de datos', correcta: false }
          ]
        }
      ],
      contenido: [
        {
          titulo: 'Introducción a Angular',
          contenido: 'En esta sección aprenderás los conceptos básicos...',
          imagen: 'https://example.com/seccion1.jpg',
          video: 'https://youtube.com/watch?v=ejemplo'
        }
      ],
      estado: 'activo',
      fechaCreacion: new Date('2024-01-15'),
      fechaModificacion: new Date('2024-02-01')
    };
  }

  private setupCategorias(): void {
    // Configurar categorías según el curso cargado
    this.categorias.forEach(cat => {
      cat.selected = cat.id === 1 || cat.id === 4; // Ejemplo
    });
  }

  // DETECCIÓN DE CAMBIOS
  hasChanges(field?: string, index?: number, subField?: string, subIndex?: number): boolean {
    if (!field) {
      return this.hasUnsavedChanges;
    }

    const key = this.buildChangeKey(field, index, subField, subIndex);
    return this.changesTracker.has(key);
  }

  private buildChangeKey(field: string, index?: number, subField?: string, subIndex?: number): string {
    let key = field;
    if (index !== undefined) key += `[${index}]`;
    if (subField) key += `.${subField}`;
    if (subIndex !== undefined) key += `[${subIndex}]`;
    return key;
  }

  private trackChange(field: string, index?: number, subField?: string, subIndex?: number): void {
    const key = this.buildChangeKey(field, index, subField, subIndex);
    this.changesTracker.set(key, true);
    this.hasUnsavedChanges = true;
  }

  getTotalChanges(): number {
    return this.changesTracker.size;
  }

  // REVERSIÓN DE CAMBIOS
  revertField(field: string, index?: number, subField?: string, subIndex?: number): void {
    const key = this.buildChangeKey(field, index, subField, subIndex);
    
    if (field === 'titulo') {
      this.curso.titulo = this.originalCurso.titulo;
    } else if (field === 'descripcion') {
      this.curso.descripcion = this.originalCurso.descripcion;
    } else if (field === 'descripcionDetallada') {
      this.curso.descripcionDetallada = this.originalCurso.descripcionDetallada;
    } else if (field === 'imagen') {
      this.curso.imagen = this.originalCurso.imagen;
    } else if (field === 'requisitos' && index !== undefined) {
      this.curso.requisitos[index] = this.deepClone(this.originalCurso.requisitos[index]);
    } else if (field === 'insignia.descripcion') {
      this.curso.insignia.descripcion = this.originalCurso.insignia.descripcion;
    } else if (field === 'insignia.imagen') {
      this.curso.insignia.imagen = this.originalCurso.insignia.imagen;
    } else if (field === 'contenido' && index !== undefined) {
      if (subField === 'titulo') {
        this.curso.contenido[index].titulo = this.originalCurso.contenido[index].titulo;
      } else if (subField === 'contenido') {
        this.curso.contenido[index].contenido = this.originalCurso.contenido[index].contenido;
      } else if (subField === 'imagen') {
        this.curso.contenido[index].imagen = this.originalCurso.contenido[index].imagen;
      } else if (subField === 'video') {
        this.curso.contenido[index].video = this.originalCurso.contenido[index].video;
      }
    }

    this.changesTracker.delete(key);
    this.updateUnsavedChangesStatus();
  }

  revertSection(section: string): void {
    if (section === 'examenDiagnostico') {
      this.curso.examenDiagnostico = this.deepClone(this.originalCurso.examenDiagnostico);
    } else if (section === 'contenido') {
      this.curso.contenido = this.deepClone(this.originalCurso.contenido);
    }

    // Limpiar cambios relacionados con la sección
    const keysToDelete = Array.from(this.changesTracker.keys())
      .filter(key => key.startsWith(section));
    keysToDelete.forEach(key => this.changesTracker.delete(key));
    
    this.updateUnsavedChangesStatus();
  }

  revertPregunta(index: number): void {
    this.curso.examenDiagnostico[index] = this.deepClone(this.originalCurso.examenDiagnostico[index]);
    
    const keysToDelete = Array.from(this.changesTracker.keys())
      .filter(key => key.startsWith(`examenDiagnostico[${index}]`));
    keysToDelete.forEach(key => this.changesTracker.delete(key));
    
    this.updateUnsavedChangesStatus();
  }

  revertSeccion(index: number): void {
    this.curso.contenido[index] = this.deepClone(this.originalCurso.contenido[index]);
    
    const keysToDelete = Array.from(this.changesTracker.keys())
      .filter(key => key.startsWith(`contenido[${index}]`));
    keysToDelete.forEach(key => this.changesTracker.delete(key));
    
    this.updateUnsavedChangesStatus();
  }

  revertAllChanges(): void {
    this.curso = this.deepClone(this.originalCurso);
    this.setupCategorias();
    this.changesTracker.clear();
    this.hasUnsavedChanges = false;
  }

  private updateUnsavedChangesStatus(): void {
    this.hasUnsavedChanges = this.changesTracker.size > 0;
  }

  // GESTIÓN DE CATEGORÍAS
  toggleCategoria(categoria: Categoria): void {
    categoria.selected = !categoria.selected;
    this.trackChange('categorias');
  }

  // GESTIÓN DE REQUISITOS
  addRequisito(): void {
    this.curso.requisitos.push({ texto: '' });
    this.trackChange('requisitos');
  }

  removeRequisito(index: number): void {
    this.curso.requisitos.splice(index, 1);
    this.trackChange('requisitos');
  }

  // GESTIÓN DE PREGUNTAS
  addPregunta(): void {
    this.curso.examenDiagnostico.push(this.createEmptyPregunta());
    this.trackChange('examenDiagnostico');
  }

  removePregunta(index: number): void {
    this.curso.examenDiagnostico.splice(index, 1);
    this.trackChange('examenDiagnostico');
  }

  addRespuesta(preguntaIndex: number): void {
    this.curso.examenDiagnostico[preguntaIndex].respuestas.push({ texto: '', correcta: false });
    this.trackChange('examenDiagnostico', preguntaIndex);
  }

  removeRespuesta(preguntaIndex: number, respuestaIndex: number): void {
    this.curso.examenDiagnostico[preguntaIndex].respuestas.splice(respuestaIndex, 1);
    this.trackChange('examenDiagnostico', preguntaIndex);
  }

  onRespuestaCorrectaChange(preguntaIndex: number, respuestaIndex: number): void {
    // Asegurar que solo una respuesta sea correcta
    this.curso.examenDiagnostico[preguntaIndex].respuestas.forEach((respuesta, index) => {
      if (index !== respuestaIndex) {
        respuesta.correcta = false;
      }
    });
    this.trackChange('examenDiagnostico', preguntaIndex);
  }

  // GESTIÓN DE SECCIONES
  addSeccion(): void {
    this.curso.contenido.push(this.createEmptySeccion());
    this.trackChange('contenido');
  }

  removeSeccion(index: number): void {
    this.curso.contenido.splice(index, 1);
    this.trackChange('contenido');
  }

  // GESTIÓN DE IMÁGENES
  onImageSelect(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.curso.imagen = e.target?.result as string;
        this.trackChange('imagen');
      };
      reader.readAsDataURL(file);
    }
  }

  onInsigniaSelect(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.curso.insignia.imagen = e.target?.result as string;
        this.trackChange('insignia.imagen');
      };
      reader.readAsDataURL(file);
    }
  }

  onSeccionImageSelect(event: any, index: number): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.curso.contenido[index].imagen = e.target?.result as string;
        this.trackChange('contenido', index, 'imagen');
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage(): void {
    this.curso.imagen = undefined;
    this.trackChange('imagen');
  }

  removeInsigniaImage(): void {
    this.curso.insignia.imagen = undefined;
    this.trackChange('insignia.imagen');
  }

  removeSeccionImage(index: number): void {
    this.curso.contenido[index].imagen = undefined;
    this.trackChange('contenido', index, 'imagen');
  }

  // GESTIÓN DE VIDEO
  getVideoEmbedUrl(url: string): SafeResourceUrl {
    if (!url) return '';
    
    // Convertir URL de YouTube a embed
    const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    if (youtubeMatch) {
      const embedUrl = `https://www.youtube.com/embed/${youtubeMatch[1]}`;
      return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
    }
    
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  // ACCIONES PRINCIPALES
  cancelarEdicion(): void {
    if (this.hasUnsavedChanges) {
      const confirmCancel = confirm('¿Estás seguro de que quieres cancelar? Perderás todos los cambios no guardados.');
      if (!confirmCancel) return;
    }
    this.router.navigate(['/instructor/cursos']);
  }

  vistaPrevia(): void {
    // Abrir vista previa en nueva ventana o modal
    console.log('Vista previa del curso:', this.curso);
    // Aquí implementarías la lógica para mostrar la vista previa
  }

  guardarBorrador(): void {
    if (!this.hasUnsavedChanges) return;
    
    this.isLoading = true;
    const cursoToSave = { ...this.curso, estado: 'borrador' };
    
    // Simular guardado
    setTimeout(() => {
      console.log('Guardando borrador:', cursoToSave);
      this.originalCurso = this.deepClone(this.curso);
      this.changesTracker.clear();
      this.hasUnsavedChanges = false;
      this.isLoading = false;
      
      // Mostrar mensaje de éxito
      alert('Borrador guardado exitosamente');
    }, 1000);
  }

  actualizarCurso(): void {
    if (!this.hasUnsavedChanges) return;
    
    if (!this.validateCurso()) {
      alert('Por favor, completa todos los campos obligatorios');
      return;
    }
    
    this.isLoading = true;
    const cursoToSave = { 
      ...this.curso, 
      estado: 'activo',
      fechaModificacion: new Date()
    };
    
    // Simular actualización
    setTimeout(() => {
      console.log('Actualizando curso:', cursoToSave);
      this.originalCurso = this.deepClone(this.curso);
      this.changesTracker.clear();
      this.hasUnsavedChanges = false;
      this.isLoading = false;
      
      // Mostrar mensaje de éxito y redirigir
      alert('Curso actualizado exitosamente');
      this.router.navigate(['/instructor/cursos']);
    }, 1000);
  }

  private validateCurso(): boolean {
    return !!(
      this.curso.titulo &&
      this.curso.descripcion &&
      this.curso.descripcionDetallada &&
      this.curso.examenDiagnostico.length > 0 &&
      this.curso.contenido.length > 0
    );
  }

  // NAVEGACIÓN
  goToProfile(): void {
    this.router.navigate(['/instructor/perfil']);
  }

  goToInicio(): void {
    this.router.navigate(['/instructor/inicio']);
  }

  // UTILIDADES
  private deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
  }

  // LISTENERS DE CAMBIOS (para campos de input)
  onTituloChange(): void {
    this.trackChange('titulo');
  }

  onDescripcionChange(): void {
    this.trackChange('descripcion');
  }

  onDescripcionDetalladaChange(): void {
    this.trackChange('descripcionDetallada');
  }

  onRequisitoChange(index: number): void {
    this.trackChange('requisitos', index);
  }

  onInsigniaDescripcionChange(): void {
    this.trackChange('insignia.descripcion');
  }

  onPreguntaChange(index: number): void {
    this.trackChange('examenDiagnostico', index, 'texto');
  }

  onRespuestaChange(preguntaIndex: number, respuestaIndex: number): void {
    this.trackChange('examenDiagnostico', preguntaIndex, 'respuestas', respuestaIndex);
  }

  onSeccionTituloChange(index: number): void {
    this.trackChange('contenido', index, 'titulo');
  }

  onSeccionContenidoChange(index: number): void {
    this.trackChange('contenido', index, 'contenido');
  }

  onSeccionVideoChange(index: number): void {
    this.trackChange('contenido', index, 'video');
  }
}
