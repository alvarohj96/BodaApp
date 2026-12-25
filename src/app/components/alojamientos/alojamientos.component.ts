import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Alojamiento {
  nombre:      string;
  tipo:        string;
  direccion:   string;
  distancia:   string;
  icono:       string;
  destacado:   boolean;
  booking?:    string;
  web?:        string;
  telefono?:   string;
}

@Component({
  selector: 'app-alojamientos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alojamientos.component.html',
  styleUrls: ['./alojamientos.component.scss']
})
export class AlojamientosComponent {

  alojamientos: Alojamiento[] = [
    {
      nombre:      'Hotel La Farm',
      tipo:        'Hotel',
      direccion:   'La Granja, Segovia',
      distancia:   'A 5 min de la finca',
      icono:       '🏡',
      destacado:   false,
      booking:     'https://www.booking.com/hotel/es/hospedium-la-farm.es.html?checkin=2027-06-05&checkout=2027-06-06&group_adults=2&no_rooms=1',
    },
    {
      nombre:      'Hotel Isabel de Farnesio',
      tipo:        'Hotel',
      direccion:   'La Granja, Segovia',
      distancia:   'A 2 min de la finca',
      icono:       '⭐',
      destacado:   true,
      booking:     'https://www.booking.com/hotel/es/ar-isabel-de-farnesio.html?checkin=2027-06-05&checkout=2027-06-06&group_adults=2&no_rooms=1',
    },
    {
      nombre:      'Parador de La Granja',
      tipo:        'Parador Nacional',
      direccion:   'La Granja, Segovia',
      distancia:   'A 10 min de la finca',
      icono:       '🏰',
      destacado:   false,
      web:         'https://paradores.es/es/parador-de-la-granja',
    },
    {
      nombre:      'Hotel Faisanera Golf',
      tipo:        'Hotel',
      direccion:   'Palazuelos de Eresma, Segovia',
      distancia:   'A 10 min de la finca',
      icono:       '⛳',
      destacado:   false,
      web:         'https://hotelfaisaneragolf.es/',
    },
    {
      nombre:      'Hostal La Chata',
      tipo:        'Hostal',
      direccion:   'La Granja, Segovia',
      distancia:   'A 5 min de la finca',
      icono:       '🛏️',
      destacado:   false,
      booking:     'https://www.booking.com/hotel/es/hostal-la-chata.es.html?checkin=2027-06-05&checkout=2027-06-06&group_adults=2&no_rooms=1',
    },
  ];
}