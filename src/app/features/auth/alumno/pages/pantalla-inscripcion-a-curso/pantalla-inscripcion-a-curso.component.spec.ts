import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaInscripcionACursoComponent } from './pantalla-inscripcion-a-curso.component';

describe('PantallaInscripcionACursoComponent', () => {
  let component: PantallaInscripcionACursoComponent;
  let fixture: ComponentFixture<PantallaInscripcionACursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaInscripcionACursoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaInscripcionACursoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
