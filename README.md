# Guía TC y RM

Guía rápida de tomografía (Toshiba Alexion 16) y resonancia (Siemens MAGNETOM Sempra 1,5 T) para el teléfono. Se instala desde el navegador y funciona sin conexión.

- `datos.js`: estudios, contraste y seguridad.
- `planos.js`: esquemas de localizadores y angulaciones.
- `app.js` e `index.html`: pantallas y estilo.
- `sw.js`: copia sin conexión. Al cambiar archivos, subir el número de `V`.

Material de consulta con valores orientativos. No reemplaza los protocolos del servicio ni la indicación médica.

## Imágenes

`img/` contiene recortes de estudios reales de colecciones abiertas, sin datos personales. Se les cambió el tamaño y el contraste; las líneas y los nombres los agrega la app (`localizadores.js`).

- Tomografía: Visible Human Project (NLM), EAY131 y CPTAC-CM, de NCI Imaging Data Commons, CC BY 4.0.
- Resonancia: Vestibular-Schwannoma-SEG, CMB-MML, CMB-PCA, EAY131, CPTAC-PDA e ISPY2, CC BY 4.0. TCGA-UCEC y PROSTATEx, CC BY 3.0.
- Corazón (`img/corazon*.webp`): Medical Segmentation Decathlon, King's College London. Adaptadas y compartidas con CC BY-SA 4.0.
- Angiografía cerebral (`img/willis*.webp`): Lausanne TOF-MRA Aneurysm Cohort, OpenNeuro ds003949, CC0.
