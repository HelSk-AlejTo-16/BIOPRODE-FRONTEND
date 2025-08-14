import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaInicioAdminComponent } from './pantalla-inicio-admin.component';

describe('PantallaInicioAdminComponent', () => {
  let component: PantallaInicioAdminComponent;
  let fixture: ComponentFixture<PantallaInicioAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaInicioAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaInicioAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
