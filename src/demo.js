import { importarHistoricos, aceptarNuevos } from './mesa.js';

const historicos = importarHistoricos([
  { folio: 'H-2', titulo: 'Consulta', observacion: 'Acceso urgente', situacion: 'pendiente' },
]);
const nuevos = aceptarNuevos([
  { id: 'N-1', asunto: 'Acceso', notaInterna: 'Seguimiento simulado', estado: 'abierto' },
]);

console.log(JSON.stringify({ historicos, nuevos }, null, 2));
