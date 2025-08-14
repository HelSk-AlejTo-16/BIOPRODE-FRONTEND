import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-pantalla-tema-formador',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pantalla-tema-formador.component.html',
  styleUrl: './pantalla-tema-formador.component.css'
})
export class PantallaTemaFormadorComponent implements OnInit {
  foroId: string | null = null;
  foro: any = null;

  // Datos de ejemplo para los foros
  foros = [
    {
      id: '1',
      titulo: 'Tema 1',
      descripcion: 'Curabitur at quam sapien. Aliquam congue iaculis ullamcorper.',
      contenido: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc maximus, nulla ut commodo sagittis, sapien dui mattis dui, non pulvinar lorem felis nec erat. Aliquam egestas, velit at condimentum placerat, sem sapien laoreet mauris, dictum porttitor lacus est nec enim. Vivamus feugiat elit lorem, eu porttitor ante ultrices id. Phasellus suscipit tellus ante, nec.',
      autor: 'Usuario Admin',
      fecha: '2025-06-20',
      respuestas: [
        {
          id: 1,
          autor: 'Estudiante 1',
          mensaje: 'Muy interesante el tema, me gustaría saber más sobre...',
          fecha: '2025-06-20'
        },
        {
          id: 2,
          autor: 'Estudiante 2',
          mensaje: 'Estoy de acuerdo con lo que mencionas, además creo que...',
          fecha: '2025-06-20'
        }
      ]
    },
    {
      id: '2',
      titulo: 'Tema 2',
      descripcion: 'Curabitur at quam sapien. Aliquam congue iaculis ullamcorper.',
      contenido: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      autor: 'Usuario Admin',
      fecha: '2025-06-19',
      respuestas: []
    },
    // si no existe lo manda a que no existe
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Obtener el ID del foro desde la URL
    this.foroId = this.route.snapshot.paramMap.get('id');
    
    // Buscar el foro correspondiente
    if (this.foroId) {
      this.foro = this.foros.find(f => f.id === this.foroId);
    }

    // Si no se encuentra el foro, redirigir a la lista de foros
    if (!this.foro) {
      this.router.navigate(['/foros']);
    }
  }

  // Método para volver a la lista de foros
  volverAForos(): void {
    this.router.navigate(['/pantalla-verForo-formador']);
  }

  // Método para ir al perfil
  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  // Método para ir al inicio
  goToInicio(): void {
    this.router.navigate(['/inicio']);
  }

  // Método para agregar una nueva respuesta (funcionalidad futura)
  agregarRespuesta(): void {
    // Aquí puedes agregar la lógica para agregar una nueva respuesta
    console.log('Agregar nueva respuesta...');
  }
}

