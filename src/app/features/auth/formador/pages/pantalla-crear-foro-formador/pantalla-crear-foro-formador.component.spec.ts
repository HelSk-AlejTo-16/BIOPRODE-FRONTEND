import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaCrearForoFormadorComponent } from './pantalla-crear-foro-formador.component';

describe('PantallaCrearForoFormadorComponent', () => {
  let component: PantallaCrearForoFormadorComponent;
  let fixture: ComponentFixture<PantallaCrearForoFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaCrearForoFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaCrearForoFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
