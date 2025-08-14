import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerForoFormadorComponent } from './pantalla-ver-foro-formador.component';

describe('PantallaVerForoFormadorComponent', () => {
  let component: PantallaVerForoFormadorComponent;
  let fixture: ComponentFixture<PantallaVerForoFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerForoFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerForoFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
