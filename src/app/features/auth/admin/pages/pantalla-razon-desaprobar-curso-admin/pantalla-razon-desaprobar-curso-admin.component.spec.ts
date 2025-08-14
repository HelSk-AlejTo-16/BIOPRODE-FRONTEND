import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaRazonDesaprobarCursoAdminComponent } from './pantalla-razon-desaprobar-curso-admin.component';

describe('PantallaRazonDesaprobarCursoAdminComponent', () => {
  let component: PantallaRazonDesaprobarCursoAdminComponent;
  let fixture: ComponentFixture<PantallaRazonDesaprobarCursoAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaRazonDesaprobarCursoAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaRazonDesaprobarCursoAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
