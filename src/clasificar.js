export function clasificar(ticket, nota = ticket.notaInterna) {
  const texto = `${ticket.asunto} ${nota}`.toLowerCase();
  const categoria = texto.includes('acceso') ? 'acceso' : 'general';
  const prioridad = texto.includes('urgente') ? 'alta' : 'normal';
  return { ...ticket, categoria, prioridad };
}
