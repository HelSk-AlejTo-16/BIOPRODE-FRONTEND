import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface UserProfile {
  firstName: string;
  lastName: string;
  surname: string;
  phone: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  state: string;
  city: string;
}

interface Badge {
  id: number;
  name: string;
  color: string;
}

interface Month {
  value: string;
  name: string;
}

@Component({
  selector: 'app-pantalla-perfil-alumno',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './pantalla-perfil-alumno.component.html',
  styleUrl: './pantalla-perfil-alumno.component.css'
})


export class PantallaPerfilAlumnoComponent implements OnInit{

  constructor (private router: Router){
    this.initializeUserProfile();
  }
   // Explicitly type the userProfile with definite assignment assertion
  userProfile!: UserProfile;

  // Objeto para controlar qué campos están en modo edición
  editableFields: Record<string, boolean> = {
    firstName: false,
    lastName: false,
    surname: false,
    phone: false,
    birthDate: false,
    location: false
  };

  // Respaldo de los valores originales para cancelar cambios si es necesario
  originalValues: Record<string, any> = {};

  userBadges: Badge[] = [
    { id: 1, name: 'Primer Curso', color: '#ff6b35' },
    { id: 2, name: 'Estudiante Activo', color: '#ff6b35' },
    { id: 3, name: 'Completado', color: '#ff6b35' }
  ];

  // Arrays para los selectores
  days: number[] = [];
  months: Month[] = [
    { value: '01', name: 'Enero' },
    { value: '02', name: 'Febrero' },
    { value: '03', name: 'Marzo' },
    { value: '04', name: 'Abril' },
    { value: '05', name: 'Mayo' },
    { value: '06', name: 'Junio' },
    { value: '07', name: 'Julio' },
    { value: '08', name: 'Agosto' },
    { value: '09', name: 'Septiembre' },
    { value: '10', name: 'Octubre' },
    { value: '11', name: 'Noviembre' },
    { value: '12', name: 'Diciembre' }
  ];

  states: string[] = [
    'Aguascalientes',
    'Baja California',
    'Baja California Sur',
    'Campeche',
    'Chiapas',
    'Chihuahua',
    'Ciudad de México',
    'Coahuila',
    'Colima',
    'Durango',
    'Guanajuato',
    'Guerrero',
    'Hidalgo',
    'Jalisco',
    'México',
    'Michoacán',
    'Morelos',
    'Nayarit',
    'Nuevo León',
    'Oaxaca',
    'Puebla',
    'Querétaro',
    'Quintana Roo',
    'San Luis Potosí',
    'Sinaloa',
    'Sonora',
    'Tabasco',
    'Tamaulipas',
    'Tlaxcala',
    'Veracruz',
    'Yucatán',
    'Zacatecas'
  ];

  cities: string[] = []; // Se llenará basado en el estado seleccionado

 

  ngOnInit(): void {
    this.generateDays();
    this.loadUserProfile();
  }

  private initializeUserProfile(): void {
    this.userProfile = {
      firstName: '',
      lastName: '',
      surname: '',
      phone: '',
      birthDay: '',
      birthMonth: '',
      birthYear: '',
      state: '',
      city: ''
    };
  }

  generateDays(): void {
    for (let i = 1; i <= 31; i++) {
      this.days.push(i);
    }
  }

  loadUserProfile(): void {
    // Aquí cargarías los datos del usuario desde tu servicio
    // Por ahora, datos de ejemplo
    this.userProfile = {
      firstName: 'Juan',
      lastName: 'Pérez',
      surname: 'García',
      phone: '',
      birthDay: '15',
      birthMonth: '06',
      birthYear: '1990',
      state: 'Guanajuato',
      city: 'León'
    };
    
    this.updateCities();
  }

  updateCities(): void {
    // Aquí podrías tener un servicio que devuelva las ciudades basadas en el estado
    // Por simplicidad, solo un ejemplo para Guanajuato
    if (this.userProfile.state === 'Guanajuato') {
      this.cities = [
        'León',
        'Irapuato',
        'Celaya',
        'Salamanca',
        'Guanajuato',
        'Pénjamo',
        'San Miguel de Allende',
        'Dolores Hidalgo',
        'Acámbaro',
        'Valle de Santiago'
      ];
    } else {
      this.cities = ['Selecciona primero un estado'];
    }
  }

  onStateChange(): void {
    this.userProfile.city = '';
    this.updateCities();
  }

  goToProfile(): void {
    // Método para navegar al perfil
  this.router.navigate(['/pantalla-inicio-estudiante']);
  }

  onEditProfile(): void {
    // Método para habilitar la edición del perfil
    console.log('Editando perfil...');
  }

  onSaveProfile(): void {
    // Método para guardar los cambios del perfil
    console.log('Guardando perfil...', this.userProfile);
    // Aquí harías la llamada a tu servicio para actualizar el perfil
  }

  onDownloadCertificate(courseName: string): void {
    // Método para descargar certificado
    console.log('Descargando certificado de:', courseName);
    // Aquí implementarías la lógica para descargar el certificado
  }

  // Método para activar/desactivar el modo edición de un campo
  toggleEdit(fieldName: string): void {
    // Guardar el valor original antes de editar
    this.saveOriginalValue(fieldName);
    
    // Activar el modo edición
    this.editableFields[fieldName] = true;
    
    console.log(`Campo ${fieldName} ahora es editable`);
  }

  // Método para guardar los cambios de un campo
  saveField(fieldName: string): void {
    // Validar el campo antes de guardar
    if (this.validateField(fieldName)) {
      // Desactivar el modo edición
      this.editableFields[fieldName] = false;
      
      // Aquí harías la llamada al backend para guardar
      console.log(`Guardando campo ${fieldName}:`, this.getFieldValue(fieldName));
      
      // Simular guardado exitoso
      this.showSuccessMessage(`${fieldName} actualizado correctamente`);
      
      // Limpiar el valor original
      delete this.originalValues[fieldName];
    } else {
      this.showErrorMessage(`Error al validar ${fieldName}`);
    }
  }

  // Método para cancelar la edición de un campo
  cancelEdit(fieldName: string): void {
    // Restaurar el valor original
    this.restoreOriginalValue(fieldName);
    
    // Desactivar el modo edición
    this.editableFields[fieldName] = false;
    
    console.log(`Edición de ${fieldName} cancelada`);
  }

  // Guardar el valor original del campo
  private saveOriginalValue(fieldName: string): void {
    switch (fieldName) {
      case 'firstName':
        this.originalValues[fieldName] = this.userProfile.firstName;
        break;
      case 'lastName':
        this.originalValues[fieldName] = this.userProfile.lastName;
        break;
      case 'surname':
        this.originalValues[fieldName] = this.userProfile.surname;
        break;
      case 'phone':
        this.originalValues[fieldName] = this.userProfile.phone;
        break;
      case 'birthDate':
        this.originalValues[fieldName] = {
          day: this.userProfile.birthDay,
          month: this.userProfile.birthMonth
        };
        break;
      case 'location':
        this.originalValues[fieldName] = {
          state: this.userProfile.state,
          city: this.userProfile.city
        };
        break;
    }
  }

  // Restaurar el valor original del campo
  private restoreOriginalValue(fieldName: string): void {
    if (this.originalValues[fieldName]) {
      switch (fieldName) {
        case 'firstName':
          this.userProfile.firstName = this.originalValues[fieldName];
          break;
        case 'lastName':
          this.userProfile.lastName = this.originalValues[fieldName];
          break;
        case 'surname':
          this.userProfile.surname = this.originalValues[fieldName];
          break;
        case 'phone':
          this.userProfile.phone = this.originalValues[fieldName];
          break;
        case 'birthDate':
          this.userProfile.birthDay = this.originalValues[fieldName].day;
          this.userProfile.birthMonth = this.originalValues[fieldName].month;
          break;
        case 'location':
          this.userProfile.state = this.originalValues[fieldName].state;
          this.userProfile.city = this.originalValues[fieldName].city;
          break;
      }
    }
  }

  // Obtener el valor actual del campo
  private getFieldValue(fieldName: string): any {
    switch (fieldName) {
      case 'firstName':
        return this.userProfile.firstName;
      case 'lastName':
        return this.userProfile.lastName;
      case 'surname':
        return this.userProfile.surname;
      case 'phone':
        return this.userProfile.phone;
      case 'birthDate':
        return {
          day: this.userProfile.birthDay,
          month: this.userProfile.birthMonth
        };
      case 'location':
        return {
          state: this.userProfile.state,
          city: this.userProfile.city
        };
      default:
        return null;
    }
  }

  // Validar un campo específico
  private validateField(fieldName: string): boolean {
    switch (fieldName) {
      case 'firstName':
        return this.userProfile.firstName?.trim().length > 0;
      case 'lastName':
        return this.userProfile.lastName?.trim().length > 0;
      case 'surname':
        return this.userProfile.surname?.trim().length > 0;
      case 'phone':
        return this.userProfile.phone?.trim().length >= 10;
      case 'birthDate':
        return this.userProfile.birthDay !== '' && this.userProfile.birthMonth !== '';
      case 'location':
        return this.userProfile.state !== '' && this.userProfile.city !== '';
      default:
        return true;
    }
  }

  // Mostrar mensaje de éxito (puedes usar tu servicio de notificaciones)
  private showSuccessMessage(message: string): void {
    console.log('✅ Éxito:', message);
    // Aquí integrarías tu servicio de notificaciones
  }

  // Mostrar mensaje de error (puedes usar tu servicio de notificaciones)
  private showErrorMessage(message: string): void {
    console.log('❌ Error:', message);
    // Aquí integrarías tu servicio de notificaciones
  }
  trackByBadgeId(index: number, badge: Badge): number {
  return badge.id;
}
}