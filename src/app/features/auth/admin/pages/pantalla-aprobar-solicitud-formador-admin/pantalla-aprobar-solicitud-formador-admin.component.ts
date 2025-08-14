import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface InstructorApplication {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
  estado: string;
  areaExperiencia: string;
  descripcionEnsenanza: string;
  motivacion: string;
  fechaSolicitud: Date;
  status: 'pendiente' | 'aprobado' | 'rechazado';
}
@Component({
  selector: 'app-pantalla-aprobar-solicitud-formador-admin',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './pantalla-aprobar-solicitud-formador-admin.component.html',
  styleUrl: './pantalla-aprobar-solicitud-formador-admin.component.css'
})
export class PantallaAprobarSolicitudFormadorAdminComponent implements OnInit{
 goToProfile() {
    this.router.navigate(['/pantalla-inicio-administrador']);

  }
  applications: InstructorApplication[] = [];
  filteredApplications: InstructorApplication[] = [];
  searchTerm: string = '';
  filterStatus: string = 'todos';

 constructor(private router:Router){}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    // Simulando datos - aquí conectarías con tu servicio real
    this.applications = [
      {
        id: 1,
        nombre: 'María González López',
        correo: 'maria.gonzalez@email.com',
        telefono: '+52 461 123 4567',
        estado: 'Guanajuato',
        areaExperiencia: 'Desarrollo Web Frontend',
        descripcionEnsenanza: 'Me especializo en enseñar HTML, CSS, JavaScript y frameworks modernos como Angular y React. Mi metodología se basa en proyectos prácticos.',
        motivacion: 'Quiero compartir mi experiencia de 5 años en desarrollo frontend y ayudar a formar nuevos desarrolladores con habilidades actualizadas.',
        fechaSolicitud: new Date('2024-01-15'),
        status: 'pendiente'
      },
      {
        id: 2,
        nombre: 'Carlos Martínez Ruiz',
        correo: 'carlos.martinez@email.com',
        telefono: '+52 461 987 6543',
        estado: 'Jalisco',
        areaExperiencia: 'Marketing Digital',
        descripcionEnsenanza: 'Enseño estrategias de marketing digital, SEO, SEM y redes sociales con casos de estudio reales y herramientas actuales.',
        motivacion: 'Después de 8 años en el área, quiero formar profesionales capaces de crear estrategias digitales efectivas.',
        fechaSolicitud: new Date('2024-01-18'),
        status: 'pendiente'
      },
      {
        id: 3,
        nombre: 'Ana Patricia Hernández',
        correo: 'ana.hernandez@email.com',
        telefono: '+52 461 555 0123',
        estado: 'Ciudad de México',
        areaExperiencia: 'Diseño Gráfico y UX/UI',
        descripcionEnsenanza: 'Mi enfoque combina teoría del diseño con práctica en herramientas como Figma, Adobe Creative Suite y prototipado.',
        motivacion: 'Busco inspirar a nuevos diseñadores y compartir las mejores prácticas que he aprendido en mi carrera profesional.',
        fechaSolicitud: new Date('2024-01-20'),
        status: 'pendiente'
      }
    ];
    
    this.filteredApplications = [...this.applications];
  }

  filterApplications(): void {
    this.filteredApplications = this.applications.filter(app => {
      const matchesSearch = app.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           app.correo.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           app.areaExperiencia.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesStatus = this.filterStatus === 'todos' || app.status === this.filterStatus;
      
      return matchesSearch && matchesStatus;
    });
  }

  onSearchChange(): void {
    this.filterApplications();
  }

  onFilterChange(): void {
    this.filterApplications();
  }

  approveApplication(id: number): void {
    const application = this.applications.find(app => app.id === id);
    if (application) {
      application.status = 'aprobado';
      console.log(`Solicitud ${id} aprobada`);
      // Aquí conectarías con tu servicio para actualizar en el backend
    }
  }

  rejectApplication(id: number): void {
    const application = this.applications.find(app => app.id === id);
    if (application) {
      application.status = 'rechazado';
      console.log(`Solicitud ${id} rechazada`);
      // Aquí conectarías con tu servicio para actualizar en el backend
    }
  }

  viewDetails(application: InstructorApplication): void {
    console.log('Ver detalles de:', application);
    // Aquí podrías abrir un modal con más detalles
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
