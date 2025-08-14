import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaPerfilFormadorComponent } from './pantalla-perfil-formador.component';

describe('PantallaPerfilFormadorComponent', () => {
  let component: PantallaPerfilFormadorComponent;
  let fixture: ComponentFixture<PantallaPerfilFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaPerfilFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaPerfilFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
