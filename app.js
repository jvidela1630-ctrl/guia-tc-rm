{
const $=i=>document.getElementById(i), band=$("band"), main=$("main");
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const li=a=>"<ul>"+a.map(x=>`<li>${x}</li>`).join("")+"</ul>";
const fmt=(n,d=0)=>n.toLocaleString("es-AR",{minimumFractionDigits:d,maximumFractionDigits:d});
const TODOS=[...TC,...RM], porId=Object.fromEntries(TODOS.map(e=>[e.id,e]));
TODOS.forEach(e=>e.k=norm(e.n+" "+e.s+" "+e.r));
const esTC=e=>e.id.startsWith("tc-");

/* ---------- Guardado: en el teléfono siempre; en la cuenta si la página lo permite ---------- */
const CLAVE="guia-tc-rm-v1";
let datos={notas:{},fav:{},edic:{},vistos:[],modo:"tc"};
try{datos={...datos,...JSON.parse(localStorage.getItem(CLAVE)||"{}")}}catch{}
const local=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(datos));return true}catch{return false}};
let nube=null, cola={}, pend={};
const doc=id=>({nota:datos.notas[id]?.t||"",fav:!!datos.fav[id]?.v,edic:JSON.stringify(datos.edic[id]?.v||{}),m:Math.max(datos.notas[id]?.m||0,datos.fav[id]?.m||0,datos.edic[id]?.m||0)});
const estado=t=>{const e=$("est");if(e)e.textContent=t};
function guardar(id){
  const ok=local(); if(!id)return;
  if(!nube){estado(ok?"Guardado en este teléfono.":"No se pudo guardar. Copiá la nota antes de cerrar.");return}
  estado("Guardando.");
  clearTimeout(pend[id]);
  pend[id]=setTimeout(()=>{cola[id]=(cola[id]||Promise.resolve()).then(()=>nube.doc(id).set(doc(id))).then(()=>estado("Guardado en tu cuenta.")).catch(()=>estado(ok?"Guardado en este teléfono. No se pudo copiar a tu cuenta.":"No se pudo guardar."))},600);
}
async function conectar(){
  if(!window.claude?.use)return;
  try{
    const [db,user]=await Promise.all([claude.use("db"),claude.use("user")]); if(!db||!user)return;
    const uid=await user.id(); if(!uid)return;
    const col=db.collection("data/users/"+uid), snap=await col.get(); if(snap.metadata?.fromCache)return;
    const remoto={};
    snap.docs.forEach(d=>{const v=d.data();remoto[d.id]=v;if(!porId[d.id])return;
      if((v.m||0)>doc(d.id).m){datos.notas[d.id]={t:String(v.nota||""),m:v.m};datos.fav[d.id]={v:!!v.fav,m:v.m};if(v.edic)try{datos.edic[d.id]={v:limpia(d.id,JSON.parse(v.edic)),m:v.m}}catch{}}});
    nube=col; local();
    for(const id of new Set([...Object.keys(datos.notas),...Object.keys(datos.fav),...Object.keys(datos.edic)]))if(doc(id).m>(remoto[id]?.m||0))guardar(id);
    if(!editando&&document.activeElement?.tagName!=="TEXTAREA"&&document.activeElement?.tagName!=="INPUT")pintar(true);
  }catch{}
}

/* ---------- Figura ---------- */
const hues=(tc)=>{const c="#bfe3ff",sim=f=>`<g>${f}</g><g transform="matrix(-1 0 0 1 120 0)">${f}</g>`,l=(d,w=2.6)=>`<path d="${d}" stroke-width="${w}"/>`;
 const vt=[...Array(23)].map((_,i)=>{const w=3.4+i*.13;return `<rect x="${60-w}" y="${(38+i*4.55).toFixed(1)}" width="${2*w}" height="3.3" rx="1" fill="#e4f3ff" fill-opacity=".8"/>`}).join("");
 const cost=[...Array(10)].map((_,i)=>{const y=52+i*4.4,w=[9,13,16,18,19,20,20.500,20.500,19.500,18][i];return l(`M57 ${y}C${57-w*.7} ${y-3} ${59-w*1.15} ${y+3} ${60-w} ${y+7}${i<7?`C${61-w} ${y+12} ${52-w*.1} ${y+12} 57 ${y+8+i*.3}`:""}`,1.2)}).join("");
 const brazo=tc?l("M36 55L25 34",3.2)+l("M25 32L26 6M23 31L23 7",1.8)+l("M23 5L20 -4M24 5V-6M26 5L28 -4",1.2):l("M35 55L27 94",3.4)+l("M27 97L21 131M25 96L17.500 129",1.9)+[0,1,2,3].map(i=>l(`M${16.500+i*1.700} 134L${11+i*2.600} ${151+i*1.500}`,1.3)).join("")+l("M20.500 134L24 145",1.2);
 return `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">
 <path fill="#2f8fdc" fill-opacity=".13" stroke="#6bbcff" stroke-opacity=".5" stroke-width=".8" d="M53 34C52 40 46 43 38 45 30 47 27 53 26 62L${tc?"14 34 14 4 32 4 38 50 37 62 40 96 38 124":"20 94 8 132 7 154 20 158 27 132 36 96 37 72 40 98 38 124"}C35 140 36 160 38 184L42 222 43 284 36 296 56 296 57 226 59 160H61L63 226 64 296 84 296 77 284 78 222 82 184C84 160 85 140 82 124L80 98 ${tc?"83 62 82 50 88 4 106 4 106 34":"83 72 84 96 93 132 100 158 113 154 112 132 100 94"} 94 62C93 53 90 47 82 45 74 43 68 40 67 34Z"/>
 <path fill="${c}" fill-opacity=".34" stroke-width="1.3" d="M60 2C49 2 45 9 46 17 46 21 48 23 49 26L51 33Q60 40 69 33L71 26C72 23 74 21 74 17 75 9 71 2 60 2Z"/><g fill="#04121f" stroke-width=".8"><ellipse cx="54.500" cy="17.500" rx="3.900" ry="3.400"/><ellipse cx="65.500" cy="17.500" rx="3.900" ry="3.400"/><path d="M60 21l-2 4.500h4z"/></g>${l("M54 30.500H66M56 29v3M58.700 29v3M61.300 29v3M64 29v3",.9)}
 ${vt}${l("M60 52V80",3)}${sim(cost+l("M58 49Q46 44 36 51",2)+l("M39 53L49 56 45 75Z",1.2)+`<circle cx="36" cy="54" r="3.400" fill="${c}" fill-opacity=".5"/>`+brazo+
 `<path fill="${c}" fill-opacity=".34" stroke-width="1.300" d="M56 142C52 134 43 129 38 134 36 142 41 151 47 154L46 163Q50 170 58 165L58 161Q51 163 52 156L56 152Z"/><circle cx="45" cy="157" r="3.600" fill="${c}" fill-opacity=".6"/>`+l("M43 158L38 162",3)+l("M38 163L46 214",3.600)+`<ellipse cx="46.500" cy="218" rx="4.600" ry="3" fill="${c}" fill-opacity=".5"/>`+l("M47 224L48 280",3)+l("M43 225L45 280",1.300)+l("M48 284L40 293M49 285L46 294M50 285L52 294",1.700))}
 <path fill="${c}" fill-opacity=".4" stroke-width="1" d="M54 142H66L62 158H58Z"/></g>`};
// brazos abajo cuando la zona no es de tronco
const brazosArriba=e=>esTC(e)&&/arriba/i.test(e.pos)&&!/afectado al costado|sobre la cabeza/i.test(e.pos)&&e.r!=="Huesos y articulaciones"||e.id==="tc-pelvis";
function figura(e){const[x,y,w,h]=e.caja;
  return `<svg viewBox="0 -8 120 308" role="img" aria-label="Zona a estudiar: ${esc(e.ran)}">${hues(brazosArriba(e))}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="var(--ac)" fill-opacity=".2" stroke="var(--ac)" stroke-width="1.6"/>${e.id==="tc-coronarias"?"":`<path class="laser" d="M4 ${e.centro}H116" stroke="#ff5c6c" stroke-width="1.5" stroke-dasharray="5 3"/>`}</svg>`}
const ZONAS={"Cabeza":[43,2,34,30],"Cuello":[47,33,26,15],"Tórax":[36,50,48,37],"Abdomen y pelvis":[36,89,48,62],"Columna":[56,34,8,116],"Vascular":null,"Guardia":null,"Huesos y articulaciones":[36,168,48,70]};

/* ---------- Instalación ---------- */
let pedido=null, ayuda=false, lista_=false;
const enWeb=()=>!window.claude&&self===top&&/^http/.test(location.protocol), instalada=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone;
function pasos(){
  const u=navigator.userAgent, web=location.origin+location.pathname;
  const chrome=`<a class="btn" href="intent://${web.replace(/^https?:\/\//,"")}#Intent;scheme=https;package=com.android.chrome;end">Abrir en Chrome</a>`;
  if(/iPhone|iPad/.test(u))return "<ol><li>Abrí esta página en Safari.</li><li>Tocá el botón Compartir.</li><li>Elegí Agregar a inicio.</li></ol>";
  if(!/Android/.test(u))return `<p>Estás en una computadora. Para tenerla en el teléfono, abrí esta dirección en Chrome del celular:</p><p><b>${esc(web)}</b></p><p class="nota">Para instalarla en esta computadora, usá el ícono de instalar en la barra de direcciones de Chrome.</p>`;
  if(/; wv\)|FBAN|FBAV|Instagram|WhatsApp/.test(u))return `<p>Estás viendo la guía dentro de otra app, y desde ahí no se puede instalar. Abrila en Chrome:</p>${chrome}`;
  if(/SamsungBrowser/.test(u))return `<ol><li>Tocá el menú de tres rayas.</li><li>Elegí Agregar página a y después Pantalla de inicio.</li></ol><p>También podés instalarla desde Chrome:</p>${chrome}`;
  return `<ol><li>Tocá los tres puntos, arriba a la derecha.</li><li>Elegí Instalar app o Agregar a pantalla de inicio.</li><li>Confirmá con Instalar.</li></ol><p>Si el menú no muestra esa opción, abrí la guía directamente en Chrome y en una pestaña que no sea de incógnito:</p>${chrome}`}
const instalador=()=>lista_?'<p class="av" role="status">Lista. Buscá el ícono TC y RM en tu teléfono.</p>':!enWeb()||instalada()?"":`<button class="btn" id="instalar" style="width:100%;justify-content:center;margin:0 0 14px" aria-expanded="${ayuda}">Instalar app en el teléfono</button>${ayuda?`<div class="pan" style="margin:0 0 14px" role="status">${pasos()}</div>`:""}`;
const verInst=()=>{const e=$("inst");if(e)e.innerHTML=instalador()};
addEventListener("beforeinstallprompt",e=>{e.preventDefault();pedido=e;ayuda=false;verInst()});
addEventListener("appinstalled",()=>{lista_=true;pedido=null;verInst()});
async function instalar(){
  if(!pedido){ayuda=!ayuda;verInst();return}
  const p=pedido;pedido=null;p.prompt();const r=await p.userChoice.catch(()=>null);if(r?.outcome!=="accepted"){ayuda=true;verInst()}}

/* ---------- Estudios ---------- */
let reg=null,q="";
const estrella=(id)=>`<button class="fav" data-fav="${id}" aria-pressed="${!!datos.fav[id]?.v}" aria-label="Favorito: ${esc(porId[id].n)}"><svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.4 5.9.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/></svg></button>`;
const item=e=>`<li><a href="#${e.id}"><b>${esc(e.n)}</b><small>${q||vista()==="mio"?(esTC(e)?"Tomografía":"Resonancia")+", "+esc(e.r.toLowerCase()):esc(e.ind)}${datos.notas[e.id]?.t?" Con nota tuya.":""}</small></a>${estrella(e.id)}</li>`;
const lista=a=>`<ul class="lista">${a.map(item).join("")}</ul>`;
const actuales=()=>datos.modo==="tc"?TC:RM;
function buscar(){
  const t=norm(q).split(/\s+/).filter(Boolean);
  const pun=e=>(norm(e.n).startsWith(t[0])?4:0)+(norm(e.n).includes(t.join(" "))?3:0)+(actuales().includes(e)?1:0);
  return TODOS.filter(e=>t.every(w=>e.k.includes(w))).sort((a,b)=>pun(b)-pun(a));
}
function resultados(){
  let h="";
  if(q.trim()){const r=buscar(),g=/3d|recons|volum|\bvr\b|\bmip|\bmpr/.test(norm(q))?'<a class="btn" href="#reco3d" style="margin:14px 0 0">Reconstrucción 3D paso a paso</a>':"";h=g+(r.length?`<div class="pan"><h2>${r.length} ${r.length===1?"estudio":"estudios"}</h2>${lista(r)}</div>`:`<p class="vacio pan">No hay estudios con “${esc(q)}”. Probá con la región, por ejemplo “rodilla” o “tórax”.</p>`)}
  else{
    const a=actuales(), g=reg?[reg]:[...new Set(a.map(e=>e.r))];
    if(!reg){const f=a.filter(e=>datos.fav[e.id]?.v), v=datos.vistos.map(i=>porId[i]).filter(e=>e&&a.includes(e)).slice(0,4);
      if(f.length)h+=`<div class="pan tip"><h2>Favoritos</h2>${lista(f)}</div>`; if(v.length)h+=`<div class="pan"><h2>Vistos hace poco</h2>${lista(v)}</div>`}
    h+=g.map(r=>`<section class="pan"><h2>${r}</h2>${lista(a.filter(e=>e.r===r))}</section>`).join("");
  }
  $("res").innerHTML=h;
}
const equipo=c=>`<svg viewBox="0 0 104 88" aria-hidden="true"><path d="M18 78V30Q18 6 52 6T86 30V78Z" fill="#dfe8f0"/><path d="M18 78V30Q18 6 52 6 30 10 28 34V78Z" fill="#a9b8c6"/><circle cx="52" cy="40" r="25" fill="${c}"/><circle cx="52" cy="40" r="18" fill="#071523"/><path d="M36 50H68L84 66H20Z" fill="#8fa2b4"/><path d="M20 66H84V71H20Z" fill="#eef4f9"/><path d="M36 71H68V84H36Z" fill="#c3d0dc"/></svg>`;
function inicio(){
  const a=actuales(), c={}; a.forEach(e=>c[e.r]=(c[e.r]||0)+1); if(reg&&!c[reg])reg=null;
  band.innerHTML=`<div class="in"><div id="inst">${instalador()}</div><div class="seg"><button data-modo="tc" style="--c:#ff9d4d;--d:#5a2a0a" aria-pressed="${datos.modo==="tc"}">${equipo("#ff9d4d")}<span>Tomo<wbr>grafía</span></button><button data-modo="rm" style="--c:#4fc9ff;--d:#0b3d66" aria-pressed="${datos.modo==="rm"}">${equipo("#4fc9ff")}<span>Reso<wbr>nancia</span></button></div>
  <h1>${datos.modo==="tc"?"TC <em>Alexion 16</em>":"RM <em>Sempra 1,5 T</em>"}</h1>
  <div class="busca"><input id="q" type="search" autocomplete="off" aria-label="Buscar un estudio" placeholder="Escribí la región o el estudio" value="${esc(q)}"><button id="borrar" aria-label="Borrar búsqueda" ${q?"":"hidden"}>×</button></div>
  <div class="mapa" id="mapa" ${q?"hidden":""}><svg viewBox="4 -2 112 302" aria-hidden="true">${hues(false)}${Object.entries(ZONAS).filter(([r,z])=>z&&c[r]).map(([r,z])=>`<rect data-r="${r}" x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="3" fill="var(--ac)" fill-opacity="${reg===r?.38:.06}" stroke="var(--ac)" stroke-opacity="${reg===r?1:.6}"/>`).join("")}</svg>
  <div class="regs"><button data-r="" aria-pressed="${!reg}"><span>Todos</span><span>${a.length}</span></button>${Object.keys(c).map(r=>`<button data-r="${r}" aria-pressed="${reg===r}"><span>${r}</span><span>${c[r]}</span></button>`).join("")}</div></div></div>`;
  main.innerHTML=`<div id="res"></div>${datos.modo==="rm"?'<a class="btn" href="#secuencias">Qué muestra cada secuencia</a>':'<a class="btn" href="#reco3d">Reconstrucción 3D paso a paso</a>'}<p class="nota" style="margin-top:28px">Guía de consulta. No reemplaza los protocolos de tu servicio ni la indicación médica. Confirmá los valores en tu consola.</p>`;
  resultados();
}

/* ---------- Ficha ---------- */
const tiempo=(largo,det,hp,rot)=>largo/(det*hp)*rot;
const pan=(t,c,k="")=>`<section class="pan ${k}"><h2>${t}</h2>${c}</section>`;
const COLSEC={t1:"#e79bf5",t1fs:"#e79bf5",mprage:"#e79bf5",vibe:"#e79bf5",dixon:"#e79bf5",cemra:"#ffd84d",lge:"#ffd84d",t2:"#5cb8ff",t2fs:"#5cb8ff",haste:"#5cb8ff",space:"#5cb8ff",ciss:"#5cb8ff",trufi:"#5cb8ff",cine:"#5cb8ff",mrcp2:"#5cb8ff",mrcp3:"#5cb8ff",flair:"#b39dff",dwi:"#5fe3a1",dwia:"#5fe3a1",dwip:"#5fe3a1",swi:"#ff7d9c",medic:"#ff7d9c",tof:"#ffb05c",pc:"#ffb05c",pd:"#5fdcd6",pdfs:"#5fdcd6",stir:"#ffd84d"};
let plano=0,verCortes=true,verRefs=true;
function planTabs(id){const k=PLANDE[id];if(!k)return null;const L=locDe(id),e=ef(id),t=[],T=TOPO[id];
  if(T)t.push({p:"Rango",caja:[T[1],T[2]],topo:T[0],t:e.ran,f:e.cen});
  return {L,t:t.concat(e.plan.map((x,i)=>({p:x[0],t:x[1],f:x[2],l:L.l[i]||[]})))}}
function planos(id){const x=planTabs(id);if(!x)return "";if(plano>=x.t.length)plano=0;const c=x.t[plano],col=n=>COLORES[n]||"#ff9d4d",k=col(c.p),fig=(v,l,caja,pie)=>`<figure>${esquema(v,l,k,caja,verCortes,verRefs)}<figcaption>${pie}</figcaption>${verRefs&&v.e?leyenda(v):""}</figure>`;
  let f;
  if(c.caja)f=fig({f:"t-"+c.topo+"1",n:"Escanograma frontal"},null,c.caja,"Escanograma frontal")+fig({f:"t-"+c.topo+"0",n:"Escanograma lateral"},null,c.caja,"Escanograma lateral");
  else{const vs=[...new Set(c.l.map(o=>o[0]))],r=x.L.v.findIndex(v=>v.n===c.p);
    f=vs.map(i=>fig(x.L.v[i],c.l.filter(o=>o[0]===i),null,`Sobre el ${x.L.v[i].n.toLowerCase()}`)).join("")+(r>=0&&!vs.includes(r)?fig(x.L.v[r],null,null,`Así se ve el corte ${c.p.toLowerCase()}`):"")}
  const capa=(k,n,v)=>`<button data-capa="${k}" aria-pressed="${v}">${n}</button>`;
  return `<div class="tabs">${x.t.map((q,i)=>`<button data-plano="${i}" style="--c:${col(q.p)}" aria-pressed="${i===plano}">${esc(q.p)}</button>`).join("")}</div>${c.caja?"":`<div class="capas">${capa("cor","Líneas de corte",verCortes)}${capa("ref","Referencias",verRefs)}</div>`}<div class="loc">${f}</div>
  <dl><dt>${c.caja?"Qué abarca":"Cómo se angula"}</dt><dd>${esc(c.t)}</dd><dt>${c.caja?"Centrado":"Cobertura"}</dt><dd>${esc(c.f)}</dd></dl><p class="nota">${c.caja?"Escanograma simulado a partir de una tomografía real.":`Imagen real de acceso libre, sin datos del paciente. ${esTC(porId[id])?"En tomografía este plano se arma al reconstruir el volumen.":"La línea gruesa marca el corte central."}`} Ajustá los ángulos a cada paciente. Créditos en Mis cosas.</p>`}
/* ---------- Bobina o soporte, posición y centrado ---------- */
let paso=0;
const foto=(f,alt,pie)=>`<figure><img src="img/${f}.webp" width="760" height="570" loading="lazy" alt="${esc(alt)}">${pie?`<figcaption>${pie}</figcaption>`:""}</figure>`;
function posicion(id){const x=POS[id];if(!x)return "";const e=ef(id),tc=esTC(porId[id]),D=tc?SOPORTES:BOBINAS,n=[tc?"Soportes":"Bobina","Posición","Centrado"];
  let h;
  if(paso===0)h=`${e.bob?`<p class="rot">${esc(e.bob)}</p>`:""}<div class="loc fo">${x.b.map(b=>foto((tc?"s-":"b-")+b,D[b][0],`<b>${esc(D[b][0])}</b>${esc(D[b][1])}`)).join("")}</div>`;
  else if(paso===1)h=`<p class="rot">${esc(e.pos)}</p><div class="loc fo una">${foto("p-"+x.p,"Posición del paciente: "+e.pos)}</div>`;
  else h=`<p class="rot">${esc(e.cen)}</p><div class="loc fo una">${foto("c-"+x.c,"Centrado: "+e.cen)}</div><p class="nota">Las líneas rojas son el láser.${x.nota?" "+x.nota:""}</p>`;
  return `<div class="tabs">${n.map((t,k)=>`<button data-paso="${k}" style="--c:var(--ac)" aria-pressed="${k===paso}">${t}</button>`).join("")}</div>${h}<p class="nota">Ilustración orientativa: ${tc?"los accesorios de tu servicio":"las bobinas de tu servicio"} pueden verse distintos.</p>`}
/* ---------- Datos propios: ef(id) mezcla el original con lo que editó la persona ---------- */
const filaSec=([p,k,c,n])=>{const s=SEC[k];return{p,n:s[0],tr:s[1],te:s[2],c,o:[n,s[3]].filter(Boolean).join(". "),k}};
const BASE={};
const base=id=>BASE[id]||(BASE[id]=(e=>{const a=e.adq&&ADQ[e.adq],b={ind:e.ind,cen:e.cen,ran:e.ran,pos:e.pos,prep:e.prep||"",tips:e.tips,err:e.err,plan:PLAN[PLANDE[id]]||[],extra:e.extra||[]};
  if(esTC(e))Object.assign(b,{adq:a?{kv:a.kv+"",exp:e.exp||a.exp,det:fmt(a.det,a.det<1?1:0),rot:fmt(a.rot,2),hp:a.hp+"",largo:fmt(e.largo/10,e.largo%10?1:0)}:null,fases:e.fases||[],rec:e.rec});
  else Object.assign(b,{bob:e.bob,seq:e.seq.map(filaSec),gd:e.gd,acr:e.acr||""});return b})(porId[id]));
const ef=id=>({...base(id),...(datos.edic[id]?.v||{})});
const txt=(x,n=4000)=>typeof x==="string"?x.slice(0,n):"";
// Acepta solo campos conocidos y con la forma esperada (copias pegadas, datos de la cuenta)
function limpia(id,v){const b=base(id),o={};if(!v||typeof v!=="object")return o;
  for(const k in b){const x=v[k];if(x===undefined||x===null||b[k]===null)continue;
    if(typeof b[k]==="string"){if(typeof x==="string")o[k]=txt(x)}
    else if(k==="adq"){if(typeof x==="object")o[k]=Object.fromEntries(Object.keys(b.adq).map(c=>[c,txt(x[c],80)]))}
    else if(!Array.isArray(x))continue;
    else if(k==="seq")o[k]=x.filter(f=>f&&typeof f==="object").slice(0,40).map(f=>Object.fromEntries(["p","n","tr","te","c","o","k"].map(c=>[c,txt(f[c],400)])));
    else if(k==="fases")o[k]=x.filter(Array.isArray).slice(0,20).map(f=>[0,1,2].map(i=>txt(f[i],400)));
    else if(k==="plan")o[k]=b.plan.map((p,i)=>[p[0],txt(x[i]?.[1])||p[1],txt(x[i]?.[2])||p[2]]);
    else if(k==="extra")o[k]=b.extra.map((p,i)=>[p[0],Array.isArray(x[i]?.[1])?x[i][1].map(q=>txt(q)).filter(Boolean):p[1]]);
    else o[k]=x.map(q=>txt(q)).filter(Boolean).slice(0,60)}
  return o}
const editado=id=>Object.keys(datos.edic[id]?.v||{}).length>0;
const nro=t=>parseFloat(String(t).replace(",","."));
const colSec=f=>COLSEC[f.k]||([[/flair/i,"#b39dff"],[/dif|dwi/i,"#5fe3a1"],[/swi|t2\*|eco/i,"#ff7d9c"],[/tof|fase/i,"#ffb05c"],[/stir|tard/i,"#ffd84d"],[/pd|dp/i,"#5fdcd6"],[/t1|vibe/i,"#e79bf5"],[/t2|cine|haste/i,"#5cb8ff"]].find(r=>r[0].test(f.n))||[0,"#9fb6cc"])[1];
const lis=a=>li(a.map(esc)), baja=t=>/^[A-Z]{2}|^[A-Z] /.test(t)?t:t.charAt(0).toLowerCase()+t.slice(1);
function fichaTC(e,id){
  let h="";const a=e.adq, orig=ADQ[porId[id].adq], prop=!!datos.edic[id]?.v.adq;
  if(a){const det=nro(a.det),hp=nro(a.hp),rot=nro(a.rot),cm=nro(a.largo),s=tiempo(cm*10,det,hp,rot),rap=tiempo(cm*10,det,23,rot),c=[["Tensión",a.kv+(/^[\d.,]+$/.test(a.kv)?" kV":"")],["Exposición",a.exp],["Detector","16 x "+a.det+" mm"],["Rotación",a.rot+" s"],["Helical pitch",a.hp+(hp>0?" ("+fmt(hp/16,2)+")":"")]];
    if(isFinite(s)&&s>0)c.push(["Tiempo estimado",Math.round(s)+" s para "+a.largo+" cm"]);
    let x=`<div class="num">${c.map(([k,v])=>`<div><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>
    <p class="nota">${prop?"Valores cargados por vos.":(orig.ref?"Punto de partida: "+orig.ref+".":"Valores orientativos para un equipo de 16 filas.")+" Confirmá con los protocolos cargados en tu consola."}</p>`;
    if(s>15&&hp<23&&/Tórax|Abdomen|Guardia/.test(porId[id].r))x+=`<p class="av">Apnea larga. Con helical pitch 23 baja a unos ${Math.round(rap)} s, con algo más de ruido.</p>`;
    h+=pan("Adquisición",x)}
  if(e.fases.length)h+=pan("Contraste y fases",e.fases.map(f=>`<div class="sec"><h3>${esc(f[0])}${f[1]?": "+esc(baja(f[1])):""}</h3>${f[2]?`<p>${esc(f[2])}</p>`:""}</div>`).join(""));
  if(e.rec.length)h+=pan("Reconstrucciones",lis(e.rec)+(id==="tc-coronarias"?"":'<a class="btn s" href="#reco3d">Cómo hacer el 3D paso a paso</a>'));
  return h}
function fichaRM(e){
  return pan("Secuencias",e.seq.map(f=>`<div class="sec"><div class="t"><span class="chip" style="--k:${colSec(f)}">${esc(f.n)}</span><h3>${esc(f.p)}</h3></div><p class="v">${f.tr?`<span>TR <b>${esc(f.tr)}</b></span>`:""}${f.te?`<span>TE <b>${esc(f.te)}</b></span>`:""}${f.c?`<span>Corte <b>${esc(f.c)}${/mm/.test(f.c)?"":" mm"}</b></span>`:""}</p>${f.o?`<p>${esc(f.o)}</p>`:""}</div>`).join("")+`<p class="nota">TR y TE en ms. Corte: espesor / separación. Valores orientativos a 1,5 T; mandan los protocolos cargados en tu equipo.</p>`)+(e.acr?pan("Mínimo de calidad del ACR",`<p>${esc(e.acr)}</p>`):"")+pan("Gadolinio",`<p>${esc(e.gd)}</p>`)}
let editando=null;
function ficha(E,q){
  const id=E.id,e=ef(id); if(!q){plano=0;paso=0;editando=borrador()?.id===id?id:null} datos.modo=esTC(E)?"tc":"rm"; datos.vistos=[id,...datos.vistos.filter(i=>i!==id)].slice(0,12); local();
  if(editando===id)return editor(E);
  band.innerHTML=`<div class="in"><div class="cab"><a href="#estudios">‹ Estudios</a>${estrella(id)}</div><h1>${esc(E.n)}</h1>${editado(id)?'<p class="marca">Con datos de tu servicio</p>':""}
  <div class="ficha">${figura(E)}<dl>${e.bob?`<dt>Bobina</dt><dd>${esc(e.bob)}</dd>`:""}<dt>Centrado</dt><dd>${esc(e.cen)}</dd><dt>Rango</dt><dd>${esc(e.ran)}</dd></dl></div><button class="btn" id="editar">Editar protocolo</button></div>`;
  const pl=planos(id),po=posicion(id);
  main.innerHTML=(po?`<section class="pan"><h2>${esTC(E)?"Soportes":"Bobina"}, posición y centrado</h2><div id="posic">${po}</div></section>`:"")+(pl?`<section class="pan"><h2>Planificación</h2><div id="planos">${pl}</div></section>`:"")+pan("Posición y preparación",`<p>${esc(e.pos)}</p>${e.prep?`<p>${esc(e.prep)}</p>`:""}<p class="nota">Se pide por: ${esc(baja(e.ind))}</p>`)+(esTC(E)?fichaTC(e,id):fichaRM(e))+e.extra.map(x=>x[1].length?pan(esc(x[0]),lis(x[1])):"").join("")+(e.tips.length?pan("Consejos",lis(e.tips),"tip"):"")+(e.err.length?pan("Errores comunes",lis(e.err),"err"):"")+
  `<section class="pan"><h2><label for="nota" style="font:inherit">Mis notas</label></h2><textarea id="nota" data-id="${id}" placeholder="Lo que quieras recordar de este estudio.">${esc(datos.notas[id]?.t||"")}</textarea><div class="est" id="est" role="status"></div></section>`;
}

/* ---------- Editor ---------- */
const BORR="guia-tc-rm-borrador";
const borrador=()=>{try{const b=JSON.parse(localStorage.getItem(BORR)||"null");return b&&porId[b.id]?b:null}catch{return null}};
const sinBorrador=()=>{try{localStorage.removeItem(BORR)}catch{}};
const ta=(c,t,v,ay)=>`<label class="ed">${t}${ay?`<small>${ay}</small>`:""}<textarea data-c="${c}" rows="${Math.min(12,Math.max(2,String(v).split("\n").reduce((n,l)=>n+Math.ceil((l.length+1)/38),0)))}">${esc(v)}</textarea></label>`;
const inp=(c,t,v,a="")=>`<label class="ed">${t}<input data-c="${c}" value="${esc(v)}" ${a}></label>`;
const FSEC=[["p","Plano"],["n","Secuencia"],["tr","TR (ms)"],["te","TE (ms)"],["c","Corte / separación (mm)"],["o","Nota"]], FFAS=[["0","Fase"],["1","Retardo"],["2","Volumen, caudal y nota"]];
const filaEd=(g,f,cs)=>`<fieldset class="fila" data-g="${g}" data-k="${esc(f.k||"")}">${cs.map(([c,t])=>/nota/i.test(t)?ta(c,t,f[c]??""):inp(c,t,f[c]??"")).join("")}<div class="mov"><button data-mv="-1" aria-label="Subir">Subir</button><button data-mv="1" aria-label="Bajar">Bajar</button><button data-mv="0">Quitar</button></div></fieldset>`;
function editor(E){const id=E.id,b=borrador(),e={...base(id),...(b?.id===id?limpia(id,b.v):datos.edic[id]?.v||{})},tc=esTC(E);
  band.innerHTML=`<div class="in"><div class="cab"><a href="#estudios">‹ Estudios</a></div><h1>Editar <em>${esc(E.n)}</em></h1><p style="margin:8px 0 0">Cambiá lo que use tu servicio. Las actualizaciones de la app no borran tus cambios.</p></div>`;
  main.innerHTML=`<form id="edf" autocomplete="off">`+
  (e.adq?pan("Adquisición",`<div class="campos">${inp("adq.kv","Tensión (kV)",e.adq.kv)}${inp("adq.det","Detector (mm por fila)",e.adq.det,'inputmode="decimal"')}${inp("adq.rot","Rotación (s)",e.adq.rot,'inputmode="decimal"')}${inp("adq.hp","Helical pitch",e.adq.hp,'inputmode="decimal"')}${inp("adq.largo","Recorrido (cm)",e.adq.largo,'inputmode="decimal"')}</div>${inp("adq.exp","Exposición (mA o modulación)",e.adq.exp)}`):"")+
  (tc?pan("Contraste y fases",`<div id="g-fases">${e.fases.map(f=>filaEd("fases",f,FFAS)).join("")}</div><button class="btn s" data-mas="fases">Agregar fase</button>`)+pan("Reconstrucciones",ta("rec","Espesor, filtro y ventana",e.rec.join("\n"),"Una por renglón")):
   pan("Secuencias",`<div id="g-seq">${e.seq.map(f=>filaEd("seq",f,FSEC)).join("")}</div><button class="btn s" data-mas="seq">Agregar secuencia</button>`)+pan("Bobina y gadolinio",ta("bob","Bobina",e.bob)+ta("gd","Gadolinio",e.gd)+ta("acr","Mínimo de calidad",e.acr)))+
  pan("Posición y rango",ta("pos","Posición",e.pos)+ta("prep","Preparación",e.prep)+ta("cen","Centrado",e.cen)+ta("ran","Rango",e.ran)+ta("ind","Se pide por",e.ind))+
  (e.plan.length?pan("Planificación",e.plan.map((p,i)=>ta(`plan.${i}.1`,`${esc(p[0])}: cómo se angula`,p[1])+ta(`plan.${i}.2`,`${esc(p[0])}: cobertura`,p[2])).join("")):"")+
  (e.extra.length?pan("Más información",e.extra.map((x,i)=>ta(`extra.${i}`,esc(x[0]),x[1].join("\n"),"Una por renglón")).join("")):"")+
  pan("Consejos y errores",ta("tips","Consejos",e.tips.join("\n"),"Uno por renglón")+ta("err","Errores comunes",e.err.join("\n"),"Uno por renglón"))+
  `<div class="est" id="est" role="status">${b?.id===id?"Recuperé cambios que no habías guardado.":""}</div><div class="barra"><button class="btn" id="edok">Guardar</button><button class="btn s" id="edno">Cancelar</button>${editado(id)?'<button class="btn s" id="edor">Volver al original</button>':""}</div></form>`}
function leer(id){const b=base(id),o={},f=$("edf"),g=c=>f.querySelector(`[data-c="${c}"]`)?.value.trim(),ren=c=>g(c).split("\n").map(x=>x.trim()).filter(Boolean),filas=(n,c)=>[...f.querySelectorAll(`[data-g="${n}"]`)].map(s=>({k:s.dataset.k,...Object.fromEntries(c.map(([q])=>[q,s.querySelector(`[data-c="${q}"]`).value.replace(/\s+/g," ").trim()]))})).filter(x=>c.some(([q])=>x[q]));
  for(const k in b){if(b[k]===null)continue;
    if(k==="adq")o.adq=Object.fromEntries(Object.keys(b.adq).map(c=>[c,g("adq."+c)]));
    else if(k==="fases")o.fases=filas("fases",FFAS).map(x=>[x[0],x[1],x[2]]);
    else if(k==="seq")o.seq=filas("seq",FSEC);
    else if(k==="plan")o.plan=b.plan.map((p,i)=>[p[0],g(`plan.${i}.1`)||p[1],g(`plan.${i}.2`)||p[2]]);
    else if(k==="extra")o.extra=b.extra.map((x,i)=>[x[0],ren(`extra.${i}`)]);
    else o[k]=Array.isArray(b[k])?ren(k):g(k)}
  // Se guarda solo lo que cambió: lo demás sigue recibiendo mejoras
  const l=limpia(id,o),B=limpia(id,b),ord=x=>JSON.stringify(x,x&&!Array.isArray(x)&&typeof x==="object"?Object.keys(x).sort():undefined),plana=x=>Array.isArray(x)?x.map(y=>y&&typeof y==="object"&&!Array.isArray(y)?FSEC.map(([q])=>y[q]):y):x;
  for(const k in l)if(ord(plana(l[k]))===ord(plana(B[k])))delete l[k];
  return l}
const guardaBorr=()=>{if(editando&&$("edf"))try{localStorage.setItem(BORR,JSON.stringify({id:editando,v:leer(editando)}))}catch{}};
function cierraEd(msj){sinBorrador();editando=null;pintar(true);scrollTo(0,0);if(msj)aviso(msj)}
let tAv;const aviso=t=>{const e=$("aviso");e.textContent=t;e.hidden=false;clearTimeout(tAv);tAv=setTimeout(()=>e.hidden=true,3500)};
const SECINFO=[["T1","#e79bf5","Anatomía","Líquido oscuro, grasa brillante. La sustancia blanca se ve más clara que la gris. Es la base para comparar antes y después del gadolinio."],["T2","#5cb8ff","Patología","Líquido brillante. Edema, tumores e inflamación suelen verse claros. La sustancia gris se ve más clara que la blanca."],["FLAIR","#b39dff","Lesiones junto al líquido","Es un T2 con el líquido cefalorraquídeo apagado. Destaca placas, gliosis e isquemia subaguda cerca de los ventrículos."],["DWI","#5fe3a1","Isquemia aguda","Brilla donde el agua se mueve menos: infarto reciente, absceso, tumor muy celular. Se lee siempre junto con el ADC."],["ADC","#ffd84d","Confirmación","Mapa que acompaña a la difusión. La restricción verdadera se ve oscura; si también brilla, es efecto T2."],["SWI y T2*","#ff7d9c","Sangre y calcio","Se ven muy oscuros los productos de la sangre, el calcio y las venas. Útil en trauma, microsangrados y cavernomas."],["PD","#5fdcd6","Articulaciones","Buen detalle de meniscos, cartílago y ligamentos. Con saturación grasa muestra además el edema óseo."],["STIR","#ffd84d","Edema con grasa apagada","Anula la grasa de manera pareja, incluso cerca de metal o lejos del centro. No se usa después del gadolinio: puede apagar el realce."],["TOF","#ffb05c","Arterias sin contraste","La sangre que entra al corte brilla. Funciona mejor perpendicular al flujo; el flujo lento puede perderse."]];
function secuencias(){datos.modo="rm";band.innerHTML='<div class="in"><div class="cab"><a href="#estudios">‹ Estudios</a></div><h1>Qué muestra <em>cada secuencia</em></h1></div>';
  main.innerHTML=SECINFO.map(s=>`<section class="pan"><div class="sec"><div class="t"><span class="chip" style="--k:${s[1]}">${s[0]}</span><h3>${s[2]}</h3></div><p>${s[3]}</p></div></section>`).join("")+pan("T1 y T2 de un vistazo",tabla([["Tejido","T1","T2"],["Líquido","Oscuro","Brillante"],["Grasa","Brillante","Brillante en TSE"],["Sustancia blanca","Más clara","Más oscura"],["Sustancia gris","Más oscura","Más clara"],["Edema","Oscuro","Brillante"],["Hueso cortical y aire","Oscuro","Oscuro"]]))}

/* ---------- Reconstrucción 3D ---------- */
function reco3d(){datos.modo="tc";const G=GUIA3D;band.innerHTML=`<div class="in"><div class="cab"><a href="#estudios">‹ Estudios</a></div><h1>Reconstrucción <em>3D</em></h1><p style="margin:8px 0 0">${G.intro}</p></div>`;
  main.innerHTML=G.pasos.map((s,i)=>`<section class="pan"><h2 class="pas"><span>${i+1}</span>${s.t}</h2>${li(s.p)}${s.img?`<div class="loc fo ${s.img.length===1?"una":""}">${s.img.map(([f,t])=>foto(f,t,t).replace('width="760" height="570"',f==="r-axial"?'width="760" height="580"':f==="r-coronal"?'width="760" height="391"':f==="r-sagital"?'width="760" height="512"':'width="600" height="600"')).join("")}</div>`:""}</section>`).join("")+
  pan("Qué usar en cada estudio",tabla(G.recetas))+pan("Errores comunes",li(G.err),"err")+'<p class="nota">Los umbrales son puntos de partida orientativos. Las imágenes salen de una tomografía real de pelvis, de acceso libre. Fuentes y créditos en Mis cosas.</p>'}

/* ---------- Otras pantallas ---------- */
const titulo=(t,s)=>band.innerHTML=`<div class="in"><h1>${t}</h1><p style="margin:8px 0 0">${s}</p></div>`;
const tabla=t=>`<table class="${t[0].length===2?"dosc":""}"><thead><tr>${t[0].map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(f=>`<tr>${f.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const plegable=(c,i)=>`<details ${i===0?"open":""}><summary>${c.t}</summary><div>${c.tabla?tabla(c.tabla):""}${c.p?li(c.p):""}${c.f?`<p class="nota">Fuente: ${c.f}.</p>`:""}</div></details>`;
function contraste(){titulo("Contraste","Yodo y gadolinio para adultos.");
  main.innerHTML=`<section class="alerta"><h2>Reacción aguda</h2><ol>${REACCION.map(x=>`<li>${x}</li>`).join("")}</ol></section>${CONTRASTE.map((c,i)=>plegable(c,i+1)).join("")}`}
function seguridad(){titulo("Seguridad en resonancia","El imán está siempre encendido.");
  main.innerHTML=`<section class="pan"><h2>Preguntas antes de entrar</h2><p>Marcá lo que el paciente responda que sí. No se guarda nada.</p>${TAMIZAJE.map((t,i)=>`<label class="chk"><input type="checkbox" id="z${i}" data-n="${t[1]}">${t[0]}</label>`).join("")}<div class="res" id="zres" role="status"></div><button class="btn" id="zlimpia">Paciente nuevo</button></section>${SEGURIDAD.map((c,i)=>plegable(c,i+1)).join("")}`;
  tamizar()}
function tamizar(){const m=[...document.querySelectorAll(".chk input:checked")], alto=m.some(i=>i.dataset.n==="alto");
  $("zres").innerHTML=alto?"<b>No ingresa todavía</b>Hay que identificar marca y modelo, o descartar metal, y que lo autorice el médico responsable.":m.length?"<b>Consultar antes</b>Verificá la condición del dispositivo o el cuidado que corresponda antes de ingresar.":"<b>Sin alertas marcadas</b>Completá igual el formulario de tu servicio y revisá bolsillos, hebillas, audífonos, tarjetas y celular."}
const campo=(id,t,v,min,max,st="any")=>`<label for="${id}">${t}<input id="${id}" type="number" inputmode="decimal" value="${v}" min="${min}" max="${max}" step="${st}"></label>`;
function calcular(){titulo("Calcular","Los campos arrancan con un ejemplo.");
  main.innerHTML=`<section class="pan"><h2>Apnea y volumen de contraste</h2><div class="campos">${campo("clargo","Recorrido (cm)",25,1,200)}
  <label for="cdet">Detector<select id="cdet"><option value="1">16 x 1 mm</option><option value="0.5">16 x 0,5 mm</option></select></label>
  <label for="chp">Helical pitch<select id="chp"><option value="23">23 (Fast)</option><option value="15">15 (Standard)</option><option value="11">11 (Detail)</option></select></label>
  <label for="crot">Rotación<select id="crot"><option value="0.75">0,75 s</option><option value="1">1 s</option><option value="1.5">1,5 s</option></select></label>
  ${campo("cflu","Caudal (mL/s)",4,0.5,8)}${campo("cext","Segundos extra de inyección",8,0,30)}</div><div class="res" id="r1"></div>
  </section><section class="pan"><h2>Filtrado glomerular</h2><div class="campos">${campo("fcr","Creatinina (mg/dL)",1,0.2,20)}${campo("fed","Edad (años)",60,18,110)}<label for="fse">Sexo<select id="fse"><option value="f">Femenino</option><option value="m">Masculino</option></select></label></div><div class="res" id="r2"></div>
  </section><section class="pan"><h2>Gadolinio</h2><div class="campos">${campo("gpe","Peso (kg)",70,3,250)}<label for="gag">Agente<select id="gag"><option value="0.2">Gadoterato, gadoteridol o gadobenato (0,5 M)</option><option value="0.1">Gadobutrol (1 M)</option><option value="0.1x">Gadoxetato (0,25 M)</option><option value="0.1y">Gadopiclenol (0,5 M)</option></select></label></div><div class="res" id="r3"></div>
  </section><section class="pan"><h2>Dosis efectiva en tomografía</h2><div class="campos">${campo("ddl","DLP total (mGy·cm)",750,1,10000)}<label for="dre">Región<select id="dre"><option value="0.0021">Cabeza</option><option value="0.0059">Cuello</option><option value="0.014">Tórax</option><option value="0.015" selected>Abdomen o pelvis</option></select></label></div><div class="res" id="r4"></div></section>`;
  let g={};try{g=JSON.parse(sessionStorage.getItem("calc")||"{}")}catch{}
  for(const k in g)if($(k))$(k).value=g[k];
  cuentas()}
function cuentas(){
  const v=i=>{const e=$(i),n=parseFloat(e.value);return e.tagName==="INPUT"&&!(n>=+e.min&&n<=+e.max)?NaN:n}, r=(i,n,h)=>$(i).innerHTML=isFinite(n)?h():"Completá los campos con valores posibles.";
  const t=tiempo(v("clargo")*10,v("cdet"),v("chp"),v("crot")), vol=(t+v("cext"))*v("cflu");
  r("r1",vol,()=>`<b>${fmt(t,1)} s y ${fmt(vol)} mL</b>Tiempo de exploración, sin contar aceleración de mesa, y contraste para inyectar durante todo ese tiempo.${vol>120?" Es un volumen alto: revisá caudal, recorrido o pitch con el médico.":""}${t>20?" La apnea supera los 20 s.":""}`);
  const cr=v("fcr"),f=$("fse").value==="f",k=f?.7:.9,al=f?-.241:-.302, eg=142*Math.min(cr/k,1)**al*Math.max(cr/k,1)**-1.2*.9938**v("fed")*(f?1.012:1);
  r("r2",eg,()=>`<b>${Math.round(eg)} mL/min/1,73 m²</b>${eg<30?"Menos de 30: consultar al médico antes de inyectar.":"30 o más: sin restricción habitual si la función renal es estable."} Fórmula CKD-EPI 2021, solo adultos.`);
  const gd=v("gpe")*parseFloat($("gag").value);
  r("r3",gd,()=>`<b>${fmt(gd,1)} mL</b>Dosis habitual por peso. Confirmala en el prospecto y con la indicación médica.`);
  const d=v("ddl")*v("dre");
  r("r4",d,()=>`<b>${fmt(d,1)} mSv</b>Estimación para adulto con los factores del informe 96 de la AAPM.`);
  const g={};main.querySelectorAll("input,select").forEach(e=>g[e.id]=e.value);try{sessionStorage.setItem("calc",JSON.stringify(g))}catch{}
}
function mio(){titulo("Mis cosas","Notas, favoritos y datos de tus equipos.");
  const n=TODOS.filter(e=>datos.notas[e.id]?.t), f=TODOS.filter(e=>datos.fav[e.id]?.v);
  const ed=TODOS.filter(e=>editado(e.id));
  main.innerHTML=`<section class="pan"><h2>Protocolos editados</h2>${ed.length?lista(ed):'<p class="vacio">Abrí un estudio y tocá Editar protocolo para cargar los valores de tu servicio.</p>'}</section><section class="pan"><h2>Notas</h2>${n.length?lista(n):'<p class="vacio">Todavía no escribiste notas. Abrí un estudio y anotá abajo los valores de tu servicio.</p>'}
  </section><section class="pan tip"><h2>Favoritos</h2>${f.length?lista(f):'<p class="vacio">Tocá la estrella de un estudio para tenerlo acá.</p>'}</section>
  ${Object.values(EQUIPOS).map(e=>`<section class="pan"><h2>${e.n}</h2><table class="dosc"><tbody>${e.d.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</tbody></table>${li(e.p)}</section>`).join("")}
  <section class="pan"><h2><label for="resp" style="font:inherit">Copia de seguridad</label></h2><p>Copiá este texto y guardalo, o pegá uno anterior para recuperar tus notas, favoritos y protocolos editados.</p><textarea id="resp"></textarea><div class="est" id="est" role="status"></div><button class="btn" id="copiar">Copiar mis datos</button><button class="btn s" id="recuperar">Recuperar</button></section>
  <section class="pan"><h2>Imágenes</h2><p>Los localizadores y la guía 3D usan estudios reales de acceso libre, publicados sin datos personales. Se recortaron, se quitaron marcas y se agregaron líneas y nombres. En algunas zonas el paciente tenía una lesión. Las bobinas, los soportes y las posiciones son ilustraciones 3D propias, no fotos de tus equipos. El cuerpo sale del modelo libre Anny, con licencia Apache 2.0.</p><ul>${CREDITOS.map(x=>`<li><a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>: ${x[2]}</li>`).join("")}</ul></section>
  <section class="pan"><h2>Fuentes</h2><ul>${FUENTES.map(x=>`<li><a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a></li>`).join("")}</ul><p>Los tiempos de contraste, las secuencias y los valores que no citan una fuente en la ficha son orientativos, de práctica habitual, y necesitan validación de tu servicio.</p></section>`}

/* ---------- Navegación ---------- */
const cp=(l,u)=>`licencia <a href="https://creativecommons.org/licenses/${u}/" target="_blank" rel="noopener">${l}</a>`, CREDITOS=[
["Visible Human Project, National Library of Medicine","https://www.nlm.nih.gov/research/visible/visible_human.html","tomografía de cuerpo entero de una donante, sin contraste. NCI Imaging Data Commons, "+cp("CC BY 4.0","by/4.0")],
["NCI Imaging Data Commons","https://portal.imaging.datacommons.cancer.gov/","colecciones CMB-MML, CMB-PCA, CMB-LCA, CMB-CRC, VAREPOP-APOLLO, Vestibular-Schwannoma-SEG, EAY131, CPTAC-PDA, CPTAC-CM e ISPY2, "+cp("CC BY 4.0","by/4.0")],
["TCGA-UCEC y PROSTATEx","https://www.cancerimagingarchive.net/","pelvis femenina y próstata, "+cp("CC BY 3.0","by/3.0")],
["Medical Segmentation Decathlon, King's College London","http://medicaldecathlon.com/","corazón. Estas imágenes adaptadas se comparten con la misma licencia, "+cp("CC BY-SA 4.0","by-sa/4.0")],
["Acosta Batlle y col., The elbow: review of anatomy, Insights into Imaging 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC6447645","codo, figuras 8, 14 y 17 adaptadas, "+cp("CC BY 4.0","by/4.0")],
["Cingoz y col., lateral osteochondral lesion of the talus, Medicine 2025","https://pmc.ncbi.nlm.nih.gov/articles/PMC12303463","tobillo, figuras 1, 2 y 5 adaptadas, "+cp("CC BY 4.0","by/4.0")],
["Rosskopf y col., The Charcot foot, Insights into Imaging 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC6682845","pie sagital, figura 15 adaptada, "+cp("CC BY 4.0","by/4.0")],
["Ablimit y col., MRI of the Lisfranc ligament, J Orthop Surg Res 2018","https://pmc.ncbi.nlm.nih.gov/articles/PMC6233577","pie, eje corto y largo, figura 1 adaptada, "+cp("CC BY 4.0","by/4.0")],
["Pennig y col., REACT for extracranial arteries, Clin Neuroradiol 2020","https://pmc.ncbi.nlm.nih.gov/articles/PMC8463375","vasos del cuello, figuras 1 y 2 adaptadas, "+cp("CC BY 4.0","by/4.0")],
["Lausanne TOF-MRA Aneurysm Cohort, Di Noto y col.","https://openneuro.org/datasets/ds003949","angiografía cerebral, "+cp("CC0","zero/1.0").replace("licenses","publicdomain")]];
const VISTAS={estudios:["Estudios",inicio,"M4 6h16M4 12h16M4 18h10"],contraste:["Contraste",contraste,"M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"],seguridad:["Seguridad",seguridad,"M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4"],calcular:["Calcular",calcular,"M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"],mio:["Mis cosas",mio,"M6 3h12v18l-6-4-6 4z"]}, OCULTAS={secuencias,reco3d};
const vista=()=>location.hash.slice(1)||"estudios";
let tBor=0,sube={};let ant=null;
function pintar(quieto){
  const v=vista(), y=scrollY; if(ant&&!quieto)sube[ant]=y;
  const e=porId[v]; if(e)ficha(e,quieto);else if(OCULTAS[v])OCULTAS[v]();else(VISTAS[v]||VISTAS.estudios)[1]();
  document.body.className=(v==="seguridad"||(v!=="contraste"&&datos.modo==="rm"))?"rm":"tc";
  $("nav").innerHTML=Object.entries(VISTAS).map(([k,x])=>`<a href="#${k}" ${k===v||(k==="estudios"&&(e||!VISTAS[v]))?"aria-current=page":""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${x[2]}"/></svg>${x[0]}</a>`).join("");
  if(!quieto){scrollTo(0,v==="estudios"?sube.estudios||0:0)} ant=v;
}
addEventListener("hashchange",()=>pintar());
history.scrollRestoration="manual";
document.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-fav],[data-modo],[data-r],[data-plano],[data-paso],[data-capa],[data-mas],[data-mv],#editar,#edok,#edno,#edor,#instalar,#borrar,#zlimpia,#copiar,#recuperar"); if(!b)return;
  if(b.dataset.fav){const i=b.dataset.fav,v=!datos.fav[i]?.v;datos.fav[i]={v,m:Date.now()};document.querySelectorAll(`[data-fav="${i}"]`).forEach(x=>x.setAttribute("aria-pressed",v));guardar(i)}
  else if(b.dataset.modo){datos.modo=b.dataset.modo;reg=null;local();pintar(true)}
  else if(b.dataset.r!==undefined){reg=b.dataset.r&&b.dataset.r!==reg?b.dataset.r:null;inicio()}
  else if(b.dataset.plano){plano=+b.dataset.plano;$("planos").innerHTML=planos(vista())}
  else if(b.dataset.paso){paso=+b.dataset.paso;$("posic").innerHTML=posicion(vista());document.querySelector(`[data-paso="${paso}"]`).focus({preventScroll:true})}
  else if(b.dataset.capa){if(b.dataset.capa==="ref")verRefs=!verRefs;else verCortes=!verCortes;$("planos").innerHTML=planos(vista())}
  else if(b.id==="editar"){editando=vista();pintar(true);scrollTo(0,0)}
  else if(b.dataset.mas){ev.preventDefault();const g=b.dataset.mas;$("g-"+g).insertAdjacentHTML("beforeend",filaEd(g,{},g==="seq"?FSEC:FFAS));$("g-"+g).lastElementChild.querySelector("input").focus()}
  else if(b.dataset.mv){ev.preventDefault();const f=b.closest(".fila"),m=+b.dataset.mv;if(!m)f.remove();else if(m<0)f.previousElementSibling?.before(f);else f.nextElementSibling?.after(f);guardaBorr()}
  else if(b.id==="edno"){ev.preventDefault();cierraEd()}
  else if(b.id==="edok"){ev.preventDefault();const id=editando,antes=datos.edic[id];datos.edic[id]={v:leer(id),m:Date.now()};
    if(!local()){if(antes)datos.edic[id]=antes;else delete datos.edic[id];estado("No se pudo guardar: el teléfono no tiene espacio o bloquea el almacenamiento.");return}
    guardar(id);cierraEd("Protocolo guardado.")}
  else if(b.id==="edor"){ev.preventDefault();if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Tocá de nuevo para borrar tus cambios";return}const id=editando;datos.edic[id]={v:{},m:Date.now()};local();guardar(id);cierraEd("Volviste al protocolo original.")}
  else if(b.id==="instalar")instalar();
  else if(b.id==="borrar"){q="";inicio();$("q").focus()}
  else if(b.id==="zlimpia"){document.querySelectorAll(".chk input").forEach(i=>i.checked=false);tamizar();scrollTo(0,0)}
  else if(b.id==="copiar"){const t=JSON.stringify({notas:datos.notas,fav:datos.fav,edic:Object.fromEntries(Object.keys(datos.edic).filter(editado).map(i=>[i,datos.edic[i]]))});$("resp").value=t;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>estado("Copiado."),()=>{$("resp").select();estado("Seleccionado: copialo a mano.")})}
  else if(b.id==="recuperar"){try{const d=JSON.parse($("resp").value);if(!d.notas||!d.fav)throw 0;let n=0,p=0;
      for(const i in porId){const a=d.notas[i],f=d.fav[i];if(a&&typeof a.t==="string"){datos.notas[i]={t:a.t,m:Date.now()};n++}if(f&&typeof f.v==="boolean")datos.fav[i]={v:f.v,m:Date.now()};const x=d.edic?.[i];if(x?.v){datos.edic[i]={v:limpia(i,x.v),m:Date.now()};p++}if(a||f||x)guardar(i)}
      mio();estado("Recuperado. Notas: "+n+". Protocolos editados: "+p+".")}catch{estado("Ese texto no es una copia válida.")}}
});
document.addEventListener("input",ev=>{const t=ev.target;
  if(t.id==="q"){q=t.value;$("mapa").hidden=!!q;$("borrar").hidden=!q;resultados()}
  else if(t.closest("#edf")){clearTimeout(tBor);tBor=setTimeout(guardaBorr,400)}
  else if(t.id==="nota"){datos.notas[t.dataset.id]={t:t.value,m:Date.now()};guardar(t.dataset.id)}
  else if(t.closest(".chk"))tamizar();
  else if(vista()==="calcular")cuentas()});
document.addEventListener("submit",e=>e.preventDefault());
addEventListener("pagehide",guardaBorr);
if(borrador()&&vista()===borrador().id)editando=vista();
pintar(true);conectar();
if("serviceWorker"in navigator&&location.protocol==="https:"&&!window.claude&&self===top)navigator.serviceWorker.register("sw.js").catch(()=>{});
}
