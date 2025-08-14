import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerEstudianteADetalleFormadorComponent } from './pantalla-ver-estudiante-adetalle-formador.component';

describe('PantallaVerEstudianteADetalleFormadorComponent', () => {
  let component: PantallaVerEstudianteADetalleFormadorComponent;
  let fixture: ComponentFixture<PantallaVerEstudianteADetalleFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerEstudianteADetalleFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerEstudianteADetalleFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
