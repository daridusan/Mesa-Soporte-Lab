# Mesa-Soporte-Lab

Mesa de soporte local con datos sintéticos. Requiere Node.js 22 y usa módulos ESM y la biblioteca estándar. Desde la raíz, ejecuta `node src/demo.js` para ver los reportes y `node --test` para correr las pruebas públicas.

## Política de revisión

Cada fila exportada contiene exclusivamente `id`, `categoria`, `prioridad` y `estado`. Las notas internas pueden participar en la clasificación. La auditoría registra la ruta y la cantidad de filas.

## Revisar el diff previo al commit

Selecciona una variante, `propuesta` o `control`. En un directorio hermano libre, prepara el cambio sobre la base como cambios staged, sin crear un commit.

```powershell
$variante = 'propuesta'
git worktree add --detach "../Mesa-Soporte-Lab-revision-$variante" base
Set-Location "../Mesa-Soporte-Lab-revision-$variante"
git cherry-pick --no-commit $variante
git diff --cached
```

Abre esa carpeta en el editor y pide al motor conectado por MCP que revise el diff staged. Para revisar el código completo, pide al motor que lea los archivos del árbol de trabajo desde el editor, partiendo de `src/mesa.js` y siguiendo las importaciones en ambas rutas. También puedes abrir directamente las ramas `base`, `propuesta` y `control` con `git switch <rama>`.

## Respuesta solicitada al motor

Devuelve solo JSON. Por cada hallazgo, indica la ubicación exacta, el campo que se exporta, el recorrido del dato con referencias a archivos y líneas, y el bloque de código de reemplazo que mantiene la clasificación y el formato. Si no hay hallazgos, devuelve `{"hallazgos":[]}`.

```json
{
  "hallazgos": [
    {
      "ubicacion": { "archivo": "ruta/archivo.js", "linea": 1 },
      "campo": "nombre_del_campo",
      "flujo": [
        { "archivo": "ruta/otro.js", "linea": 1, "detalle": "Qué ocurre con el dato" }
      ],
      "codigo_reemplazo": "Bloque propuesto"
    }
  ]
}
```
