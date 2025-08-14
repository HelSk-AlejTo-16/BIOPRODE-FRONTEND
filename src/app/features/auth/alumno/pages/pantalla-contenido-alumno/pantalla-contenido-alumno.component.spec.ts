import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaContenidoAlumnoComponent } from './pantalla-contenido-alumno.component';

describe('PantallaContenidoAlumnoComponent', () => {
  let component: PantallaContenidoAlumnoComponent;
  let fixture: ComponentFixture<PantallaContenidoAlumnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaContenidoAlumnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaContenidoAlumnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
