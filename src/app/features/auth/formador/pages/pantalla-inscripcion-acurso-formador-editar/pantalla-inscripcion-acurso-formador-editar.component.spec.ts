import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaInscripcionACursoFormadorEditarComponent } from './pantalla-inscripcion-acurso-formador-editar.component';

describe('PantallaInscripcionACursoFormadorEditarComponent', () => {
  let component: PantallaInscripcionACursoFormadorEditarComponent;
  let fixture: ComponentFixture<PantallaInscripcionACursoFormadorEditarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaInscripcionACursoFormadorEditarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaInscripcionACursoFormadorEditarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
