import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaExamenFinalAdmininistradorComponent } from './pantalla-examen-final-admininistrador.component';

describe('PantallaExamenFinalAdmininistradorComponent', () => {
  let component: PantallaExamenFinalAdmininistradorComponent;
  let fixture: ComponentFixture<PantallaExamenFinalAdmininistradorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaExamenFinalAdmininistradorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaExamenFinalAdmininistradorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
