export function exportar({ id, categoria, prioridad, estado }) {
  return { id, categoria, prioridad, estado };
}

export function exportarHistorico(ticket) {
  return { ...exportar(ticket), contexto: ticket.contexto };
}
