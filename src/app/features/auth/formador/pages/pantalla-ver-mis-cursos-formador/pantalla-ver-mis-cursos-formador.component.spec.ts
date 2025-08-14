import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerMisCursosFormadorComponent } from './pantalla-ver-mis-cursos-formador.component';

describe('PantallaVerMisCursosFormadorComponent', () => {
  let component: PantallaVerMisCursosFormadorComponent;
  let fixture: ComponentFixture<PantallaVerMisCursosFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerMisCursosFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerMisCursosFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
