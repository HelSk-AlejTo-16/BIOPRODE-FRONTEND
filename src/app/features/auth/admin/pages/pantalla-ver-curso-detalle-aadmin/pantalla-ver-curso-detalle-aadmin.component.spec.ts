import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerCursoDetalleAadminComponent } from './pantalla-ver-curso-detalle-aadmin.component';

describe('PantallaVerCursoDetalleAadminComponent', () => {
  let component: PantallaVerCursoDetalleAadminComponent;
  let fixture: ComponentFixture<PantallaVerCursoDetalleAadminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerCursoDetalleAadminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerCursoDetalleAadminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
