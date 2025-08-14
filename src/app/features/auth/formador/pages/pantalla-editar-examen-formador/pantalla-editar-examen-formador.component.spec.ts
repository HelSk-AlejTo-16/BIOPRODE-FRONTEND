import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaEditarExamenFormadorComponent } from './pantalla-editar-examen-formador.component';

describe('PantallaEditarExamenFormadorComponent', () => {
  let component: PantallaEditarExamenFormadorComponent;
  let fixture: ComponentFixture<PantallaEditarExamenFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaEditarExamenFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaEditarExamenFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
