import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerEvaluacionDiagnosticaAdminComponent } from './pantalla-ver-evaluacion-diagnostica-admin.component';

describe('PantallaVerEvaluacionDiagnosticaAdminComponent', () => {
  let component: PantallaVerEvaluacionDiagnosticaAdminComponent;
  let fixture: ComponentFixture<PantallaVerEvaluacionDiagnosticaAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerEvaluacionDiagnosticaAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerEvaluacionDiagnosticaAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
