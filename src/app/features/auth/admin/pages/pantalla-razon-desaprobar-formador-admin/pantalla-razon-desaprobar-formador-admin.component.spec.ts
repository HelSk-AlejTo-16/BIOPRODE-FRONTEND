import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaRazonDesaprobarFormadorAdminComponent } from './pantalla-razon-desaprobar-formador-admin.component';

describe('PantallaRazonDesaprobarFormadorAdminComponent', () => {
  let component: PantallaRazonDesaprobarFormadorAdminComponent;
  let fixture: ComponentFixture<PantallaRazonDesaprobarFormadorAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaRazonDesaprobarFormadorAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaRazonDesaprobarFormadorAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
