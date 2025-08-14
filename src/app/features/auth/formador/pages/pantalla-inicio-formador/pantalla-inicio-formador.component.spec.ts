import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaInicioFormadorComponent } from './pantalla-inicio-formador.component';

describe('PantallaInicioFormadorComponent', () => {
  let component: PantallaInicioFormadorComponent;
  let fixture: ComponentFixture<PantallaInicioFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaInicioFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaInicioFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
