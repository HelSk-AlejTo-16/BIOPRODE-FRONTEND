import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerContenidoAdministradorComponent } from './pantalla-ver-contenido-administrador.component';

describe('PantallaVerContenidoAdministradorComponent', () => {
  let component: PantallaVerContenidoAdministradorComponent;
  let fixture: ComponentFixture<PantallaVerContenidoAdministradorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerContenidoAdministradorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerContenidoAdministradorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
