import { EVENTO_BODA } from '../data/boda-event.data';

/** 2027-06-05T12:45:00+02:00 → 20270605T104500Z (UTC: no depende de la zona del navegador). */
const aUtc = (iso: string): string =>
  new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');

export function urlGoogleCalendar(urlWeb: string): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: EVENTO_BODA.titulo,
    dates: `${aUtc(EVENTO_BODA.inicio)}/${aUtc(EVENTO_BODA.fin)}`,
    ctz: EVENTO_BODA.zonaHoraria,
    details: `${EVENTO_BODA.descripcion} ${urlWeb}`,
    location: `${EVENTO_BODA.lugar}, ${EVENTO_BODA.direccion}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
