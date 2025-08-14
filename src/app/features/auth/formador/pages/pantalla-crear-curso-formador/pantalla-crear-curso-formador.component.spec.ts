import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaCrearCursoFormadorComponent } from './pantalla-crear-curso-formador.component';

describe('PantallaCrearCursoFormadorComponent', () => {
  let component: PantallaCrearCursoFormadorComponent;
  let fixture: ComponentFixture<PantallaCrearCursoFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaCrearCursoFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaCrearCursoFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
