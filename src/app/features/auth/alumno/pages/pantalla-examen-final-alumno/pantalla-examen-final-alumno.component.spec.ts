import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaExamenFinalAlumnoComponent } from './pantalla-examen-final-alumno.component';

describe('PantallaExamenFinalAlumnoComponent', () => {
  let component: PantallaExamenFinalAlumnoComponent;
  let fixture: ComponentFixture<PantallaExamenFinalAlumnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaExamenFinalAlumnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaExamenFinalAlumnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
