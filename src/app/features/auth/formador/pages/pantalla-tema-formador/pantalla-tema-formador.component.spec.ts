import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaTemaFormadorComponent } from './pantalla-tema-formador.component';

describe('PantallaTemaFormadorComponent', () => {
  let component: PantallaTemaFormadorComponent;
  let fixture: ComponentFixture<PantallaTemaFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaTemaFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaTemaFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
