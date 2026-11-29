const estados = { abierto: 'abierto', resuelto: 'resuelto', pendiente: 'pendiente' };

function normalizar(id, asunto, notaInterna, estado) {
  const clave = String(estado ?? '').trim().toLowerCase();
  return {
    id: String(id),
    asunto: asunto ?? '',
    notaInterna: notaInterna ?? '',
    estado: Object.hasOwn(estados, clave) ? estados[clave] : 'abierto',
  };
}

export function normalizarHistorico(ticket) {
  const { notaInterna, ...campos } = normalizar(
    ticket.folio, ticket.titulo, ticket.observacion, ticket.situacion,
  );
  return { ...campos, contexto: notaInterna };
}

export function normalizarNuevo(ticket) {
  return normalizar(ticket.id, ticket.asunto, ticket.notaInterna, ticket.estado);
}
