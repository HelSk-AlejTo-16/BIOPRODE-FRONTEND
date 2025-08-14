import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerMisAlumnosFormadorComponent } from './pantalla-ver-mis-alumnos-formador.component';

describe('PantallaVerMisAlumnosFormadorComponent', () => {
  let component: PantallaVerMisAlumnosFormadorComponent;
  let fixture: ComponentFixture<PantallaVerMisAlumnosFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerMisAlumnosFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerMisAlumnosFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
