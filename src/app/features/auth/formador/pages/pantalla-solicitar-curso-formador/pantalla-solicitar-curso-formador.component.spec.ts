import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaSolicitarCursoFormadorComponent } from './pantalla-solicitar-curso-formador.component';

describe('PantallaSolicitarCursoFormadorComponent', () => {
  let component: PantallaSolicitarCursoFormadorComponent;
  let fixture: ComponentFixture<PantallaSolicitarCursoFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaSolicitarCursoFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaSolicitarCursoFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
