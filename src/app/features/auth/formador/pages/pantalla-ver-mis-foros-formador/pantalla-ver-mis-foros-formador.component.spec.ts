import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaVerMisForosFormadorComponent } from './pantalla-ver-mis-foros-formador.component';

describe('PantallaVerMisForosFormadorComponent', () => {
  let component: PantallaVerMisForosFormadorComponent;
  let fixture: ComponentFixture<PantallaVerMisForosFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaVerMisForosFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaVerMisForosFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
