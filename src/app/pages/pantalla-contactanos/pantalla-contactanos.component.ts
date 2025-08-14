import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
interface ContactData {
  nombreApellidos: string;
  email: string;
  telefono: string;
  mensaje: string;
}

@Component({
  selector: 'app-pantalla-contactanos',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './pantalla-contactanos.component.html',
  styleUrl: './pantalla-contactanos.component.css'
})
export class PantallaContactanosComponent {
  constructor(private router:Router){}
 goToLogin() {
    this.router.navigate(['/login']);

  }
  goToRegister() {
    this.router.navigate(['/register']);


  }
   
  contactData: ContactData = {
    nombreApellidos: '',
    email: '',
    telefono: '',
    mensaje: ''
  };

  isSubmitting: boolean = false;
  showSuccessMessage: boolean = false;



  onSubmit(): void {
    if (this.isValidForm()) {
      this.isSubmitting = true;
      
      // Simular envío del formulario
      this.submitForm().then(() => {
        this.isSubmitting = false;
        this.showSuccessMessage = true;
        this.resetForm();
        
        // Ocultar mensaje de éxito después de 5 segundos
        setTimeout(() => {
          this.showSuccessMessage = false;
        }, 5000);
      }).catch((error) => {
        this.isSubmitting = false;
        console.error('Error al enviar el formulario:', error);
        // Aquí puedes mostrar un mensaje de error
      });
    }
  }

  private isValidForm(): boolean {
    return !!(
      this.contactData.nombreApellidos.trim() && 
      this.contactData.email.trim() && 
      this.contactData.mensaje.trim() &&
      this.isValidEmail(this.contactData.email)
    );
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private async submitForm(): Promise<void> {
    // Simular una llamada a la API
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Datos del formulario:', this.contactData);
        // Aquí harías la llamada real a tu servicio/API
        // this.contactService.sendMessage(this.contactData).subscribe(...)
        resolve();
      }, 2000);
    });
  }

  private resetForm(): void {
    this.contactData = {
      nombreApellidos: '',
      email: '',
      telefono: '',
      mensaje: ''
    };
  }
}
