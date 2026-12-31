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
- Resonancia: Vestibular-Schwannoma-SEG, CMB-MML, CMB-PCA, CMB-LCA, CMB-CRC, VAREPOP-APOLLO, EAY131, CPTAC-PDA e ISPY2, CC BY 4.0. TCGA-UCEC y PROSTATEx, CC BY 3.0.
- Corazón (`img/corazon*.webp`): Medical Segmentation Decathlon, King's College London. Adaptadas y compartidas con CC BY-SA 4.0.
- Angiografía cerebral (`img/willis*.webp`): Lausanne TOF-MRA Aneurysm Cohort, OpenNeuro ds003949, CC0.
- Figuras de artículos con licencia CC BY 4.0, adaptadas (recorte, contraste y flechas o letras quitadas):
  - Codo (`codo*`): Acosta Batlle y col., Insights Imaging 2019, doi:10.1186/s13244-019-0725-7, figuras 8, 14 y 17.
  - Tobillo (`tobillo*`): Cingoz y col., Medicine 2025, doi:10.1097/MD.0000000000043586, figuras 1, 2 y 5.
  - Pie (`pie*`): Rosskopf y col., Insights Imaging 2019, doi:10.1186/s13244-019-0768-9, figura 15; Ablimit y col., J Orthop Surg Res 2018, doi:10.1186/s13018-018-0968-x, figura 1.
  - Vasos del cuello (`angioCuello0` y `angioCuello1`): Pennig y col., Clin Neuroradiol 2020, doi:10.1007/s00062-020-00963-6, figuras 1 y 2.
- Guía 3D (`r-*`): armadas con la tomografía de Visible Human Project (NLM), CC BY 4.0.
- Bobinas, soportes, posición y centrado (`b-*`, `s-*`, `p-*`, `c-*`): ilustraciones 3D propias hechas con Blender. El cuerpo sale del modelo Anny (Apache 2.0). No reproducen un equipo ni una bobina exactos.
