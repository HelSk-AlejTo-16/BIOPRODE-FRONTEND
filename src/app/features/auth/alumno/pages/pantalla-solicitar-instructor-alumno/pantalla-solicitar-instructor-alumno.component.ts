import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pantalla-solicitar-instructor-alumno',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './pantalla-solicitar-instructor-alumno.component.html',
  styleUrl: './pantalla-solicitar-instructor-alumno.component.css'
})
export class PantallaSolicitarInstructorAlumnoComponent {
 instructorForm: FormGroup;
  showSuccessAlert: boolean = false;

  constructor(private router: Router, private fb: FormBuilder) {
    this.instructorForm = this.fb.group({
      telefono: [''],
      experiencia: ['', Validators.required],
      experienciaDetalle: ['', Validators.required],
      motivacion: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.instructorForm.valid) {
      console.log('Formulario válido - mostrando alerta');
      this.showSuccessAlert = true;
      
      setTimeout(() => {
        this.showSuccessAlert = false;
        this.router.navigate(['/pantalla-solicitar-estudiante']);
      }, 2000);
    } else {
      console.log('Formulario inválido');
      // Marcar todos los campos como tocados para mostrar errores
      this.instructorForm.markAllAsTouched();
    }
  }

  goToPerfil() {
    this.router.navigate(['/pantalla-inicio-estudiante']);
  }

  closeSuccessAlert() {
    this.showSuccessAlert = false;
  }
}