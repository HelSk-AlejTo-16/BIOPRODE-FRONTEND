import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaEditarCursoAdmininistradorComponent } from './pantalla-editar-curso-admininistrador.component';

describe('PantallaEditarCursoAdmininistradorComponent', () => {
  let component: PantallaEditarCursoAdmininistradorComponent;
  let fixture: ComponentFixture<PantallaEditarCursoAdmininistradorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaEditarCursoAdmininistradorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaEditarCursoAdmininistradorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
