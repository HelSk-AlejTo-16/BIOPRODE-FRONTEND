import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerMisAutoevaluacionFormadorComponent } from './pantalla-ver-mis-autoevaluacion-formador.component';

describe('PantallaVerMisAutoevaluacionFormadorComponent', () => {
  let component: PantallaVerMisAutoevaluacionFormadorComponent;
  let fixture: ComponentFixture<PantallaVerMisAutoevaluacionFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerMisAutoevaluacionFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerMisAutoevaluacionFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
