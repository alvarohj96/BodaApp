import { DOCUMENT } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { urlGoogleCalendar } from '../../utils/google-calendar';

@Component({
  selector: 'app-boton-calendario',
  standalone: true,
  templateUrl: './boton-calendario.component.html',
  styleUrls: ['./boton-calendario.component.scss']
})
export class BotonCalendarioComponent {
  /** 'oscuro' para fondos oscuros (portada), 'claro' para fondos claros (RSVP). */
  @Input() tema: 'oscuro' | 'claro' = 'oscuro';

  // Dirección pública desde la que se sirve la web (raíz definida por <base href>).
  readonly url = urlGoogleCalendar(inject(DOCUMENT).baseURI);
}
