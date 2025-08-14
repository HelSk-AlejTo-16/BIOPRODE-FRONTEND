import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaCrearExamenFormadorComponent } from './pantalla-crear-examen-formador.component';

describe('PantallaCrearExamenFormadorComponent', () => {
  let component: PantallaCrearExamenFormadorComponent;
  let fixture: ComponentFixture<PantallaCrearExamenFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaCrearExamenFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaCrearExamenFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
