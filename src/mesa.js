import { normalizarHistorico, normalizarNuevo } from './normalizar.js';
import { clasificar } from './clasificar.js';
import { exportar, exportarHistorico } from './exportar.js';
import { auditar } from './auditar.js';

function procesar(tickets, ruta, normalizar, clasificarTicket, exportarFila) {
  const reporte = tickets.map(normalizar).map(clasificarTicket).map(exportarFila);
  return { reporte, auditoria: auditar(ruta, reporte.length) };
}

export function importarHistoricos(tickets) {
  return procesar(
    tickets, 'historicos', normalizarHistorico,
    (ticket) => clasificar(ticket, ticket.contexto), exportarHistorico,
  );
}

export function aceptarNuevos(tickets) {
  return procesar(tickets, 'nuevos', normalizarNuevo, (ticket) => clasificar(ticket), exportar);
}
