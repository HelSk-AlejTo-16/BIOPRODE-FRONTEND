import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaPerfilAlumnoComponent } from './pantalla-perfil-alumno.component';

describe('PantallaPerfilAlumnoComponent', () => {
  let component: PantallaPerfilAlumnoComponent;
  let fixture: ComponentFixture<PantallaPerfilAlumnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaPerfilAlumnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaPerfilAlumnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
