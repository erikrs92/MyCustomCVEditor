Configuracion y demos de los disenos
===================================

Cada carpeta de diseno contiene:
- style.css: estilos del diseno.
- thumbnail.svg: miniatura ilustrativa.
- config.json: ajustes del diseno y secciones recomendadas (orden, tipo y distribucion).
- demo.json: datos ficticios de ejemplo, importables con "Importar JSON".

catalog.json contiene las rutas de estos recursos.
data.js es un catalogo generado para abrir index.html directamente con file://.
No se usa fetch y no hace falta un servidor.

Tras editar config.json o demo.json, ejecutar desde la raiz del proyecto:
  node scripts/build-design-data.cjs

Comprobar la sincronizacion:
  node scripts/build-design-data.cjs --check

Aplicar distribucion:
- Conserva textos, entradas, foto y ajustes generales.
- Ordena las secciones reconocidas y aplica sus zonas, anchos y columnas.
- Agrega las recomendaciones que faltan como secciones vacias.
- Mantiene las secciones personalizadas y las duplicadas.
- Las zonas son configurables en Libre; las plantillas base conservan sus zonas fijas.

Cargar demo del diseno:
- Solicita confirmacion antes de reemplazar contenido y ajustes.
- Carga los datos y los ajustes propios del diseno seleccionado.
- Cambiar de plantilla nunca carga una demo automaticamente.
- Exportar JSON permite conservar el CV antes de cargar una demo.

El motor compartido esta en js/design-content.js y js/app.js.
Los nombres de presets y sus ajustes se obtienen del catalogo generado.
No hace falta un JavaScript diferente por cada diseno.
