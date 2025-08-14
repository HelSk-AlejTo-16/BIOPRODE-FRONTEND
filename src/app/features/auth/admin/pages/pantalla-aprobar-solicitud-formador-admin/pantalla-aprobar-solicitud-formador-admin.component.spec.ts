import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaAprobarSolicitudFormadorAdminComponent } from './pantalla-aprobar-solicitud-formador-admin.component';

describe('PantallaAprobarSolicitudFormadorAdminComponent', () => {
  let component: PantallaAprobarSolicitudFormadorAdminComponent;
  let fixture: ComponentFixture<PantallaAprobarSolicitudFormadorAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaAprobarSolicitudFormadorAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaAprobarSolicitudFormadorAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
