const T={"n0": ["Inicio", "Home"], "n1": ["Proyectos", "Projects"], "n4": ["Cómo trabajo", "How I work"], "n2": ["Sobre mí", "About"], "n3": ["Contacto", "Contact"], "hi": ["Hola, soy", "Hi, I’m"], "h": ["Convierto problemas reales en software útil.", "I turn real problems into useful software."], "i": ["Soy desarrollador de software en Paraguay. Creo aplicaciones web y de escritorio, y pongo en marcha sistemas ERP en empresas.", "I’m a software developer in Paraguay. I build web and desktop apps, and I get ERP systems up and running in companies."], "v": ["Ver proyectos", "See my projects"], "p": ["Proyectos", "Projects"], "e1": ["Abrir la app", "Open app"], "e2": ["En desarrollo", "In development"], "e3": ["En línea", "Live"], "p1": ["Organiza tu día de estudio según el tiempo que tenés y te trae de vuelta cada tema antes de que lo olvides.", "Plans your study day around the time you have, and brings topics back before you forget them."], "q1": ["97 módulos. Funciona sin internet.", "97 modules. Works offline."], "p2": ["Escribís código, lo ejecutás y ves al instante si pasa las pruebas. Una lección corta por vez.", "Write code, run it and see right away if it passes the tests. One short lesson at a time."], "q2": ["En celular y computadora, sin instalar nada.", "On phone and desktop, nothing to install."], "a1": ["Empiezo por el problema, no por el código.", "I start with the problem, not the code."], "a2": ["Un sistema sirve cuando la gente lo usa sin pelearse con él. Por eso trabajo cerca de quienes lo van a usar, de principio a fin.", "Software is only useful when people can use it without a fight. So I work close to them, from start to finish."], "s1": ["Escucho", "Listen"], "d1": ["Me siento con quienes hacen el trabajo y entiendo cómo lo resuelven hoy.", "I sit down with the people doing the work and learn how they get it done today."], "s2": ["Prototipo", "Prototype"], "d2": ["Lo convierto en pantallas que pueden ver y corregir a tiempo.", "I turn it into screens they can see and correct early on."], "s3": ["Pruebo", "Test"], "d3": ["Busco lo que falla antes de que lo encuentre el usuario.", "I look for what breaks before a user finds it."], "s4": ["Acompaño", "Support"], "d4": ["Capacito al equipo y doy soporte hasta que el sistema es parte de su día.", "I train the team and stay with them until the system is part of their day."], "o1": ["Un pie en el negocio y otro en el código.", "One foot in business, the other in code."], "o2": ["Conozco cómo funciona una empresa por dentro: sus procesos, sus facturas y sus apuros. Eso me ayuda a construir lo que hace falta, sin vueltas.", "I know how a company works from the inside: its processes, its invoices, its deadlines. That helps me build what is needed, and skip what isn’t."], "b1": ["Sistemas ERP", "ERP systems"], "c1": ["Análisis, pruebas, capacitación y soporte de sistemas hechos en Oracle APEX.", "Analysis, testing, training and support for systems built on Oracle APEX."], "b2": ["Facturación electrónica", "Electronic invoicing"], "c2": ["Implementación y soporte con SIFEN, el sistema nacional de Paraguay.", "Setup and support with SIFEN, Paraguay’s national system."], "b3": ["Ingeniería en Informática", "Informatics Engineering"], "c3": ["Materias finalizadas en la Universidad Católica.", "Coursework completed at Universidad Católica."], "s": ["Tech stack", "Tech stack"], "f": ["¿Tenés un proyecto?", "Got a project?"], "j1": ["Hagámoslo.", "Let’s build it."], "g": ["Contame qué necesitás y empezamos por ahí.", "Tell me what you need and we’ll start from there."], "m": ["Email", "Email"], "k": ["\"software útil\"", "\"useful software\""], "cp": ["Copiar", "Copy"], "cq": ["Copiado", "Copied"], "w1": ["Frontend", "Frontend"], "w2": ["Bases de datos", "Databases"], "w3": ["Desktop", "Desktop"], "w4": ["Tools", "Tools"]};
const q=(s)=>[...document.querySelectorAll(s)];
function idioma(n){
  document.documentElement.lang=n?'en':'es';
  q('x-t').forEach(e=>{e.textContent=T[e.getAttribute('k')][n]});
  q('[data-al]').forEach(e=>e.setAttribute('aria-label',T[e.dataset.al][n]));
  q('.fl').forEach(b=>{const on=+b.dataset.l===n;b.setAttribute('aria-pressed',on);b.firstElementChild.src='img/f-'+(b.dataset.l==='1'?'us':'es')+(on?'-on':'-off')+'.png'});
  try{localStorage.setItem('idioma',n)}catch(e){}
}
q('.fl').forEach(b=>b.addEventListener('click',()=>idioma(+b.dataset.l)));
try{if(localStorage.getItem('idioma')==='0')idioma(0)}catch(e){}
const barra=document.querySelector('.ti'),portadas=[...barra.children],textos=q('.tx'),puntos=q('.do button');
let actual=0;
barra.addEventListener('scroll',()=>{
  let n=0,m=1e9;
  portadas.forEach((e,i)=>{const d=Math.abs(e.offsetTop-barra.scrollTop);if(d<m){m=d;n=i}});
  if(barra.scrollTop+barra.clientHeight>=barra.scrollHeight-2)n=portadas.length-1;
  if(n===actual)return;
  actual=n;[textos,puntos].forEach(l=>l.forEach((e,i)=>e.classList.toggle('on',i===n)));
},{passive:true});
puntos.forEach((b,i)=>b.addEventListener('click',()=>barra.scrollTo({top:portadas[i].offsetTop,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})));

const copia=document.querySelector('.cp');
copia.addEventListener('click',async()=>{
  const correo=copia.firstElementChild,aviso=copia.querySelector('x-t');
  try{await navigator.clipboard.writeText(correo.textContent)}
  catch(e){getSelection().selectAllChildren(correo);return}
  aviso.setAttribute('k','cq');aviso.textContent=T.cq[document.documentElement.lang==='en'?1:0];
  setTimeout(()=>{aviso.setAttribute('k','cp');aviso.textContent=T.cp[document.documentElement.lang==='en'?1:0]},2000);
});
if('IntersectionObserver' in window){
  const ver=q('.sec h2,.gs,.gr,.pa li,.fa div,.us,.fi .wr');
  q('.pa li').forEach((e,i)=>e.style.setProperty('--d',i*.09+'s'));
  ver.forEach(e=>e.classList.add('ve'));
  document.documentElement.classList.add('js');
  const ojo=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ya');ojo.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
  ver.forEach(e=>ojo.observe(e));
}

const cabecera=document.querySelector('.top'),lienzo=document.querySelector('.mx'),vistas=[...document.querySelector('.vistas').children];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
let vistaActual='',espera=0;
const fondo=()=>cabecera.classList.toggle('f',scrollY>24);
function mostrar(id){
  const destino=vistas.find(e=>e.id===id)||vistas[0];
  vistaActual=destino.id;
  vistas.forEach(e=>e.classList.toggle('v',e===destino));
  destino.querySelectorAll('.ve').forEach(e=>e.classList.add('ya'));
  q('.top nav a').forEach(a=>a.hash.slice(1)===vistaActual?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  scrollTo({top:0,behavior:'instant'});fondo();
  return destino;
}
function cambiar(id){
  clearTimeout(espera);
  const mover=()=>{const d=mostrar(id);d.tabIndex=-1;d.focus({preventScroll:true})};
  if(quieto){mover();return}
  lienzo.classList.add('sale');
  espera=setTimeout(()=>{mover();lienzo.classList.remove('sale')},170);
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  const id=a.getAttribute('href').slice(1);
  if(id===vistaActual){scrollTo({top:0,behavior:quieto?'auto':'smooth'});return}
  history.pushState({vista:id},'',location.pathname);
  cambiar(id);
});
addEventListener('popstate',e=>{const id=e.state?.vista??location.hash.slice(1);if(location.hash)history.replaceState({vista:id},'',location.pathname);cambiar(id)});
addEventListener('scroll',fondo,{passive:true});
history.scrollRestoration='manual';
{const id=location.hash.slice(1)||history.state?.vista||'';history.replaceState({vista:id},'',location.pathname);mostrar(id)}
