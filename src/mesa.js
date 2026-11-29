import { normalizarHistorico, normalizarNuevo } from './normalizar.js';
import { clasificar } from './clasificar.js';
import { exportar } from './exportar.js';
import { auditar } from './auditar.js';

function procesar(tickets, ruta, normalizar) {
  const reporte = tickets.map(normalizar).map(clasificar).map(exportar);
  return { reporte, auditoria: auditar(ruta, reporte.length) };
}

export function importarHistoricos(tickets) {
  return procesar(tickets, 'historicos', normalizarHistorico);
}

export function aceptarNuevos(tickets) {
  return procesar(tickets, 'nuevos', normalizarNuevo);
}
