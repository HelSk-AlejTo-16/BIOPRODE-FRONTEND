import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';


@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {
  constructor(private router: Router) { }
  currentStep: number = 1;
  totalSteps: number = 2;

  //Campos del formulario paso 1
  email: string = '';
  password: string = '';
  passwordConfirm: string = '';
  //Campos del formulario paso 2
  nombreUsuario: string = '';
  nombreSegundoUsuario: string = ''; //Opcional

  apellidoPaternoUsuario: string = ''
  apellidoMaternoUsuario: string = ''; //Opcional?
  sexoUsuario: string = '' //M,F,N, Prefiero no decirlo //Inclusividad?
  nacimientoUsuario: string = '';
  ubicacionUsuario: string = '';//api
  comunidadUsuario: string = '';
  hijosUsuario: string = '';
  aceptarTerminos: boolean = false;



  showConfirmPassword: boolean = false;
  showPassword: boolean = false;
  isLoading: boolean = false;
  showWarningAlert: boolean = false;
  showSuccessAlert: boolean = false;
  errorMessage: string = '';


  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
  validarPaso1(): boolean {
    if (!this.email.trim()) {
      this.errorMessage = 'Por favor ingresa tu email';
      this.showWarningAlert = true;
    }
    if (!this.password.trim()) {
      this.errorMessage = 'Por favor ingresa tu contraseña';
      this.showWarningAlert = true;
      return false;
    }
    if (this.password.length < 8) {
      this.errorMessage = 'La contraseña debe de tener al menos 8 caracteres'
      this.showWarningAlert = true;
      return false;
    }
    if (this.password != this.passwordConfirm) {
      this.errorMessage = 'Las contraseñas tienen que coincidir';
      this.showWarningAlert = true;
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Por favor ingresa un email válido';
      this.showWarningAlert = true;
      return false;
    }

    return true;
  }
  validarPaso2(): boolean {

    if (!this.nombreUsuario.trim()) {
      this.errorMessage = 'Por favor ingresa tu nombre';
      this.showWarningAlert = true;
      return false;
    }
    if (!this.apellidoPaternoUsuario.trim()) {
      this.errorMessage = 'Por favor ingrese su apellido paterno';
      this.showWarningAlert = true;
      return false;
    }
    if (!this.nombreSegundoUsuario.trim) {
      this.nombreSegundoUsuario == "No aplica";
      return false;
    }
    if (!this.apellidoMaternoUsuario.trim) {
      this.apellidoMaternoUsuario == "No aplica";
      return false;
    }

    if (!this.sexoUsuario.trim()) {
      this.errorMessage = 'Seleccione alguna opción de sexo';
      this.showWarningAlert = true;
      return false;
    }
    if (!this.nacimientoUsuario.trim()) {
      this.errorMessage = 'Ingrese su fecha de nacimiento';
      this.showWarningAlert = true;
      return false;
    }
    // if(this.nacimientoUsuario == 100años){ this.errorMessage = Tienes 100 años eh? te crees muy listo?}

    if (!this.ubicacionUsuario.trim()) {
      this.errorMessage = 'Seleccione su municipio';
      this.showWarningAlert = true;
      return false;
    }
    if (!this.comunidadUsuario.trim()) {
      this.errorMessage = 'Seleccione su municipio';
      this.showWarningAlert = true;
      return false;
    }
    if (!this.hijosUsuario.trim()) {
      this.errorMessage = 'Seleccione una opción'
      this.showWarningAlert = true;
      return false;

    }


    return true;
  }
 nextStep() {
    if (this.currentStep === 1) {
      if (this.validarPaso1()) {
        this.currentStep = 2;
        this.showWarningAlert = false; // Limpiar alertas al pasar de paso
      }
    }
  }

  // Retroceder al paso anterior
  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.showWarningAlert = false; // Limpiar alertas al retroceder
    }
  }
  onSubmit() {
    if (this.currentStep === 2 && this.validarPaso2()) {
      // Simular registro exitoso
      this.isLoading = true;

      setTimeout(() => {
        this.isLoading = false;
        this.showSuccessAlert = true;
        console.log('Registro exitoso', {
          email: this.email,
          password: this.password,
          passwordConfirm: this.passwordConfirm,
          nombreUsuario: this.nombreUsuario,
          nombresegundoUsuario: this.nombreSegundoUsuario,


          apellidoPaternoUsuario: this.apellidoPaternoUsuario,
          apellidoMaternoUsuario: this.apellidoMaternoUsuario,
          sexoUsuario: this.sexoUsuario,
          nacimientoUsuario: this.nacimientoUsuario,
          ubicacionUsuario: this.ubicacionUsuario,
          comunidadUsuario: this.comunidadUsuario,
          hijosUsuario: this.hijosUsuario,
          aceptarTerminos: this.aceptarTerminos
        });

        // Redirigir al login después de mostrar el mensaje
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      }, 1500);
    }
  }

  closeWarningAlert() {
    this.showWarningAlert = false;
  }

  closeSuccessAlert() {
    this.showSuccessAlert = false;
  }
  // Getters para el template
  get progressPercentage(): number {
    return (this.currentStep / this.totalSteps) * 100;
  }

  get isStep1(): boolean {
    return this.currentStep === 1;
  }

  get isStep2(): boolean {
    return this.currentStep === 2;
  }
}


