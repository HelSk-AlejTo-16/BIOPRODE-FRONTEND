import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerUsuarioAdminComponent } from './pantalla-ver-usuario-admin.component';

describe('PantallaVerUsuarioAdminComponent', () => {
  let component: PantallaVerUsuarioAdminComponent;
  let fixture: ComponentFixture<PantallaVerUsuarioAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerUsuarioAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerUsuarioAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
