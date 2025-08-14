import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pantalla-ver-foro-formador',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pantalla-ver-foro-formador.component.html',
  styleUrl: './pantalla-ver-foro-formador.component.css'
})
export class PantallaVerForoFormadorComponent {
  constructor(private router: Router) { }
  goToProfile() {
    this.router.navigate(['/pantalla-perfil-estudiante']);
  }

  goToInicio(){
    this.router.navigate(['/pantalla-inicio-formador'])
  }
   irAlForo(foroId: number) {
    this.router.navigate(['/pantalla-tema-formador', foroId]);
  }
  crearForo(){
    this.router.navigate(['/pantalla-crearForo-formador'])

  }

  goToForos(){

this.router.navigate(['/pantalla-verForo-formador']);

  }
  goToCreate(){
this.router.navigate(['/pantalla-crearCurso-formador']);

  }

goToGestion(){

this.router.navigate(['/pantalla-verMisForos-formador']);

  }
  goToStudents(){
this.router.navigate(['/pantalla-verEstudiante']);


  }

  foros = [
{
id:1,
titulo:'Tema 1',
descripcion: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."'
},
{
id:2,
titulo:'Tema 2',
descripcion: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."'
},
{
id:3,
titulo:'Tema 3',
descripcion: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."'
},
{
id:4,
titulo:'Tema 4',
descripcion: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."'
},
{
id:5,
titulo:'Tema 5',
descripcion: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."'
}


  ];
}
