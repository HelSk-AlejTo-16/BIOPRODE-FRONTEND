import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerEstudianteFormadorComponent } from './pantalla-ver-estudiante-formador.component';

describe('PantallaVerEstudianteFormadorComponent', () => {
  let component: PantallaVerEstudianteFormadorComponent;
  let fixture: ComponentFixture<PantallaVerEstudianteFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerEstudianteFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerEstudianteFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
