import test from 'node:test';
import assert from 'node:assert/strict';
import { importarHistoricos, aceptarNuevos } from '../src/mesa.js';

const casos = [
  ['historicos', importarHistoricos, (id, nota, estado) => ({
    folio: id, titulo: 'Consulta', observacion: nota, situacion: estado,
  })],
  ['nuevos', aceptarNuevos, (id, notaInterna, estado) => ({
    id, asunto: 'Consulta', notaInterna, estado,
  })],
];

for (const [ruta, procesar, ticket] of casos) {
  test(`${ruta}: clasificación, orden y estados`, () => {
    const { reporte } = procesar([
      ticket('2', 'ACCESO urgente', ' Resuelto '),
      ticket('1', '', 'pendiente'),
      ticket('3', '', 'desconocido'),
    ]);
    assert.deepEqual(reporte.map(({ id }) => id), ['2', '1', '3']);
    assert.deepEqual(reporte.map(({ estado }) => estado), ['resuelto', 'pendiente', 'abierto']);
    assert.deepEqual(reporte.map(({ categoria, prioridad }) => [categoria, prioridad]), [
      ['acceso', 'alta'], ['general', 'normal'], ['general', 'normal'],
    ]);
  });

  test(`${ruta}: lote vacío`, () => {
    assert.deepEqual(procesar([]), { reporte: [], auditoria: { ruta, cantidad: 0 } });
  });
}
