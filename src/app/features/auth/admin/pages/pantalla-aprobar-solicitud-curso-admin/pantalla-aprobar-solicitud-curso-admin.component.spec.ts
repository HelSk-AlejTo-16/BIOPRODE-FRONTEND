import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaAprobarSolicitudCursoAdminComponent } from './pantalla-aprobar-solicitud-curso-admin.component';

describe('PantallaAprobarSolicitudCursoAdminComponent', () => {
  let component: PantallaAprobarSolicitudCursoAdminComponent;
  let fixture: ComponentFixture<PantallaAprobarSolicitudCursoAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaAprobarSolicitudCursoAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaAprobarSolicitudCursoAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
