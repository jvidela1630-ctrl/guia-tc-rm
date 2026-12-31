/* Cómo planear cada estudio. PLAN: plantilla -> [plano, cómo se angula, cobertura].
   Las imágenes y las líneas están en localizadores.js, en el mismo orden de planos. */
const PLAN={
cerebro:[
 ["Axial","En el sagital, paralelo a la línea que une rodilla y rodete del cuerpo calloso (equivale a la línea comisural). En el coronal, perpendicular a la línea media, igualando ambos lóbulos temporales.","Del foramen magno a la convexidad."],
 ["Coronal","En el sagital, perpendicular a los axiales. En el axial, perpendicular a la cisura interhemisférica.","Del polo frontal al occipital."],
 ["Sagital","En el axial y el coronal, paralelo a la cisura interhemisférica. El corte central pasa por la línea media y muestra el acueducto y la hipófisis.","De un lóbulo temporal al otro."]],
cerebroTC:[
 ["Axial","En el escanograma lateral, paralelo a la línea que va del reborde supraorbitario al borde posterior del foramen magno. Bajá el mentón o incliná el gantry; si adquirís helicoidal, corregí el plano en la reconstrucción.","De C1 al vértex."],
 ["Coronal","Perpendicular a los axiales y a la cisura interhemisférica.","Del polo frontal al occipital."],
 ["Sagital","Paralelo a la cisura interhemisférica.","De un lóbulo temporal al otro."]],
hipocampo:[
 ["Coronal","Ubicá un sagital que muestre el hipocampo a lo largo y angulá perpendicular a su eje mayor. En el axial, perpendicular a la línea media.","De la punta temporal al rodete del cuerpo calloso."],
 ["Axial","En el sagital, paralelo al eje mayor del hipocampo. En el coronal, simétrico.","Todo el lóbulo temporal, o el encéfalo completo."],
 ["Sagital","Paralelo a la cisura interhemisférica. El volumen isotrópico se reconstruye en los tres planos.","Encéfalo completo."]],
selar:[
 ["Coronal","En el sagital medio, perpendicular al piso de la silla turca o paralelo al tallo hipofisario. En el axial, perpendicular a la línea media.","Del ápex orbitario al dorso selar."],
 ["Sagital","Paralelo a la línea media, con el corte central por el tallo hipofisario.","De un seno cavernoso al otro."],
 ["Axial","Paralelo al piso de la silla. Es opcional en la mayoría de los protocolos.","Silla turca completa."]],
oido:[
 ["Axial","En el coronal, paralelo a la línea que une ambos conductos auditivos internos. En el sagital, paralelo al piso de la fosa anterior.","Del borde superior del peñasco a la punta mastoidea."],
 ["Coronal","En el axial, paralelo a la línea que une ambos conductos. En el sagital, paralelo al tronco encefálico.","De la cóclea a los canales semicirculares posteriores."],
 ["Sagital","Oblicuo, perpendicular al eje del conducto de cada lado: muestra los cuatro nervios en corte.","Un bloque por oído."]],
orbita:[
 ["Axial","Paralelo al nervio óptico en un sagital que pase por la órbita. En el coronal, a la línea que une ambos globos.","Del techo al piso de la órbita."],
 ["Coronal","En el axial, perpendicular a la línea media, con ambos globos simétricos.","De los párpados al dorso selar."],
 ["Sagital","Oblicuo, paralelo a cada nervio óptico sobre el axial.","Un bloque por órbita."]],
senos:[
 ["Axial","Paralelo al paladar duro en el sagital. En el coronal, simétrico.","Del seno frontal a los dientes superiores."],
 ["Coronal","Perpendicular al paladar duro. Muestra el complejo ostiomeatal.","De la pared anterior del seno frontal al seno esfenoidal."],
 ["Sagital","Paralelo al tabique nasal.","De una pared externa del seno maxilar a la otra."]],
atm:[
 ["Sagital","Oblicuo: en el axial, perpendicular al eje mayor de cada cóndilo. Hacé un bloque por lado, con boca cerrada y con boca abierta.","Todo el cóndilo, del borde medial al lateral."],
 ["Coronal","Oblicuo: en el axial, paralelo al eje mayor de cada cóndilo.","Del conducto auditivo a la eminencia articular."],
 ["Axial","Se usa como localizador para angular los otros dos.","Ambos cóndilos."]],
cuello:[
 ["Axial","En el sagital, paralelo al cuerpo de la mandíbula; para laringe, paralelo a las cuerdas vocales.","De la base del cráneo a la horquilla esternal."],
 ["Coronal","En el sagital, paralelo a la vía aérea. En el axial, perpendicular a la línea media.","De la mandíbula a las apófisis espinosas."],
 ["Sagital","Paralelo a la línea media, con el corte central en la tráquea.","Ambas cadenas yugulares."]],
plexo:[
 ["Coronal","En el sagital, paralelo a los cuerpos de C5 a T1. Incluí ambas axilas para comparar.","De los cuerpos vertebrales al canal posterior."],
 ["Sagital","Paralelo a la médula, sobre el lado afectado.","Del canal medular a la axila."],
 ["Axial","Paralelo a los discos.","De C4 a T2."]],
cervical:[
 ["Sagital","En el coronal, paralelo a la columna. En el axial, paralelo a la línea que une cuerpo y apófisis espinosa.","De un agujero de conjunción al otro; del foramen magno a T1."],
 ["Axial","En el sagital, paralelo a cada disco. En bloque continuo, usá la angulación media.","De C3 a T1."],
 ["Coronal","Paralelo a los cuerpos vertebrales. Opcional en resonancia, habitual como reconstrucción en tomografía.","De los cuerpos a las láminas."]],
dorsal:[
 ["Sagital","En el coronal, paralelo a la columna; si hay escoliosis, seguí el segmento más afectado.","De C7 a L1, con ambos agujeros de conjunción."],
 ["Axial","En el sagital, paralelo a cada disco o al nivel de la lesión.","Los niveles patológicos o un bloque continuo."],
 ["Coronal","Paralelo al eje de los cuerpos. Útil en escoliosis y trauma.","De los cuerpos a las láminas."]],
lumbar:[
 ["Sagital","En el coronal, paralelo a la columna. En el axial, paralelo a la línea entre cuerpo y apófisis espinosa.","De T12 a S2, de pedículo a pedículo o más."],
 ["Axial","En el sagital, un bloque por disco, paralelo a sus platillos. L5-S1 es el más angulado.","De L3 a S1 como mínimo; tres cortes o más por disco."],
 ["Coronal","Paralelo a los cuerpos de L2 a L4. Opcional: escoliosis, raíces o reconstrucción en tomografía.","De los cuerpos a las láminas."]],
columna:[
 ["Sagital","En el coronal, paralelo a cada segmento. Superponé las estaciones al menos una vértebra.","Del foramen magno al sacro en 2 o 3 estaciones."],
 ["Axial","Paralelo a los platillos, solo en los niveles con lesión o compresión.","Desde un nivel sano por encima hasta uno por debajo."],
 ["Coronal","Paralelo al eje mayor de la columna. Opcional.","Cuerpos y arcos posteriores."]],
sacro:[
 ["Coronal","Oblicuo: en el sagital, paralelo al eje mayor de S1 a S3.","De la cara anterior a la posterior del sacro."],
 ["Axial","Oblicuo: en el sagital, perpendicular al coronal oblicuo.","Ambas articulaciones, de arriba abajo."],
 ["Sagital","Paralelo a la línea media. Se usa como localizador para angular los otros planos.","Sacro completo."]],
torax:[
 ["Axial","Perpendicular al eje del cuerpo.","De los vértices a los ángulos costofrénicos."],
 ["Coronal","Paralelo al plano de la mesa. Para la vía aérea, seguí la inclinación de la tráquea en el sagital.","Del esternón a la pared posterior."],
 ["Sagital","Paralelo a la columna y a la línea media.","De una pared lateral a la otra."]],
corazon:[
 ["Dos cámaras","Sobre el axial, una línea del centro de la válvula mitral al ápex del ventrículo izquierdo.","Un corte de 6 a 8 mm. Muestra ventrículo y aurícula izquierdos."],
 ["Cuatro cámaras","Sobre el dos cámaras, del centro de la mitral al ápex. Sobre un eje corto medio, del ángulo inferior del ventrículo derecho a la pared lateral, por el centro del ventrículo izquierdo.","Un corte de 6 a 8 mm. Muestra las cuatro cavidades."],
 ["Eje corto","Perpendicular al eje largo del ventrículo izquierdo, en dos y en cuatro cámaras. Es paralelo al plano de la válvula mitral.","De la mitral al ápex, con todo el ventrículo: 10 a 12 cortes de 8 mm con 2 mm de separación."],
 ["Tres cámaras","Sobre un eje corto basal, una línea que pase por la salida aórtica y la pared inferolateral.","Un corte de 6 a 8 mm. Muestra la raíz aórtica, la mitral y el ventrículo izquierdo."]],
mama:[
 ["Axial","Un solo bloque para ambas mamas. En el sagital, perpendicular a la pared torácica.","De la axila al surco submamario."],
 ["Sagital","Un bloque por mama, perpendicular al músculo pectoral.","De la cara interna a la externa, con la cola axilar."],
 ["Coronal","Paralelo a la pared torácica.","Del pezón al pectoral."]],
abdomen:[
 ["Axial","Perpendicular al eje del cuerpo, con la mesa como referencia.","Todo el órgano pedido, con margen por la apnea."],
 ["Coronal","Paralelo a la mesa. Para riñones, paralelo a su eje mayor en el sagital.","De la pared anterior a la columna."],
 ["Sagital","Paralelo a la línea media.","De un flanco al otro."]],
colangio:[
 ["Coronal","Oblicuo: en el axial, paralelo a la cabeza del páncreas y al colédoco. Los bloques gruesos giran en abanico, unos 15° cada uno, con centro en el colédoco.","Vía biliar, vesícula y conducto pancreático."],
 ["Axial","Perpendicular al eje del cuerpo.","De la cúpula hepática a la papila."],
 ["Sagital","Paralelo a la línea media. Opcional, para el colédoco distal.","Cabeza del páncreas y colédoco."]],
pelvisF:[
 ["Sagital","Paralelo a la línea media. Es la primera serie: con ella se angulan las demás.","De una pared pélvica a la otra."],
 ["Axial","El general va perpendicular al cuerpo. El oblicuo va perpendicular al eje del útero o del cuello uterino, según la lesión.","Del fondo uterino al introito."],
 ["Coronal","Oblicuo: paralelo al eje mayor del útero en el sagital.","Útero y ambos anexos."]],
prostata:[
 ["Axial","En el sagital, perpendicular a la interfase entre próstata y recto, o axial recto. Usá la misma angulación en T2, difusión y dinámica.","De las vesículas seminales al ápex."],
 ["Coronal","Paralelo a la cara posterior de la próstata en el sagital.","De la sínfisis al recto."],
 ["Sagital","Paralelo a la línea media.","Próstata y vesículas seminales."]],
recto:[
 ["Sagital","Paralelo a la línea media. Identificá el tumor antes de angular.","De una pared pélvica a la otra."],
 ["Axial","Oblicuo: en el sagital, perpendicular al segmento de recto que contiene el tumor. Cambia en cada paciente.","Todo el tumor, con 1 cm por encima y por debajo."],
 ["Coronal","Oblicuo: paralelo al canal anal. Clave en los tumores bajos.","Canal anal y elevadores."]],
fistula:[
 ["Axial","Oblicuo: en el sagital, perpendicular al canal anal.","De los elevadores a la piel perineal."],
 ["Coronal","Oblicuo: en el sagital, paralelo al canal anal.","Del cóccix a la uretra."],
 ["Sagital","Paralelo a la línea media. Primera serie, para angular.","Ambas fosas isquioanales."]],
cadera:[
 ["Coronal","En el axial, paralelo a la línea que une ambas cabezas femorales.","Del pubis a los glúteos."],
 ["Axial","Oblicuo: en el coronal, paralelo al eje del cuello femoral del lado afectado. Para ambas caderas, axial recto.","Del techo del acetábulo al trocánter menor."],
 ["Sagital","Paralelo al eje del cuerpo, sobre la cabeza femoral.","Del acetábulo al trocánter mayor."]],
hombro:[
 ["Coronal","Oblicuo: en el axial, paralelo al tendón supraespinoso (o perpendicular a la glena). En el sagital, paralelo a la diáfisis del húmero.","Del subescapular al infraespinoso."],
 ["Sagital","Oblicuo: perpendicular al supraespinoso, paralelo a la glena.","De la cara externa del húmero a la Y escapular."],
 ["Axial","Perpendicular al eje del húmero.","De encima del acromion a debajo de la glena."]],
codo:[
 ["Coronal","En el axial, paralelo a la línea que une ambos epicóndilos. En el sagital, paralelo al húmero.","De la cara anterior al olécranon."],
 ["Sagital","En el axial, perpendicular a la línea entre epicóndilos.","De epicóndilo a epicóndilo."],
 ["Axial","En el coronal, paralelo a la interlínea articular.","De los epicóndilos a la tuberosidad del radio."]],
mano:[
 ["Coronal","En el axial, paralelo a la línea que une las cabezas del segundo al quinto metacarpiano. En el sagital, paralelo a los metacarpianos.","De la palma al dorso, con todos los dedos."],
 ["Axial","En el coronal y en el sagital, perpendicular a los metacarpianos o al dedo afectado.","De la base de los metacarpianos a la punta de los dedos."],
 ["Sagital","En el coronal, paralelo al eje del dedo afectado. En el axial, perpendicular a la línea de las cabezas metacarpianas.","El dedo afectado y sus vecinos."]],
muneca:[
 ["Coronal","En el axial, paralelo a la línea que une el escafoides con el piramidal. En el sagital, paralelo al eje radio, semilunar y tercer metacarpiano.","De los tendones flexores a los extensores."],
 ["Axial","En el coronal, paralelo a la línea articular del radio.","Del radio distal a la base de los metacarpianos."],
 ["Sagital","Paralelo al tercer metacarpiano. Para el escafoides, oblicuo a unos 45° siguiendo su eje mayor.","De la estiloides radial a la cubital."]],
rodilla:[
 ["Sagital","En el axial, perpendicular a la línea que une los cóndilos posteriores. Para el cruzado anterior, angulá unos 10 a 15° siguiendo el ligamento.","De un ligamento colateral al otro."],
 ["Coronal","En el axial, paralelo a la línea que une los bordes posteriores de los cóndilos. En el sagital, paralelo al eje de la tibia.","De la rótula al hueco poplíteo."],
 ["Axial","En el coronal, paralelo a la interlínea articular.","De encima de la rótula a la tuberosidad tibial."]],
tobillo:[
 ["Sagital","En el axial, perpendicular a la línea que une ambos maléolos.","De maléolo a maléolo."],
 ["Coronal","En el axial, paralelo a la línea que une ambos maléolos.","Del astrágalo anterior al tendón de Aquiles."],
 ["Axial","Paralelo a la superficie articular de la tibia. Para los peroneos, oblicuo a 45°.","De la sindesmosis a la planta."]],
pie:[
 ["Eje corto","Perpendicular al eje de los metatarsianos, tanto en el sagital como en el eje largo. Es el plano para el neuroma de Morton.","De las falanges a la base de los metatarsianos."],
 ["Eje largo","En el sagital, paralelo a los metatarsianos. En el eje corto, paralelo a la línea entre el primero y el quinto.","De la planta al dorso."],
 ["Sagital","Paralelo al segundo o tercer metatarsiano, o al dedo afectado.","Del primer al quinto dedo."]],
pierna:[
 ["Axial","Perpendicular al eje mayor del hueso.","Toda la lesión, con margen por encima y por debajo."],
 ["Coronal","Paralelo al hueso. En lesiones anteriores o posteriores conviene más el sagital.","Lesión y la articulación más cercana."],
 ["Sagital","Paralelo al hueso. En lesiones internas o externas conviene más el coronal.","Lesión y la articulación más cercana."]],
willis:[
 ["Axial","En el sagital, bloques casi axiales, perpendiculares a las carótidas internas y a la basilar. En el coronal, simétricos.","Del foramen magno a encima del cuerpo calloso, con 20 a 25 % de superposición entre bloques."],
 ["Coronal","Es una reconstrucción MIP del mismo volumen, perpendicular al axial.","De los sifones carotídeos a las cerebrales posteriores."],
 ["Sagital","Es una reconstrucción MIP, paralela a la línea media. Separá cada carótida.","De una cerebral media a la otra."]],
angioCuello:[
 ["Coronal","En el sagital, paralelo al recorrido de las carótidas, apenas inclinado hacia adelante abajo. En el axial, simétrico.","Del cayado aórtico, adelante, a las arterias vertebrales, atrás."],
 ["Axial","Perpendicular a los vasos del cuello. En resonancia es el TOF de la bifurcación y el T1 con saturación grasa.","De C6 a la base del cráneo; centrado en la bifurcación, entre C3 y C5."],
 ["Sagital","Reconstrucción oblicua siguiendo cada carótida, para abrir la bifurcación.","Una por lado."]]
};
const PLANDE={"tc-cerebro":"cerebroTC","tc-cerebro-cc":"cerebroTC","tc-senos":"senos","tc-macizo":"senos","tc-orbitas":"orbita","tc-oidos":"oido","tc-atm":"atm","tc-cuello":"cuello","tc-torax":"torax","tc-torax-cc":"torax","tc-tacar":"torax","tc-torax-bd":"torax","tc-tep":"torax","tc-aorta-tor":"torax","tc-aorta-abd":"abdomen","tc-angio-cuello":"angioCuello","tc-angio-cerebro":"cerebroTC","tc-veno-cerebro":"cerebroTC","tc-mmii":"pierna","tc-abdomen":"abdomen","tc-abdomen-sc":"abdomen","tc-litiasis":"abdomen","tc-uro":"abdomen","tc-higado":"abdomen","tc-pancreas":"abdomen","tc-suprarrenal":"abdomen","tc-entero":"abdomen","tc-politrauma":"torax","tc-cervical":"cervical","tc-dorsal":"dorsal","tc-lumbar":"lumbar","tc-hombro":"hombro","tc-codo":"codo","tc-muneca":"muneca","tc-pelvis":"cadera","tc-rodilla":"rodilla","tc-tobillo":"tobillo","rm-cerebro":"cerebro","rm-acv":"cerebro","rm-em":"cerebro","rm-tumor":"cerebro","rm-epilepsia":"hipocampo","rm-hipofisis":"selar","rm-cai":"oido","rm-orbitas":"orbita","rm-atm":"atm","rm-tof":"willis","rm-veno":"cerebro","rm-angio-cuello":"angioCuello","rm-cuello":"cuello","rm-plexo":"plexo","rm-cervical":"cervical","rm-dorsal":"dorsal","rm-lumbar":"lumbar","rm-lumbar-gd":"lumbar","rm-columna-total":"columna","rm-sacroiliacas":"sacro","rm-hombro":"hombro","rm-codo":"codo","rm-muneca":"muneca","rm-mano":"mano","rm-cadera":"cadera","rm-pelvis-osea":"cadera","rm-rodilla":"rodilla","rm-tobillo":"tobillo","rm-pie":"pie","rm-masa":"pierna","rm-higado":"abdomen","rm-colangio":"colangio","rm-rinon":"abdomen","rm-entero":"abdomen","rm-pelvis-fem":"pelvisF","rm-prostata":"prostata","rm-recto":"recto","rm-fistula":"fistula","rm-mama":"mama","rm-corazon":"corazon","tc-coronarias":"torax"};
const COLORES={Axial:"#4fd8ff",Coronal:"#6df0a8",Sagital:"#ff86d0","Dos cámaras":"#4fd8ff","Cuatro cámaras":"#6df0a8","Eje corto":"#ff86d0","Tres cámaras":"#ffb05c","Eje largo":"#6df0a8"};
const locDe=id=>{const k=PLANDE[id];return LOCS[id.startsWith("tc-")&&LOCS[k+"TC"]?k+"TC":LOCS[k]?k:k+"TC"]};
// Ubica cada número al lado de su punto, sin tapar otros puntos ni salirse de la imagen
function chapas(e){const h=[];return e.map(([x,y],i)=>{let m=1e9,b;for(const d of [11,15,20])for(let k=0;k<12;k++){const a=k*Math.PI/6,u=x+d*Math.cos(a),w=y+d*Math.sin(a);let c=d*.4+(x<100?Math.cos(a):-Math.cos(a));if(u<7||u>193||w<7||w>186)c+=99;for(const [p,q] of h){const z=Math.hypot(u-p,w-q);if(z<12)c+=60}e.forEach(([p,q],j)=>{if(j!==i&&Math.hypot(u-p,w-q)<8)c+=40});if(c<m){m=c;b=[u,w]}}h.push(b);return [x,y,+b[0].toFixed(1),+b[1].toFixed(1)]})}
const leyenda=v=>`<ol class="ley">${v.e.map(q=>`<li>${q[2]}</li>`).join("")}</ol>`;
function esquema(v,lineas,color,caja,cortes,refs){
  const l=!cortes?"":(lineas||[]).map(([,x,y,a,n,s,g])=>`<g transform="rotate(${a} ${x} ${y})"><rect x="${x-g/2}" y="${y-(n-1)*s/2}" width="${g}" height="${(n-1)*s}" fill="${color}" fill-opacity=".07"/>${[...Array(n)].map((_,i)=>{const m=i===Math.floor((n-1)/2);return `<path d="M${x-g/2} ${(y+(i-(n-1)/2)*s).toFixed(1)}h${g}" stroke="${color}" stroke-width="${m?1.9:.6}" stroke-opacity="${m?1:.75}"/>`}).join("")}</g>`).join("");
  const b=caja?`<rect x="4" y="${caja[0]}" width="192" height="${caja[1]-caja[0]}" fill="${color}" fill-opacity=".12" stroke="${color}" stroke-width="1.6"/><path d="M188 ${caja[0]+8}V${caja[1]-8}M184 ${caja[1]-13}l4 5 4-5" fill="none" stroke="${color}" stroke-width="1.6"/>`:"";
  const r=refs&&v.e?chapas(v.e).map(([x,y,u,w],i)=>`<path d="M${u} ${w}L${x} ${y}" stroke="#ffe27a" stroke-width=".9"/><circle cx="${x}" cy="${y}" r="1.5" fill="#ffe27a" stroke="#04070c" stroke-width=".5"/><circle cx="${u}" cy="${w}" r="5.4" fill="#ffe27a" stroke="#04070c" stroke-width=".8"/><text x="${u}" y="${w+2.8}" text-anchor="middle" font-size="8" font-weight="700" fill="#04070c">${i+1}</text>`).join(""):"";
  const o=v.o?`<g fill="#ff9d4d" font-size="7.5" font-weight="700" stroke="#04070c" stroke-width="2.4" paint-order="stroke"><text x="3" y="197">${v.o[0]}</text><text x="197" y="197" text-anchor="end">${v.o[1]}</text></g>`:"";
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${v.n}${refs&&v.e?": "+v.e.map(q=>q[2]).join(", "):""}"><rect width="200" height="200" fill="#000"/><image href="img/${v.f}.webp" width="200" height="200" preserveAspectRatio="none"/>${l}${b}${r}${o}</svg>`;
}
