import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pantalla-inicio-admin',
  standalone: true,
  imports: [],
  templateUrl: './pantalla-inicio-admin.component.html',
  styleUrl: './pantalla-inicio-admin.component.css'
})
export class PantallaInicioAdminComponent {
  constructor(private router:Router){}
goToProfile() {
    this.router.navigate(['/pantalla-perfil-estudiante']);

  }
}
