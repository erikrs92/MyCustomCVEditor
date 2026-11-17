const KEY='cv-maker-v1';
const defDesign={tpl:'modern',accent:'#2563eb',side:'#1e293b',font:'system-ui,sans-serif',fs:14,gap:14,egap:18,align:'justify',photo:true,plain:false,bars:false,jsonld:true,css:'',tstyle:'line',hcenter:false,divider:false,nameAcc:false,pbg:'#ffffff',dstyle:'auto',lvl:'auto',hdr:'plain',sidePos:'left',sideW:32,tone:'dark',pshape:'circle',ppos:'side',cpos:'side',edge:'none'};
const uid=()=>Math.random().toString(36).slice(2,9);
const defHead={name:'Tu Nombre Apellido',title:'Desarrollador de Software',email:'correo@ejemplo.com',phone:'+00 000 000 000',
  city:'Ciudad, País',web:'linkedin.com/in/tuusuario',photoData:''};
const mk=(title,type,extra={})=>({id:uid(),title,type,text:'',items:[],...extra});
const defSections=()=>[
  mk('Perfil','text',{text:'Profesional con experiencia en desarrollo de software, orientado a resultados y al trabajo en equipo.'}),
  mk('Experiencia','entries',{items:[{role:'Desarrollador Senior',org:'Empresa S.A.',dates:'2021 - Actualidad',desc:'Desarrollo de aplicaciones web.\nLiderazgo técnico de un equipo de 4 personas.'}]}),
  mk('Educación','entries',{items:[{role:'Ingeniería Informática',org:'Universidad Nacional',dates:'2015 - 2020',desc:''}]}),
  mk('Habilidades','tags',{text:'JavaScript, HTML, CSS, SQL, Git'}),
  mk('Idiomas','tags',{text:'Español (nativo), Inglés (B2)'})];
// Acepta datos con formato anterior (summary/exp/edu/skills/langs) y los convierte en secciones
function normalize(raw){
  raw=raw||{};
  const head={...defHead};Object.keys(defHead).forEach(k=>{if(raw[k]!==undefined)head[k]=raw[k]});
  let sections=raw.sections;
  if(!Array.isArray(sections)){
    const legacy=['summary','exp','edu','skills','langs'].some(k=>raw[k]!==undefined);
    if(!legacy)sections=defSections();
    else sections=[
      mk('Perfil','text',{text:raw.summary||''}),
      mk('Experiencia','entries',{items:raw.exp||[]}),
      mk('Educación','entries',{items:raw.edu||[]}),
      mk('Habilidades','tags',{text:raw.skills||''}),
      mk('Idiomas','tags',{text:raw.langs||''})];
  }
  sections=sections.map(x=>({id:x.id||uid(),title:x.title||'',type:x.type||'text',text:x.text||'',items:x.items||[],inline:!!x.inline,tsize:x.tsize,ssize:x.ssize,zone:x.zone||'auto',width:x.width||'full',cols:x.cols||'1',tstyle:x.tstyle||'auto',lvl:x.lvl||'auto',...(typeof x.sectionKey==='string'?{sectionKey:x.sectionKey}:{})}));
  return {...head,sections};
}
let state;
try{state=JSON.parse(localStorage.getItem(KEY))}catch{}
state=state||{};
state.data=normalize(state.data);
state.design={...defDesign,...state.design};
state.design.designId||=state.design.tpl;

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const t=I18n.text;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chips=s=>s.split(',').map(x=>x.trim()).filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('');

// **texto** va en negrita; las líneas "Reconocimiento(s) ...:" resaltan su etiqueta automáticamente
function fmt(t){
  return t.split('\n').map(l=>{
    let h=esc(l).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
    if(!h.includes('<strong>'))h=h.replace(/^(\s*[->•]*\s*)(reconocimientos?\b[^:]*:)/i,'$1<strong class="rec">$2</strong>');
    return h;
  }).join('\n');
}
function entries(list,inline,ts,ss){
  return list.map(e=>`<div class="entry${inline?' inline':''}" style="--etsize:${ts};--essize:${ss}"><b>${esc(e.role)}</b><small><span class="eo">${esc(e.org)}</span>${e.dates?`<span class="ed">${esc(e.dates)}</span>`:''}</small>${e.desc?`<p>${fmt(e.desc)}</p>`:''}</div>`).join('');
}
const AS=new Set(['cinta','gris','color','foto','franja']),BS=new Set(['linea','barra','limpia','serif','centro','etiq']);
const PAL={free:['#0f766e','#1f2937'],cinta:['#7c3aed','#ede9fe'],gris:['#0d9488','#4b5563'],color:['#15803d','#15803d'],foto:['#6b21a8','#6b21a8'],franja:['#d97706','#d97706'],linea:['#15803d'],barra:['#b45309'],limpia:['#111827'],serif:['#7f1d1d'],centro:['#be185d'],etiq:['#4f46e5']};
const isEmpty=x=>x.type==='entries'?!x.items.length:!x.text.trim();
function render(){
  const d=state.data,g=state.design,page=$('#page');
  syncDesignAssets();
  page.style.cssText=`--accent:${g.accent};--side:${g.side};--fs:${g.fs}px;--gap:${g.gap}px;--egap:${g.egap}px;--talign:${g.align};background:${g.pbg};font-family:${g.font}`;
  $('#customCss').textContent=g.css;
  const ats=g.tpl==='ats',plain=g.plain||ats;
  const photo=g.photo&&!ats&&d.photoData?`<img class="photo" src="${d.photoData}" alt="">`:'';
  const contact=[d.email,d.phone,d.city,d.web].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('');
  const LAB=new Set(['barra','etiq']);
  const free=g.tpl==='free';
  const tcls=x=>{const t=x.tstyle&&x.tstyle!=='auto'?x.tstyle:(free&&g.tstyle!=='auto'?g.tstyle:'');return t?' ts-'+t:''};
  const body=x=>{
    if(x.type==='entries')return entries(x.items,x.inline,x.tsize??(x.inline?1:1.1),x.ssize??.85);
    if(x.type==='tags'){
      const lv=plain?'text':(x.lvl&&x.lvl!=='auto'?x.lvl:g.lvl!=='auto'?g.lvl:g.bars?'bars':'chips');
      const it=split(x.text).map(t=>{const m=t.match(/^(.*?)\s*:\s*(\d{1,3})$/);return {n:m?m[1]:t,v:m?Math.min(+m[2],100):80}});
      if(lv==='bars')return `<div class="bars">${it.map(t=>`<div class="bar"><span>${esc(t.n)}</span><i style="--lv:${t.v}%"></i></div>`).join('')}</div>`;
      if(lv==='dots')return `<div class="dots">${it.map(t=>`<div class="dt"><span>${esc(t.n)}</span><i>${[1,2,3,4,5].map(k=>`<u${k<=Math.round(t.v/20)?' class="on"':''}></u>`).join('')}</i></div>`).join('')}</div>`;
      if(lv==='list')return `<ul class="lst">${it.map(t=>`<li>${esc(t.n)}</li>`).join('')}</ul>`;
      if(lv==='text')return `<p>${esc(it.map(t=>t.n).join(', '))}</p>`;
      return `<div class="chips">${it.map(t=>`<span>${esc(t.n)}</span>`).join('')}</div>`;
    }
    return `<p>${fmt(x.text)}</p>`;
  };
  const sec=x=>{
    if(isEmpty(x))return '';
    const h=`<h2>${esc(I18n.heading(x.title))}</h2>`,c=`w-${x.width||'full'}${tcls(x)}`;
    if(LAB.has(g.tpl))return `<section class="${c}"><div class="sx">${h}<div class="sb">${body(x)}</div></div></section>`;
    return `<section class="${c}">${h}<div class="sb c${x.cols||1}">${body(x)}</div></section>`;
  };
  const Z=l=>`<div class="zone">${l.map(sec).join('')}</div>`;
  const all=Z(d.sections);
  const head=`<h1>${esc(d.name)}</h1><div class="role">${esc(d.title)}</div>`;
  let html;
  const tagsH=Z(d.sections.filter(x=>x.type==='tags'));
  const othersH=Z(d.sections.filter(x=>x.type!=='tags'));
  if(free){
    const noSide=g.sidePos==='none',zs={head:[],side:[],main:[],foot:[]};
    d.sections.forEach(x=>{let z=x.zone&&x.zone!=='auto'?x.zone:(x.type==='tags'?'side':'main');if(z==='side'&&noSide)z='main';zs[z].push(x)});
    const pHead=noSide||g.ppos==='head',cHead=noSide||g.cpos==='head',dkH=g.hdr==='band'||g.hdr==='dark';
    const cs=`<section class="${g.tstyle!=='auto'?'ts-'+g.tstyle:''}"><h2>${t('Contacto')}</h2><div class="sb"><div class="contact">${contact}</div></div></section>`;
    const presetClass=/^preset-(\d+)$/.exec(g.designId||'');
    html=`<div class="cv t-free ps-${g.pshape} edge-${g.edge}${g.divider?' dv':''}${g.nameAcc?' na':''}${presetClass?' preset-'+presetClass[1]:''}" style="--sw:${g.sideW}%"><header class="fh h-${g.hdr}${dkH?' dk':''}${g.hcenter?' hc':''}"><div class="hrow">${pHead?photo:''}<div>${head}${cHead?`<div class="contact">${contact}</div>`:''}</div></div>${zs.head.length?Z(zs.head):''}</header><div class="fb${g.sidePos==='right'?' sr':''}">${noSide?'':`<aside class="tn-${g.tone}${g.tone==='dark'||g.tone==='accent'?' dk':''}">${pHead?'':photo}${cHead?'':cs}${Z(zs.side)}</aside>`}<main>${Z(zs.main)}</main></div>${zs.foot.length?`<footer class="ft">${Z(zs.foot)}</footer>`:''}</div>`;
  }else if(AS.has(g.tpl)){
    html=`<div class="cv t-A v-${g.tpl}"><aside>${photo}<h2>${t('Contacto')}</h2><div class="contact">${contact}</div>${tagsH}</aside><div class="xh">${head}</div><main>${othersH}</main></div>`;
  }else if(BS.has(g.tpl)){
    html=`<div class="cv t-B v-${g.tpl}"><div class="xh"><div>${head}<div class="contact">${contact}</div></div>${photo}</div>${all}</div>`;
  }else if(g.tpl==='banner'){
    html=`<div class="cv t-banner"><header>${photo}<div class="hd"><h1>${esc(d.name)}</h1><div class="role">${esc(d.title)}</div><div class="contact">${contact}</div></div></header><div class="cols"><aside>${tagsH}</aside><main>${othersH}</main></div></div>`;
  }else if(g.tpl==='side'){
    html=`<div class="cv t-side"><aside>${photo}${head}<h2>${t('Contacto')}</h2><div class="contact">${contact}</div>${tagsH}</aside><main>${othersH}</main></div>`;
  }else if(g.tpl==='right'){
    html=`<div class="cv t-right"><header>${head}<div class="contact">${contact}</div></header>${all}</div>`;
  }else if(g.tpl==='modern'){
    const side=tagsH,mainHtml=othersH;
    html=`<div class="cv t-modern"><aside>${photo}<h2>${t('Contacto')}</h2><div class="contact">${contact}</div>${side}</aside><main>${head}${mainHtml}</main></div>`;
  }else if(g.tpl==='minimal'){
    html=`<div class="cv t-minimal">${photo}${head}<div class="contact">${contact}</div>${all}</div>`;
  }else if(ats){
    html=`<div class="cv t-ats">${head}<div class="contact">${contact}</div>${all}</div>`;
  }else{
    html=`<div class="cv t-classic"><header>${photo}<div>${head}<div class="contact">${contact}</div></div></header>${all}</div>`;
  }
  if(g.dstyle!=='auto')html=html.replace('class="cv ',`class="cv ds-${g.dstyle} `);
  page.innerHTML=html+(g.jsonld?`<script type="application/ld+json">${JSON.stringify(schemaOrg()).replace(/</g,'\\u003c')}<\/script>`:'');
  renderCheck();
  $('#fsv').textContent=g.fs;$('#gapv').textContent=g.gap;$('#egapv').textContent=g.egap;$('#swv').textContent=g.sideW;
  localStorage.setItem(KEY,JSON.stringify(state));
}

const split=s=>s.split(',').map(x=>x.trim()).filter(Boolean);
const findSec=(re,type)=>state.data.sections.find(x=>re.test(I18n.canonicalHeading(x.title))&&(!type||x.type===type));
function parts(){
  const sm=state.data.sections.find(x=>x.type==='text');
  const exp=findSec(/experienc|work|trabajo|laboral/i,'entries'),edu=findSec(/educaci|formaci|study|estudios/i,'entries');
  const sk=findSec(/habilid|skill|aptitud|tecnolog/i,'tags'),lg=findSec(/idioma|lang/i,'tags');
  return {summary:sm?sm.text:'',exp:exp?exp.items:[],edu:edu?edu.items:[],skills:sk?sk.text:'',langs:lg?lg.text:''};
}
function schemaOrg(){
  const d=state.data,p=parts();
  return {'@context':'https://schema.org','@type':'Person',name:d.name,jobTitle:d.title,email:d.email,telephone:d.phone,
    address:d.city,url:d.web,description:p.summary,knowsAbout:split(p.skills),knowsLanguage:split(p.langs),
    alumniOf:p.edu.map(e=>({'@type':'EducationalOrganization',name:e.org})),
    worksFor:p.exp[0]?{'@type':'Organization',name:p.exp[0].org}:undefined};
}
function jsonResume(){
  const d=state.data,p=parts();
  return {basics:{name:d.name,label:d.title,email:d.email,phone:d.phone,url:d.web,summary:p.summary,location:{city:d.city}},
    work:p.exp.map(e=>({name:e.org,position:e.role,startDate:e.dates,summary:e.desc})),
    education:p.edu.map(e=>({institution:e.org,studyType:e.role,startDate:e.dates})),
    skills:split(p.skills).map(n=>({name:n})),languages:split(p.langs).map(n=>({language:n}))};
}
function renderCheck(){
  const d=state.data,g=state.design,w=[],p=parts();
  if(['modern','banner','side'].includes(g.tpl))w.push('La barra lateral (2 columnas) puede desordenar la lectura del ATS.');
  if(g.tpl!=='ats'&&g.photo&&d.photoData)w.push('La foto puede ser ignorada o causar errores en el parser.');
  if(!g.plain&&g.tpl!=='ats'&&d.sections.some(x=>x.type==='tags'))w.push('Las etiquetas son menos fiables que el texto simple.');
  if(!d.email||!d.phone)w.push('Faltan email o teléfono.');
  if(!p.exp.length)w.push('No se detecta una sección de Experiencia (lista de entradas).');
  if(d.sections.some(x=>x.type==='entries'&&x.items.some(e=>!e.dates)))w.push('Hay entradas sin fechas.');
  if(g.css.trim())w.push('El CSS personalizado puede alterar la estructura.');
  $('#check').innerHTML='<b>Compatibilidad ATS</b><ul style="margin:6px 0 0;padding-left:18px">'+
    (w.length?w.map(x=>`<li class="warn">${esc(x)}</li>`).join(''):'<li class="ok">Sin problemas detectados.</li>')+'</ul>';
  I18n.translatePanel();
}
const TYPES={text:'Texto',entries:'Entradas',tags:'Etiquetas'};
const SEL=(i,f,cur,l)=>`<select data-s="${i}" data-f="${f}">${l.map(([k,v])=>`<option value="${k}"${k===cur?' selected':''}>${v}</option>`).join('')}</select>`;
const layoutBox=(x,i)=>`<details><summary>Diseño de esta sección</summary>
  <div class="row"><div><label>Zona (plantilla Libre)</label>${SEL(i,'zone',x.zone||'auto',[['auto','Automática'],['head','Cabecera'],['side','Barra lateral'],['main','Principal'],['foot','Pie de página']])}</div>
  <div><label>Ancho</label>${SEL(i,'width',x.width||'full',[['full','Completo'],['half','Mitad (junto a otra)'],['third','Un tercio']])}</div></div>
  <div class="row"><div><label>Columnas del contenido</label>${SEL(i,'cols',String(x.cols||1),[['1','1'],['2','2'],['3','3']])}</div>
  <div><label>Estilo de título</label>${SEL(i,'tstyle',x.tstyle||'auto',[['auto','General'],['line','Subrayado'],['thin','Línea fina'],['plain','Solo texto'],['fill','Fondo (etiqueta)'],['band','Fondo (banda)'],['box','Recuadro'],['left','A la izquierda'],['bar','Barra vertical'],['short','Línea corta'],['dot','Punto al margen'],['none','Sin título']])}</div></div>
  ${x.type==='tags'?`<label>Niveles</label>${SEL(i,'lvl',x.lvl||'auto',[['auto','General'],['chips','Etiquetas'],['bars','Barras'],['dots','Puntos'],['list','Lista'],['text','Texto']])}`:''}
</details>`;
function renderSections(){
  $('#sections').innerHTML=state.data.sections.map((x,i)=>{
    let body;
    if(x.type==='entries')body=`<label style="margin:0 0 6px"><input type="checkbox" style="width:auto" data-s="${i}" data-f="inline" ${x.inline?'checked':''}> Mostrar título y datos en una sola línea</label><label>Tamaño de los títulos de esta sección: <span class="tsv">${x.tsize??(x.inline?1:1.1)}</span>×</label><input type="range" min="0.8" max="1.8" step="0.05" data-s="${i}" data-f="tsize" value="${x.tsize??(x.inline?1:1.1)}"><label>Tamaño de empresa y fechas (2.º campo): <span class="tsv">${x.ssize??.85}</span>×</label><input type="range" min="0.6" max="1.4" step="0.05" data-s="${i}" data-f="ssize" value="${x.ssize??.85}">`+x.items.map((e,j)=>`<div class="item">
      <input data-s="${i}" data-j="${j}" data-f="role" placeholder="Cargo / Título" value="${esc(e.role)}">
      <div class="row"><input data-s="${i}" data-j="${j}" data-f="org" placeholder="Empresa / Institución" value="${esc(e.org)}">
      <input data-s="${i}" data-j="${j}" data-f="dates" placeholder="Fechas" value="${esc(e.dates)}"></div>
      <textarea data-s="${i}" data-j="${j}" data-f="desc" placeholder="Descripción (usa **texto** para negrita)">${esc(e.desc)}</textarea>
      <div class="row" style="margin-top:6px"><button class="btn gray" data-imv="${i}:${j}:-1">↑</button><button class="btn gray" data-imv="${i}:${j}:1">↓</button><button class="btn red" data-idel="${i}:${j}">Eliminar</button></div>
    </div>`).join('')+`<button class="btn" data-iadd="${i}">+ Añadir entrada</button>`;
    else body=`<textarea data-s="${i}" data-f="text" rows="${x.type==='text'?5:2}" placeholder="${x.type==='tags'?'Separadas por coma':'Escribe aquí'}">${esc(x.text)}</textarea>`;
    return `<div class="sec"><div class="sec-head"><span class="grip" draggable="true" data-grip="${i}" title="Arrastra para reordenar">⠿</span><input data-s="${i}" data-f="title" value="${esc(I18n.heading(x.title))}" placeholder="Título de la sección">
      <span class="tag">${TYPES[x.type]}</span>
      <button class="btn gray" data-smv="${i}:-1">↑</button><button class="btn gray" data-smv="${i}:1">↓</button><button class="btn red" data-sdel="${i}">✕</button></div>
      <div class="sec-body">${layoutBox(x,i)}${body}</div></div>`;
  }).join('');
  I18n.translatePanel();
}
function loadForm(){
  state.design.designId||=state.design.tpl;
  $$('[data-k]').forEach(el=>el.value=state.data[el.dataset.k]);
  $$('[data-d]').forEach(el=>{const v=state.design[el.dataset.d];el.type==='checkbox'?el.checked=v:el.value=v});
  const presetMatch=/^preset-(\d+)$/.exec(state.design.designId||'');
  if(presetMatch&&state.design.tpl==='free'){
    const option=`p${presetMatch[1]}`;
    if($(`[data-d="tpl"] option[value="${option}"]`))$('[data-d="tpl"]').value=option;
    $('#preset').value=presetMatch[1];
  }else $('#preset').value='';
  renderSections();render();
}

document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.k)state.data[t.dataset.k]=t.value;
  else if(t.dataset.d==='tpl'&&/^p\d+$/.test(t.value)){applyP(+t.value.slice(1));return}
  else if(t.dataset.d==='tpl'){state.design.tpl=t.value;state.design.designId=t.value;
    if(PAL[t.value]){const [a,sd]=PAL[t.value];state.design.accent=a;if(sd)state.design.side=sd;$$('[data-d=accent]')[0].value=state.design.accent;$$('[data-d=side]')[0].value=state.design.side}}
  else if(t.dataset.d){state.design[t.dataset.d]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;
  }
  else if(t.dataset.s!==undefined){
    const sec=state.data.sections[+t.dataset.s];
    if(t.dataset.j!==undefined)sec.items[+t.dataset.j][t.dataset.f]=t.value;else sec[t.dataset.f]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;
    if(t.type==='range')t.previousElementSibling.querySelector('.tsv').textContent=t.value;
  }else return;
  render();
});
const move=(a,i,s)=>{const j=i+s;if(j>=0&&j<a.length){[a[i],a[j]]=[a[j],a[i]];return true}};
document.addEventListener('click',e=>{
  const button=e.target.closest('button');if(!button)return;
  const secs=state.data.sections,D=button.dataset;
  if(D.t){$$('#tabs button').forEach(b=>b.classList.toggle('on',b===button));$$('.tab').forEach(x=>x.classList.toggle('on',x.id===D.t));return}
  let changed=true;
  if(D.iadd!==undefined)secs[+D.iadd].items.push({role:'',org:'',dates:'',desc:''});
  else if(D.idel!==undefined){const[i,j]=D.idel.split(':').map(Number);secs[i].items.splice(j,1)}
  else if(D.imv!==undefined){const[i,j,s]=D.imv.split(':').map(Number);changed=move(secs[i].items,j,s)}
  else if(D.sdel!==undefined){if(confirm(t('¿Eliminar la sección "{title}"?',{title:I18n.heading(secs[+D.sdel].title)})))secs.splice(+D.sdel,1);else changed=false}
  else if(D.smv!==undefined){const[i,s]=D.smv.split(':').map(Number);changed=move(secs,i,s)}
  else changed=false;
  if(changed){renderSections();render()}
});

const PRESET_BASE={tpl:'free',hdr:'plain',side:'#1e293b',sidePos:'left',tone:'none',pshape:'circle',ppos:'side',cpos:'side',edge:'none',sideW:32,tstyle:'line',dstyle:'auto',lvl:'auto',hcenter:false,divider:false,nameAcc:false,pbg:'#ffffff',font:'system-ui,sans-serif'};
const PRESETS=Object.entries(DESIGN_DATA).filter(([id])=>/^preset-\d+$/.test(id)).sort(([a],[b])=>Number(a.slice(7))-Number(b.slice(7))).map(([,entry])=>{const {designId,...design}=entry.config.design;return {n:entry.name,c:entry.category,...design}});
function syncDesignAssets(){
  const g=state.design,layout=$('#designLayoutCss'),variant=$('#designVariantCss'),img=$('#designThumbnail');
  const match=/^preset-(\d+)$/.exec(g.designId||'');
  const i=match?+match[1]:-1,validPreset=i>=0&&i<PRESETS.length&&g.tpl==='free';
  const base=['classic','modern','minimal','banner','side','right','cinta','gris','color','foto','franja','linea','barra','limpia','serif','centro','etiq','free','ats'].includes(g.tpl)?g.tpl:'classic';
  const layoutPath=`designs/${base}/style.css`;
  if(layout.getAttribute('href')!==layoutPath)layout.setAttribute('href',layoutPath);
  const variantPath=validPreset?DESIGN_DATA[`preset-${i}`].css:'';
  if((variant.getAttribute('href')||'')!==variantPath){if(variantPath)variant.setAttribute('href',variantPath);else variant.removeAttribute('href')}
  const thumbPath=validPreset?DESIGN_DATA[`preset-${i}`].thumbnail:`designs/${base}/thumbnail.svg`;
  const name=validPreset?t(PRESETS[i].n):$(`[data-d="tpl"] option[value="${base}"]`)?.textContent||base;
  if(img.dataset.path!==thumbPath){img.dataset.path=thumbPath;img.src=thumbPath}
  img.alt=t('Miniatura: {name}',{name});
  $('#designName').textContent=name;
  img.onerror=()=>{$('#designName').textContent=t('{name} (miniatura no encontrada)',{name})};
}
const applyP=i=>{const {n,c,...d}=PRESETS[i];Object.assign(state.design,PRESET_BASE,d);state.design.designId=`preset-${i}`;loadForm()};
{const cs=[...new Set(PRESETS.map(x=>x.c))];[$('#preset'),$('[data-d=tpl]')].forEach((sel,k)=>cs.forEach(c=>{const g=document.createElement('optgroup');g.label=k?'Estilo · '+c:c;PRESETS.forEach((x,i)=>{if(x.c===c)g.append(new Option(x.n,k?'p'+i:i))});sel.append(g)}))}
$('#preset').onchange=e=>{if(e.target.value==='')return;applyP(+e.target.value)};
function selectedDesignContent(){
  const g=state.design;
  const id=g.tpl==='free'&&/^preset-\d+$/.test(g.designId)?g.designId:g.tpl;
  const entry=DESIGN_DATA[id];
  if(!entry)throw new Error(`Design data not found: ${id}`);
  return entry;
}
function applyDesignContent(demo){
  try{
    const entry=selectedDesignContent();
    if(demo){
      if(!confirm(t('Esto reemplazará el contenido y los ajustes actuales con la demo de "{name}". Exporta tu JSON primero si deseas conservarlos. ¿Continuar?',{name:t(entry.name)})))return;
      state={
        data:normalize(structuredClone(entry.demo.data)),
        design:{...defDesign,...(entry.config.design.tpl==='free'?PRESET_BASE:{}),...entry.config.design}
      };
    }else{
      state.data.sections=DesignContent.applyLayout(state.data.sections,entry.config.sections,mk,I18n.canonicalHeading);
    }
    loadForm();
  }catch(error){
    alert(t('No se pudieron cargar los datos del diseño: {error}',{error:error.message}));
  }
}
$('#applyDesignLayout').onclick=()=>applyDesignContent(false);
$('#loadDesignDemo').onclick=()=>applyDesignContent(true);
let dragI=null;
document.addEventListener('dragstart',e=>{const g=e.target.closest&&e.target.closest('[data-grip]');if(!g)return;dragI=+g.dataset.grip;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','s');e.dataTransfer.setDragImage(g.closest('.sec'),10,10)});
document.addEventListener('dragover',e=>{if(dragI===null)return;const s=e.target.closest('.sec');if(s){e.preventDefault();$$('.sec').forEach(x=>x.classList.toggle('over',x===s))}});
document.addEventListener('drop',e=>{if(dragI===null)return;const s=e.target.closest('.sec');if(!s)return;e.preventDefault();const to=$$('.sec').indexOf(s),secs=state.data.sections;secs.splice(to,0,secs.splice(dragI,1)[0]);dragI=null;renderSections();render()});
document.addEventListener('dragend',()=>{dragI=null;$$('.sec').forEach(x=>x.classList.remove('over'))});
$('#addSection').onclick=()=>{
  const type=$('#newType').value;
  state.data.sections.push(mk(t('Nueva sección'),type,type==='entries'?{items:[{role:'',org:'',dates:'',desc:''}]}:{}));
  renderSections();render();
  const box=$('#forms');box.scrollTop=box.scrollHeight;
};
$('#photoFile').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{state.data.photoData=r.result;state.design.photo=true;loadForm()};
  r.onerror=()=>alert(t('No se pudo leer la foto. Intenta seleccionar el archivo de nuevo.'));
  r.readAsDataURL(f);
};
$('#resetDesign').onclick=()=>{state.design=structuredClone(defDesign);state.design.designId=state.design.tpl;loadForm()};
$('#print').onclick=()=>window.print();
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click()}
$('#export').onclick=()=>download('cv.json',JSON.stringify(state,null,2),'application/json');
$('#exportJR').onclick=()=>download('resume.json',JSON.stringify(jsonResume(),null,2),'application/json');
$('#import').onclick=()=>$('#importFile').click();
$('#importFile').onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  f.text().then(content=>{try{const s=JSON.parse(content);state={data:normalize(s.data),design:{...defDesign,...s.design}};loadForm()}catch{alert(t('Archivo no válido'))}});
};
async function pdfColumns(file){
  pdfjsLib.GlobalWorkerOptions.workerSrc='lib/pdf.worker.min.js';
  const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;
  const side=[],main=[];
  for(let n=1;n<=pdf.numPages;n++){
    const page=await pdf.getPage(n),w=page.getViewport({scale:1}).width;
    const items=(await page.getTextContent()).items.filter(i=>i.str.trim());
    for(const [col,test] of [[side,x=>x<w*.33],[main,x=>x>=w*.33]]){
      const rows=[];
      items.filter(i=>test(i.transform[4])).forEach(i=>{
        const y=i.transform[5],row=rows.find(r=>Math.abs(r.y-y)<3);
        row?row.items.push(i):rows.push({y,items:[i]});
      });
      rows.sort((a,b)=>b.y-a.y).forEach(r=>col.push(r.items.sort((a,b)=>a.transform[4]-b.transform[4]).map(i=>i.str).join(' ').replace(/\s+/g,' ').trim()));
    }
  }
  return parseLinkedIn(side,main);
}
$('#importPdf').onclick=()=>$('#pdfFile').click();
$('#pdfFile').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  if(!confirm(t('Esto reemplazará el contenido actual del CV con los datos del PDF. ¿Continuar?')))return;
  try{
    const d=await pdfColumns(f);
    if(!d.name&&!d.exp.length)throw new Error('vacío');
    state.data=normalize({...state.data,...d,sections:undefined});
    loadForm();
    alert(t('PDF importado. Revisa los datos: el formato de LinkedIn varía y puede requerir ajustes.'));
  }catch(err){alert(t('No se pudo leer el PDF. Asegúrate de que sea el PDF de perfil de LinkedIn ("Guardar como PDF").'))}
};
$('#exportHtml').onclick=()=>{
  const css=[...document.styleSheets].flatMap(s=>[...s.cssRules].map(r=>r.cssText)).join('\n');
  const p=$('#page');
  download('cv.html',`<!DOCTYPE html><html lang="es"><meta charset="UTF-8"><title>${esc(state.data.name)}</title><style>body{margin:0;background:#fff;display:block;height:auto}#panel{display:none}${css}</style><body><div id="page" style="${p.getAttribute('style')}">${p.innerHTML}</div></body></html>`,'text/html');
};

const PK='cv-panel-v1',panel=$('#panel');
let pos=JSON.parse(localStorage.getItem(PK)||'{}');
function applyPanel(){
  const f=!!pos.floating;
  panel.classList.toggle('floating',f);
  $('#dock').textContent=t(f?'Acoplar':'Flotar');
  if(f){
    const w=Math.min(pos.w||420,innerWidth),h=Math.min(pos.h||innerHeight*.8,innerHeight);
    panel.style.width=w+'px';panel.style.height=h+'px';
    panel.style.left=Math.max(0,Math.min(pos.x??40,innerWidth-80))+'px';
    panel.style.top=Math.max(0,Math.min(pos.y??40,innerHeight-40))+'px';
  }else{panel.style.height='';panel.style.left=panel.style.top='';if(pos.dw)panel.style.width=pos.dw+'px'}
}
const savePanel=()=>localStorage.setItem(PK,JSON.stringify(pos));
$('#dock').onclick=()=>{pos.floating=!pos.floating;if(pos.floating){const b=panel.getBoundingClientRect();pos.x=b.left+20;pos.y=b.top+20;pos.w=b.width}applyPanel();savePanel()};
$('#dragbar').addEventListener('pointerdown',e=>{
  if(e.target.closest('button'))return;
  if(!pos.floating){pos.floating=true;const b=panel.getBoundingClientRect();pos.w=b.width;pos.h=innerHeight*.8;pos.x=b.left;pos.y=b.top;applyPanel()}
  const dx=e.clientX-panel.offsetLeft,dy=e.clientY-panel.offsetTop,bar=e.currentTarget;
  bar.setPointerCapture(e.pointerId);
  const mv=ev=>{pos.x=Math.max(0,Math.min(ev.clientX-dx,innerWidth-80));pos.y=Math.max(0,Math.min(ev.clientY-dy,innerHeight-40));panel.style.left=pos.x+'px';panel.style.top=pos.y+'px'};
  const up=()=>{bar.removeEventListener('pointermove',mv);bar.removeEventListener('pointerup',up);savePanel()};
  bar.addEventListener('pointermove',mv);bar.addEventListener('pointerup',up);
});
new ResizeObserver(()=>{
  const b=panel.getBoundingClientRect();
  if(pos.floating){pos.w=b.width;pos.h=b.height}else pos.dw=b.width;
  savePanel();
}).observe(panel);
$('#uiLanguage').onchange=e=>{
  I18n.setLanguage(e.target.value);
  I18n.translatePanel();
  applyPanel();
  renderSections();
  render();
};
I18n.translatePanel();
applyPanel();
loadForm();
