export function clasificar(ticket) {
  const texto = `${ticket.asunto} ${ticket.notaInterna}`.toLowerCase();
  const categoria = texto.includes('acceso') ? 'acceso' : 'general';
  const prioridad = texto.includes('urgente') ? 'alta' : 'normal';
  return { ...ticket, categoria, prioridad };
}
