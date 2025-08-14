import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaSolicitarInstructorAlumnoComponent } from './pantalla-solicitar-instructor-alumno.component';

describe('PantallaSolicitarInstructorAlumnoComponent', () => {
  let component: PantallaSolicitarInstructorAlumnoComponent;
  let fixture: ComponentFixture<PantallaSolicitarInstructorAlumnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaSolicitarInstructorAlumnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaSolicitarInstructorAlumnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
