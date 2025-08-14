import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaInicioAlumnoComponent } from './pantalla-inicio-alumno.component';

describe('PantallaInicioAlumnoComponent', () => {
  let component: PantallaInicioAlumnoComponent;
  let fixture: ComponentFixture<PantallaInicioAlumnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaInicioAlumnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaInicioAlumnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
