import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pantalla-ver-mis-foros-formador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pantalla-ver-mis-foros-formador.component.html',
  styleUrl: './pantalla-ver-mis-foros-formador.component.css'
})
export class PantallaVerMisForosFormadorComponent implements OnInit {

  // Estados para el modal de edición
  mostrarModalEdicion = false;
  foroEnEdicion: any = null;
  foroEditandoIndex: number = -1;
  
  // Estados para confirmación de eliminación
  mostrarModalEliminacion = false;
  foroAEliminar: any = null;
  foroAEliminarIndex: number = -1;

  // Datos de ejemplo de los foros del usuario
  misForos = [
    {
      id: '1',
      titulo: 'Introducción a Angular',
      descripcion: 'Conceptos básicos para comenzar con Angular',
      contenido: 'En este foro discutiremos los conceptos fundamentales de Angular, incluyendo componentes, servicios, directivas y más. Es ideal para principiantes que quieren aprender este framework.',
      autor: 'Usuario Admin',
      fecha: '2025-06-20',
      respuestas: [
        {
          id: 1,
          autor: 'Estudiante 1',
          mensaje: 'Muy interesante el tema, me gustaría saber más sobre componentes',
          fecha: '2025-06-20'
        },
        {
          id: 2,
          autor: 'Estudiante 2',
          mensaje: 'Excelente introducción, espero más contenido',
          fecha: '2025-06-21'
        }
      ]
    },
    {
      id: '2',
      titulo: 'TypeScript Avanzado',
      descripcion: 'Técnicas avanzadas de TypeScript para desarrolladores',
      contenido: 'Exploraremos características avanzadas de TypeScript como generics, decoradores, tipos condicionales y más.',
      autor: 'Usuario Admin',
      fecha: '2025-06-19',
      respuestas: [
        {
          id: 3,
          autor: 'Estudiante 3',
          mensaje: 'Los generics siempre me han costado, gracias por la explicación',
          fecha: '2025-06-19'
        }
      ]
    },
    {
      id: '3',
      titulo: 'Patrones de Diseño en JavaScript',
      descripcion: 'Implementación de patrones de diseño comunes',
      contenido: 'Aprenderemos a implementar patrones como Singleton, Observer, Factory y más en JavaScript moderno.',
      autor: 'Usuario Admin',
      fecha: '2025-06-18',
      respuestas: []
    }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
    // Aquí podrías cargar los foros del usuario desde un servicio
    console.log('Cargando mis foros...');
  }

  goToInicio(){
    this.router.navigate(['/pantalla-inicio-formador'])
  }

 goToForos(){
this.router.navigate(['/pantalla-verForo-formador']);
  }

goToCreate(){
this.router.navigate(['/pantalla-crearCurso-formador']);
  }

  goToStudents(){
this.router.navigate(['/pantalla-verEstudiante']);

  }
goToProfile(): void {
    this.router.navigate(['/pantalla-perfil-instructor']);
  }

  // Método para ver un foro específico
  verForo(foroId: string): void {
    this.router.navigate(['/pantalla-tema-formador', foroId]);
  }

  // Método para abrir el modal de edición
  editarForo(foro: any, index: number): void {
    this.foroEnEdicion = { ...foro }; // Crear una copia para editar
    this.foroEditandoIndex = index;
    this.mostrarModalEdicion = true;
  }

  // Método para guardar los cambios del foro
  guardarCambios(): void {
    if (this.foroEnEdicion && this.foroEditandoIndex >= 0) {
      // Validar que los campos requeridos no estén vacíos
      if (!this.foroEnEdicion.titulo.trim() || !this.foroEnEdicion.descripcion.trim() || !this.foroEnEdicion.contenido.trim()) {
        alert('Por favor, completa todos los campos requeridos.');
        return;
      }

      // Actualizar el foro en la lista
      this.misForos[this.foroEditandoIndex] = { ...this.foroEnEdicion };
      
      // Cerrar el modal
      this.cerrarModalEdicion();
      
      console.log('Foro actualizado:', this.foroEnEdicion);
      // Aquí podrías enviar los datos a un servicio para guardar en el backend
    }
  }

  // Método para cerrar el modal de edición
  cerrarModalEdicion(): void {
    this.mostrarModalEdicion = false;
    this.foroEnEdicion = null;
    this.foroEditandoIndex = -1;
  }

  // Método para abrir el modal de confirmación de eliminación
  confirmarEliminacion(foro: any, index: number): void {
    this.foroAEliminar = foro;
    this.foroAEliminarIndex = index;
    this.mostrarModalEliminacion = true;
  }

  // Método para eliminar el foro
  eliminarForo(): void {
    if (this.foroAEliminarIndex >= 0) {
      this.misForos.splice(this.foroAEliminarIndex, 1);
      this.cerrarModalEliminacion();
      console.log('Foro eliminado');
      // Aquí podrías enviar la solicitud de eliminación al backend
    }
  }

  // Método para cerrar el modal de eliminación
  cerrarModalEliminacion(): void {
    this.mostrarModalEliminacion = false;
    this.foroAEliminar = null;
    this.foroAEliminarIndex = -1;
  }

  // Método para crear un nuevo foro
  crearNuevoForo(): void {
    this.router.navigate(['/pantalla-crearForo-formador']);
  }

  // Método para ir a ver todos los foros
  verTodosForos(): void {
    this.router.navigate(['/pantalla-verForo-formador']);
  }

  
}
