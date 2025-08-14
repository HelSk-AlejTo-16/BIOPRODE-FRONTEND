import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PantallaTicketDeSalidaFormadorComponent } from './pantalla-ticket-de-salida-formador.component';

describe('PantallaTicketDeSalidaFormadorComponent', () => {
  let component: PantallaTicketDeSalidaFormadorComponent;
  let fixture: ComponentFixture<PantallaTicketDeSalidaFormadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PantallaTicketDeSalidaFormadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PantallaTicketDeSalidaFormadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
