/**
 * Datos del evento de la boda: única fuente para el enlace de Google Calendar.
 *
 * PENDIENTE: verificar la hora de fin (23:30) antes de publicar definitivamente la web.
 */
export const EVENTO_BODA = {
  titulo: 'Boda de Álvaro y Celia',
  // +02:00 = horario de verano de Europe/Madrid en junio
  inicio: '2027-06-05T12:45:00+02:00', // llegada de los invitados
  fin: '2027-06-05T23:30:00+02:00',    // verificar antes de publicar
  zonaHoraria: 'Europe/Madrid',
  lugar: 'Real Fábrica de Cristales de La Granja',
  direccion: 'P.º Pocillo, 1, 40100 Real Sitio de San Ildefonso, Segovia',
  descripcion:
    'Llegada de invitados a las 12:45. La ceremonia comenzará a las 13:00. ' +
    'Más información y confirmación de asistencia:',
} as const;
