import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaEditarCursoFormadorComponent } from './pantalla-editar-curso-formador.component';

describe('PantallaEditarCursoFormadorComponent', () => {
  let component: PantallaEditarCursoFormadorComponent;
  let fixture: ComponentFixture<PantallaEditarCursoFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaEditarCursoFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaEditarCursoFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
