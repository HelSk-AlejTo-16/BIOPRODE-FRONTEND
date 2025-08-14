import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaExamenDiagnosticoAlumnoComponent } from './pantalla-examen-diagnostico-alumno.component';

describe('PantallaExamenDiagnosticoAlumnoComponent', () => {
  let component: PantallaExamenDiagnosticoAlumnoComponent;
  let fixture: ComponentFixture<PantallaExamenDiagnosticoAlumnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaExamenDiagnosticoAlumnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaExamenDiagnosticoAlumnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
