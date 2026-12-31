// Bobinas, soportes, posición del paciente y centrado. Las imágenes son ilustraciones 3D propias (img/b-, s-, p- y c-).
const BOBINAS={
 cabeza:["Cabeza y cuello (Head/Neck 10 o 16)","Los hombros tienen que tocar la parte de abajo. Fijá la cabeza con almohadillas a los costados."],
 columna:["Columna (Spine 18)","Va apoyada en la mesa, debajo del paciente. Activá solo los grupos que quedan en la zona a estudiar."],
 body:["Body (Body 6 o 13)","Va por encima, sujeta con cintas y sin aplastar. El cable sale hacia los pies, nunca por encima de la cabeza."],
 hombro:["Hombro (Shoulder 6, chica o grande)","El hombro entra en la cazoleta. En personas delgadas, usá la posición más cercana al centro de la mesa."],
 muneca:["Muñeca (Wrist 8)","Cerrá la tapa hasta oír que encaja: si queda abierta no funciona bien. Acomodala lo más al centro posible."],
 rodilla:["Rodilla (Extremity 12)","Se corre de costado sobre su base para acercarla al centro del imán."],
 pie:["Pie y tobillo (Foot/Ankle 10)","El talón apoya en su almohadilla y la pierna sobre un cojín. Se puede inclinar un poco para que esté más cómodo."],
 flex:["Flex chica y grande","Envuelve la zona y se sujeta con cinta. No la dobles de más ni dejes el cable colgando."],
 mama:["Mama (Breast 4)","Paciente boca abajo, con las mamas dentro de los huecos, sin pliegues y sin que toquen los bordes."]};
const SOPORTES={
 axial:["Cabezal axial","Es el de uso habitual para cabeza y cuello. Se engancha en la punta de la mesa y lleva almohadilla y cinta."],
 coronal:["Cabezal coronal","Solo si piden coronal directo, boca abajo y con el mentón apoyado. Con la serie fina de 1 mm, el coronal se arma en MPR y no hace falta."],
 almohada:["Apoyacabeza plano","Para estudios del tronco, con la cabeza cómoda y fuera del rango."],
 brazos:["Apoyabrazos","Sostiene los brazos por encima de la cabeza, fuera del haz. Si duele un hombro, subí solo el otro."],
 cuna:["Cuña para las rodillas","Afloja la espalda y apoya la zona lumbar en la mesa. Ayuda a que no se mueva."],
 tabla:["Tabla, collar e inmovilizadores","No se retiran hasta que el médico descarte lesión. Sacá del rango hebillas y metales."],
 cojin:["Almohadilla y cintas","Levantan y sujetan el brazo o la pierna para que quede en el centro del equipo."],
 pie:["Apoyo para el pie","Mantiene el tobillo a 90° y evita que el pie rote."]};
// id: [bobinas o soportes, imagen de posición, imagen de centrado, aclaración]
const POS={};
{const p=(ids,b,pos,cen,nota)=>ids.split(" ").forEach(i=>POS[i]={b:b.split(" "),p:pos,c:cen||pos,nota});
const T="La imagen va sin la tapa de la bobina para que se vea el punto.", B="La imagen va sin la bobina de adelante para que se vea el punto.";
p("rm-cerebro rm-acv rm-em rm-tumor rm-epilepsia rm-hipofisis rm-cai rm-orbitas rm-atm rm-tof rm-veno","cabeza","cabeza",0,T);
p("rm-angio-cuello","cabeza body","cuellobody","cuello","La imagen va sin la tapa ni la bobina de adelante para que se vea el punto.");p("rm-cuello","cabeza","cuello",0,T);
p("rm-plexo","cabeza body","plexo",0,"La imagen va sin la tapa ni la bobina de adelante para que se vea el punto.");p("rm-cervical","cabeza columna","cervical",0,T);
p("rm-dorsal","columna","dorsal");p("rm-lumbar rm-lumbar-gd","columna","lumbar");p("rm-columna-total","cabeza columna","coltotal",0,T);
p("rm-sacroiliacas","columna body","eias",0,B);p("rm-hombro","hombro flex","hombro");p("rm-codo","flex","codo");p("rm-muneca","muneca flex","muneca");p("rm-mano","muneca flex","mano");
p("rm-cadera","columna body","troc",0,B);p("rm-pelvis-osea rm-pelvis-fem","columna body","pelvis",0,B);p("rm-rodilla","rodilla flex","rodilla");p("rm-tobillo","pie flex","tobillo");p("rm-pie","pie flex","pie");
p("rm-masa","flex body","masa",0,"Ejemplo con una lesión en el muslo.");p("rm-higado rm-colangio","columna body","xifoides",0,B);p("rm-rinon","columna body","xifombligo",0,B);p("rm-entero","columna body","crestas",0,B);
p("rm-prostata rm-recto rm-fistula","columna body","pubis",0,B);p("rm-mama","mama","mama");p("rm-corazon","columna body","corazon",0,"La imagen va sin la bobina de adelante para que se vean el punto y los electrodos del ECG.");
p("tc-cerebro tc-cerebro-cc tc-oidos tc-angio-cerebro tc-veno-cerebro","axial","ctcae");p("tc-macizo","axial coronal","ctcae");p("tc-senos tc-orbitas","axial coronal","ctocular");p("tc-atm","axial","ctatm");
p("tc-cuello tc-angio-cuello","axial","ctcuello");p("tc-cervical","axial","ctcervical");
p("tc-torax tc-torax-cc tc-tacar tc-torax-bd tc-tep tc-aorta-tor","almohada brazos","cttorax");
p("tc-aorta-abd tc-abdomen tc-abdomen-sc tc-litiasis tc-uro tc-higado tc-pancreas tc-suprarrenal tc-entero","almohada brazos cuna","ctabdomen");
p("tc-politrauma","tabla","ctpoli",0,"Ejemplo del primer tramo, cabeza y cuello, con los brazos al costado.");p("tc-dorsal","almohada brazos cuna","ctdorsal");p("tc-lumbar","almohada brazos cuna","ctlumbar");
p("tc-hombro","almohada cojin","cthombro");p("tc-codo","cojin","ctcodo");p("tc-muneca","cojin","ctmuneca");p("tc-pelvis","almohada brazos","ctpelvis");
p("tc-mmii","almohada cojin","ctmmii");p("tc-rodilla","almohada cojin","ctrodilla");p("tc-tobillo","almohada pie","cttobillo");}
