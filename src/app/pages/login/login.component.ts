import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private router: Router) { }

  email: string = '';
  password: string = '';
  
  showPassword: boolean = false;
  isLoading: boolean = false;
  showWarningAlert: boolean = false;
  showSuccessAlert: boolean = false;
  errorMessage: string = '';

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  onSubmit() {
     // Validaciones más específicas con mensajes
    if (!this.email.trim()) {
        this.errorMessage = 'Por favor ingresa tu email';
        this.showWarningAlert = true;
        return;
    }
    
    if (!this.password.trim()) {
        this.errorMessage = 'Por favor ingresa tu contraseña';
        this.showWarningAlert = true;
        return;
    }
    // Resetear alertas
    this.showWarningAlert = false;
    this.showSuccessAlert = false;

    // Validación simple para frontend
    if (this.email && this.password) {
      if (this.email === 'admin@test.com' && this.password === '123456') {
        this.isLoading = true; // ← Activar loading

        // Simular un pequeño delay para mostrar la animación
        setTimeout(() => {
          this.isLoading = false; // ← Desactivar loading
          this.showSuccessAlert = true;
          console.log('Login exitoso');

          // Navegar al dashboard después de mostrar el mensaje
          setTimeout(() => {
            this.router.navigate(['/dashboard']);
          }, 1500);
        }, 800); // 0.8 segundos para ver la animación

      } else {
        this.showWarningAlert = true;
        console.log('Credenciales incorrectas');
      }
    } else {
      this.showWarningAlert = true;
      console.log('Por favor completa todos los campos');
    }
  }

  closeWarningAlert() {
    this.showWarningAlert = false;
  }

  closeSuccessAlert() {
    this.showSuccessAlert = false;
  }
}