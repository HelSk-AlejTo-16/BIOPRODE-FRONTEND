import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pantalla-razon-desaprobar-formador-admin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './pantalla-razon-desaprobar-formador-admin.component.html',
  styleUrl: './pantalla-razon-desaprobar-formador-admin.component.css'
})
export class PantallaRazonDesaprobarFormadorAdminComponent {
 constructor(private router:Router){}
 mensajeSolicitud: string = '';
goToProfile() {
    this.router.navigate(['/pantalla-perfil-estudiante']);

  }
  goToForos(){

this.router.navigate(['/pantalla-verForo-formador']);

  }
  goToInicio(){
    this.router.navigate(['/'])
  }
  onSubmitSolicitud() {
    if (this.mensajeSolicitud.trim()) {
      // Aquí puedes agregar la lógica para enviar la solicitud
      console.log('Solicitud enviada:', this.mensajeSolicitud);
      
      // Ejemplo de llamada a un servicio
      // this.cursoService.solicitarCurso(this.mensajeSolicitud).subscribe(
      //   response => {
      //     console.log('Solicitud enviada exitosamente', response);
      //     this.mensajeSolicitud = ''; // Limpiar el formulario
      //     // Mostrar mensaje de éxito
      //   },
      //   error => {
      //     console.error('Error al enviar solicitud', error);
      //     // Mostrar mensaje de error
      //   }
      // );
      
      // Por ahora, solo limpiamos el mensaje
      this.mensajeSolicitud = '';
      alert('Solicitud enviada exitosamente');
    } else {
      alert('Por favor, escribe un mensaje antes de enviar la solicitud');
    }
  }
}

