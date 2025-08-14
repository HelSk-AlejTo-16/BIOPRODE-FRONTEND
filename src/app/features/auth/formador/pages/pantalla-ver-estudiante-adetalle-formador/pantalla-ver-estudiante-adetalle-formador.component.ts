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
  selector: 'app-pantalla-ver-estudiante-adetalle-formador',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './pantalla-ver-estudiante-adetalle-formador.component.html',
  styleUrl: './pantalla-ver-estudiante-adetalle-formador.component.css'
})
export class PantallaVerEstudianteADetalleFormadorComponent implements OnInit {
goToProfile() {
    this.router.navigate(['/pantalla-perfil-estudiante']);
  }
  constructor(private router:Router){
    this.initializeUserProfile();
  }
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
 

  ngOnInit(): void {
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
    
 
  }


}
