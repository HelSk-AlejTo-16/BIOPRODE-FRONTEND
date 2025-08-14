import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
interface Usuario {
  id: number;
  nombre: string;
  apellidos: string;
  sexo: string;
  rol: string;
  edad: number;
  imagen?: string;
}
@Component({
  selector: 'app-pantalla-ver-mis-alumnos-formador',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './pantalla-ver-mis-alumnos-formador.component.html',
  styleUrl: './pantalla-ver-mis-alumnos-formador.component.css'
})
export class PantallaVerMisAlumnosFormadorComponent {
  
  cursoId: number = 0;
  nombreCurso: string = '';
  usuarios: Usuario[] = [];
  usuariosFiltrados: Usuario[] = [];
  searchTerm: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Obtener el ID del curso de la URL
    this.route.params.subscribe(params => {
      this.cursoId = +params['id'];
      this.cargarDatosCurso();
      this.cargarUsuarios();
    });
  }

  cargarDatosCurso(): void {
    // Aquí deberías hacer una llamada a tu servicio para obtener los datos del curso
    // Por ahora uso datos de ejemplo
    this.nombreCurso = 'Nombre del Curso Ejemplo';
  }

  cargarUsuarios(): void {
    // Aquí deberías hacer una llamada a tu servicio para obtener los usuarios del curso
    // Por ahora uso datos de ejemplo
    this.usuarios = [
      {
        id: 1,
        nombre: 'Juan Carlos',
        apellidos: 'García López',
        sexo: 'Masculino',
        rol: 'Estudiante',
        edad: 22,
        imagen: 'https://via.placeholder.com/150'
      },
      {
        id: 2,
        nombre: 'María José',
        apellidos: 'Rodríguez Martínez',
        sexo: 'Femenino',
        rol: 'Estudiante',
        edad: 20,
        imagen: ''
      },
      {
        id: 3,
        nombre: 'Pedro Antonio',
        apellidos: 'Sánchez Fernández',
        sexo: 'Masculino',
        rol: 'Estudiante',
        edad: 24,
        imagen: 'https://via.placeholder.com/150'
      },
      {
        id: 4,
        nombre: 'Ana Sofía',
        apellidos: 'Torres González',
        sexo: 'Femenino',
        rol: 'Estudiante',
        edad: 21,
        imagen: ''
      }
    ];

    this.usuariosFiltrados = [...this.usuarios];
  }

  onSearch(): void {
    if (this.searchTerm.trim() === '') {
      this.usuariosFiltrados = [...this.usuarios];
    } else {
      const term = this.searchTerm.toLowerCase().trim();
      this.usuariosFiltrados = this.usuarios.filter(usuario => 
        usuario.nombre.toLowerCase().includes(term) ||
        usuario.apellidos.toLowerCase().includes(term) ||
        usuario.rol.toLowerCase().includes(term) ||
        usuario.sexo.toLowerCase().includes(term)
      );
    }
  }

  verRespuestasAutoevaluacion(usuarioId: number): void {
    // Navegar a la página de respuestas de autoevaluación
    this.router.navigate(['/respuestas-autoevaluacion', this.cursoId, usuarioId]);
  }

  goBack(): void {
    // Regresar a la página anterior (probablemente la lista de cursos)
    this.router.navigate(['/mis-cursos']);
  }

  goToProfile(): void {
    // Navegar al perfil del usuario
    this.router.navigate(['/profile']);
  }
}
