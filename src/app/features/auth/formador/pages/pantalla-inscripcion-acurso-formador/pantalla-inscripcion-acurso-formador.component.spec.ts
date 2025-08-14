import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaInscripcionACursoFormadorComponent } from './pantalla-inscripcion-acurso-formador.component';

describe('PantallaInscripcionACursoFormadorComponent', () => {
  let component: PantallaInscripcionACursoFormadorComponent;
  let fixture: ComponentFixture<PantallaInscripcionACursoFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaInscripcionACursoFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaInscripcionACursoFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
