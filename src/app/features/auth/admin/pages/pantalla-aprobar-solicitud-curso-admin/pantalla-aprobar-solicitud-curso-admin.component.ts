import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface InstructorApplication{
  id: number;
  titulo: string;
  nombre: string;
  descripcion: string;
  fechaSolicitud: Date;
  status: 'pendiente' | 'aprobado' | 'rechazado';
}
@Component({
  selector: 'app-pantalla-aprobar-solicitud-curso-admin',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './pantalla-aprobar-solicitud-curso-admin.component.html',
  styleUrl: './pantalla-aprobar-solicitud-curso-admin.component.css'
})
export class PantallaAprobarSolicitudCursoAdminComponent implements OnInit {
   goToProfile() {
      this.router.navigate(['/pantalla-inicio-administrador']);
  
    }
    applications: InstructorApplication[] = [];
    filteredApplications: InstructorApplication[] = [];
    searchTerm: string = '';
    filterStatus: string = 'todos';
  
   constructor(private router:Router){}
  

  ngOnInit(): void {
    this.loadCourse();
  }

  loadCourse(): void {
    // Simulando datos - aquí conectarías con tu servicio real
    this.applications = [
      {
        id: 1,
        titulo: 'María González López',
        nombre: 'maria.gonzalez@email.com',
        descripcion: '+52 461 123 4567',
        fechaSolicitud: new Date('2024-01-15'),
        status: 'pendiente'
      },
      {
         id: 2,
        titulo: 'María González López',
        nombre: 'maria.gonzalez@email.com',
        descripcion: '+52 461 123 4567',
        fechaSolicitud: new Date('2024-01-15'),
        status: 'pendiente'
      },
      {
        id: 3,
        titulo: 'María González López',
        nombre: 'maria.gonzalez@email.com',
        descripcion: '+52 461 123 4567',
        fechaSolicitud: new Date('2024-01-15'),
        status: 'pendiente'
      }
    ];
    
    this.filteredApplications = [...this.applications];
  }

  filterApplications(): void {
    this.filteredApplications = this.applications.filter(app => {
      const matchesSearch = app.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           app.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           app.titulo.toLowerCase().includes(this.searchTerm.toLowerCase());
      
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