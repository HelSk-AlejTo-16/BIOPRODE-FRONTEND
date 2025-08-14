import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaContactanosComponent } from './pantalla-contactanos.component';

describe('PantallaContactanosComponent', () => {
  let component: PantallaContactanosComponent;
  let fixture: ComponentFixture<PantallaContactanosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaContactanosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaContactanosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
