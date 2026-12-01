/* SkillUp · Fase 1 — frontend con localStorage (demo). La persistencia definitiva vendrá con el backend. */
const API=window.SKILLUP_API||""; // URL del backend (config.js)
const ROUTES={html:"Fundamentos web",js:"JavaScript",python:"Python"};
// Rangos de XP por nivel (ajustables): [XP mínimo, nombre]
const LEVELS=[[0,"Explorador"],[100,"Aprendiz"],[250,"Creador"],[450,"Desarrollador"],[750,"Maestro"],[1100,"Innovador"]];
// [id, ruta, título, descripción, pregunta, opciones, índice correcto, xp, explicación]
const RAW=[
["link","html","Etiqueta misteriosa","Reconoce una etiqueta esencial de HTML.","¿Qué etiqueta HTML se utiliza para crear un enlace a otra página?",["<link>","<a>","<href>","<url>"],1,40,"¡Correcto! La etiqueta <a> crea enlaces; href indica el destino."],
["heading","html","Un título importante","Elige la etiqueta del título principal.","¿Cuál es la etiqueta semántica para el título principal de una página?",["<title>","<h1>","<head>","<header>"],1,40,"¡Eso es! <h1> es el encabezado principal visible."],
["style","html","Dale color","Una pregunta rápida sobre estilos.","¿Qué tecnología se usa principalmente para cambiar colores y estilos de una página?",["HTML","CSS","SQL","Git"],1,40,"¡Bien! CSS controla la presentación visual."],
["cssbox","html","Cajas con estilo","Espacios en CSS.","¿Qué propiedad CSS agrega espacio dentro de un elemento, entre el contenido y su borde?",["margin","padding","gap","border"],1,40,"padding es el espacio interno; margin es el externo."],
["variable","js","Caja de valores","Practica variables en JavaScript.","¿Qué palabra puedes usar para declarar una variable que puede cambiar?",["const","let","fixed","change"],1,50,"¡Correcto! let permite reasignar el valor."],
["event","js","¡Haz clic!","Responde a una acción del usuario.","¿Qué método escucha un evento en un elemento del DOM?",["addEventListener()","listenNow()","onAction()","watchClick()"],0,50,"addEventListener() registra una función para responder a un evento."],
["func","js","Mi primera función","Bloques de código reutilizables.","¿Cuál es la forma correcta de declarar una función en JavaScript?",["function saludar(){}","def saludar():","fn saludar(){}","func saludar[]"],0,50,"En JavaScript se usa la palabra function."],
["array","js","Listas en JS","Trabaja con arreglos.","Si lista=[\"a\",\"b\",\"c\"], ¿qué devuelve lista[1]?",["\"a\"","\"b\"","\"c\"","undefined"],1,50,"Los índices empiezan en 0, así que lista[1] es el segundo elemento."],
["htmlimg","html","Imágenes","Muestra una imagen.","¿Qué atributo de <img> describe la imagen para lectores de pantalla?",["src","alt","title","href"],1,40,"alt da un texto alternativo, importante para la accesibilidad."],
["csssel","html","Selectores","Apunta a elementos.","¿Qué símbolo se usa en CSS para seleccionar una clase?",["#",".","@","*"],1,40,"La clase se selecciona con punto (.clase); el id con #."],
["jsif","js","Decisiones","Condicionales.","¿Qué estructura ejecuta código solo si una condición es verdadera?",["if","for","import","return"],0,50,"if evalúa una condición y ejecuta su bloque si es verdadera."],
["jsdom","js","Encuentra elementos","Trabaja con el DOM.","¿Qué método selecciona el primer elemento que coincide con un selector CSS?",["getAll()","querySelector()","findOne()","select()"],1,50,"querySelector() devuelve el primer elemento que coincide."],
["pyif","python","Decisiones en Python","Condicionales.","¿Qué símbolo va al final de la línea de un if en Python?",[";",":","{","."],1,50,"La línea del if termina con dos puntos y el bloque va indentado."],
["pyfunc","python","Funciones en Python","Reutiliza código.","¿Qué palabra define una función en Python?",["function","def","fn","define"],1,50,"def define una función."],
["logic","python","Lógica rápida","Piensa como programador.","Si x = 4 y luego x = x + 3, ¿cuánto vale x?",["4","7","12","43"],1,40,"El valor inicial era 4; al sumarle 3 queda 7."],
["pyprint","python","Hola, Python","Tu primera salida en pantalla.","¿Qué función muestra texto en pantalla en Python?",["echo()","print()","console.log()","show()"],1,40,"print() muestra texto o valores en la consola."],
["pyloop","python","Ciclos","Repite acciones.","¿Qué palabra inicia un ciclo que recorre una lista en Python?",["for","loop","each","repeat"],0,50,"for recorre cada elemento de una secuencia."],
["pylist","python","Listas en Python","Guarda varios valores.","¿Cómo se crea una lista en Python?",["(1, 2, 3)","{1, 2, 3}","[1, 2, 3]","<1, 2, 3>"],2,50,"Las listas usan corchetes []. Los paréntesis crean tuplas."],
["htmllist","html","Listas","Organiza elementos.","¿Qué etiqueta crea una lista con viñetas?",["<ol>","<ul>","<li>","<list>"],1,40,"<ul> crea listas con viñetas; <ol> las numera y <li> es cada elemento."],
["htmlform","html","Formularios","Recoge datos del usuario.","¿Qué etiqueta crea un campo donde el usuario escribe una línea de texto?",["<text>","<input>","<field>","<write>"],1,40,"<input> con type=\"text\" crea un campo de texto."],
["cssflex","html","Flexbox","Alinea elementos.","¿Qué declaración activa Flexbox en un contenedor?",["display: flex;","flex: container;","layout: flex;","position: flex;"],0,50,"display: flex convierte al contenedor en flexible."],
["csshover","html","Efecto al pasar el mouse","Pseudo-clases.","¿Qué pseudo-clase aplica estilos cuando el mouse está sobre un elemento?",[":active",":hover",":focus",":over"],1,50,":hover se activa al pasar el cursor."],
["htmlsem","html","HTML semántico","Etiquetas con significado.","¿Qué etiqueta representa el menú de navegación principal de un sitio?",["<menu>","<nav>","<links>","<aside>"],1,40,"<nav> agrupa los enlaces de navegación principales."],
["cssmedia","html","Diseño responsive","Adáptate a cualquier pantalla.","¿Qué regla CSS aplica estilos solo en ciertos tamaños de pantalla?",["@screen","@media","@responsive","@size"],1,60,"@media permite estilos distintos según el ancho de pantalla."],
["jsconst","js","Constantes","Valores fijos.","¿Qué pasa si intentas reasignar una variable declarada con const?",["Cambia sin problema","Da un error","Se vuelve undefined","Se borra"],1,50,"const no permite reasignar: JavaScript lanza un error."],
["jstypeof","js","Tipos de datos","Conoce tus valores.","¿Qué devuelve typeof \"hola\"?",["\"text\"","\"string\"","\"char\"","\"word\""],1,50,"Los textos son de tipo string."],
["jsloop","js","Ciclos for","Repite acciones.","¿Cuántas veces se ejecuta for(let i=0; i<3; i++){}?",["2","3","4","Infinitas"],1,50,"i toma los valores 0, 1 y 2: son 3 repeticiones."],
["jsmap","js","Transformar listas","Métodos de arreglos.","¿Qué método crea un arreglo nuevo aplicando una función a cada elemento?",["forEach()","map()","push()","find()"],1,60,"map() devuelve un arreglo nuevo con el resultado de cada elemento."],
["jseq","js","Comparaciones","Igualdad estricta.","¿Qué devuelve 5 === \"5\"?",["true","false","undefined","Error"],1,60,"=== compara valor y tipo: un número y un texto no son iguales."],
["jsobj","js","Objetos","Agrupa datos.","Si user = {nombre: \"Ana\"}, ¿cómo lees el nombre?",["user.nombre","user[nombre()]","user->nombre","nombre.user"],0,50,"Se accede a una propiedad con punto: user.nombre."],
["pyvar","python","Variables","Guarda valores.","¿Cuál es una forma válida de crear una variable en Python?",["int edad = 15","edad = 15","var edad = 15","let edad = 15"],1,40,"En Python basta con nombre = valor, sin declarar el tipo."],
["pyinput","python","Pedir datos","Interactúa con el usuario.","¿Qué función lee el texto que escribe el usuario?",["scan()","input()","read()","get()"],1,40,"input() pide un texto al usuario y lo devuelve."],
["pyrange","python","range()","Cuenta con ciclos.","¿Qué números genera range(3)?",["1, 2, 3","0, 1, 2","0, 1, 2, 3","3, 2, 1"],1,50,"range(3) produce 0, 1 y 2."],
["pylen","python","Longitud","Mide colecciones.","¿Qué devuelve len([4, 8, 15])?",["2","3","15","27"],1,40,"len() cuenta los elementos: hay 3."],
["pydict","python","Diccionarios","Pares clave-valor.","Si d = {\"a\": 1}, ¿qué devuelve d[\"a\"]?",["\"a\"","1","None","Error"],1,60,"Se accede al valor usando su clave."],
["pyindent","python","Indentación","Bloques de código.","¿Cómo delimita Python los bloques de código?",["Con llaves { }","Con indentación (espacios)","Con paréntesis ( )","Con punto y coma ;"],1,60,"En Python la indentación define qué líneas pertenecen al bloque."]
];
// Las opciones se mezclan en cada carga para que la respuesta correcta no esté siempre en el mismo lugar
const challengeData=RAW.map(([id,type,title,description,question,options,answer,xp,explanation])=>{
  const ok=options[answer],o=[...options].sort(()=>Math.random()-.5);
  return {id,type,title,description,question,options:o,answer:o.indexOf(ok),xp,explanation};
});

const USER=localStorage.getItem("skillupUser"); // sesión de DEMO (sin contraseña); la autenticación real llega con el backend
// Retos de escribir código. [id, ruta, tipo, título, descripción, enunciado, código, respuestas aceptadas, xp, explicación, pista]
// tipo: "fill" = completar el código · "fix" = encontrar el error
const CODE=[
["htmlfilla","html","fill","Enlace en pestaña nueva","Atributos de enlaces.","Completa el código para que el enlace se abra en una pestaña nueva.",'<a href="https://skillup.dev" ___="_blank">Ir</a>',["target"],40,'target="_blank" abre el enlace en una pestaña nueva.',"Es un atributo de 6 letras que indica dónde abrir el enlace."],
["cssfill","html","fill","Centra el título","Alineación de texto.","Completa la regla para centrar el texto del título.","h1 { text-align: ___; }",["center"],40,"text-align: center centra el texto horizontalmente.","Es la palabra en inglés para «centro»."],
["htmlfix","html","fix","Lista sin cerrar","Cierra bien las etiquetas.","Este código tiene un error. Escribe la etiqueta de cierre que falta.","<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n",["</ul>"],50,"Toda lista <ul> debe cerrarse con </ul>.","Falta cerrar la lista, no sus elementos."],
["cssfix","html","fix","Propiedad inventada","Corrige la propiedad.","Esta regla no funciona. Escribe la propiedad correcta para cambiar el color del texto.","p { text-color: red; }",["color"],50,"La propiedad correcta es color; text-color no existe en CSS.","Es una sola palabra, sin guion."],
["jsfillcl","js","fill","Muestra en consola","Imprime un valor.","Completa el código para mostrar «Hola» en la consola.",'console.___("Hola");',["log"],40,"console.log() imprime valores en la consola.","Son tres letras."],
["jsfillfn","js","fill","Función flecha","Funciones flecha.","Completa la función flecha que devuelve el doble de n.","const doble = n ___ n * 2;",["=>"],50,"=> separa los parámetros del cuerpo en una función flecha.","Parece una flecha que apunta a la derecha."],
["jsfixeq","js","fix","Comparar, no asignar","= frente a ===.","Este if tiene un error. Escribe la condición correcta (lo que va dentro del paréntesis).",'let edad = 15;\nif (edad = 18) {\n  console.log("Mayor");\n}',["edad===18","edad==18"],60,"Un solo = asigna. Para comparar se usa == o ===.","Ahora asigna un valor en lugar de comparar."],
["jsfixlet","js","fix","Constante que cambia","const y let.","Este código da error. Escribe la palabra clave con la que se debe declarar total para poder cambiar su valor.","const total = 5;\ntotal = total + 1;\nconsole.log(total);",["let"],50,"const no permite reasignar; let sí.","Es la palabra que permite reasignar."],
["pyfillif","python","fill","Completa el if","Condicional.","Completa el código para imprimir «Mayor» solo si edad es mayor o igual a 18.",'edad = 20\nif edad ___ 18:\n    print("Mayor")',[">="],40,">= significa mayor o igual que.","Son dos símbolos: mayor que e igual."],
["pyfillfor","python","fill","Completa el ciclo","Recorre una lista.","Completa el ciclo para recorrer la lista.",'frutas = ["pera", "uva"]\nfor fruta ___ frutas:\n    print(fruta)',["in"],40,"for elemento in lista recorre cada elemento.","Es una palabra de dos letras en inglés."],
["pyfixcolon","python","fix","Falta un símbolo","Sintaxis de def.","Este código da error. Escribe el símbolo que falta al final de la línea con def.",'def saludar()\n    print("Hola")',[":"],50,"La línea def termina con dos puntos.","Son dos puntos, uno sobre otro."],
["pyfixprint","python","fix","Error de mayúsculas","Nombres de funciones.","Este código da error. Escribe el nombre correcto de la función que muestra texto.",'Print("Hola, Python")',["print"],50,"Python distingue mayúsculas de minúsculas: la función es print.","Se escribe todo en minúscula."]
];
challengeData.push(...CODE.map(([id,type,kind,title,description,question,code,accepted,xp,explanation,hint])=>({id,type,kind,title,description,question,code,accepted,xp,explanation,hint})));
const KEY="skillupState2:"+(USER||"invitado"); // datos separados por usuario // clave nueva: evita heredar el progreso ficticio de la versión anterior
const fresh=()=>({avatar:"🙂",xp:0,completed:{},started:{},days:[],projects:[],activity:[]});
let state=load(),activeChallenge=null,answered=false,toastTimer,currentFilter="all",draft={},tab="html",editingId=null;
function load(){try{return {...fresh(),...JSON.parse(localStorage.getItem(KEY))};}catch{return fresh();}}
function saveState(){localStorage.setItem(KEY,JSON.stringify(state));}
const $=s=>document.querySelector(s);
const fmt=d=>d.toLocaleDateString("en-CA"); // YYYY-MM-DD en hora local
const today=()=>fmt(new Date());
function showToast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600);}
function escapeHTML(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

// Nivel calculado automáticamente según el XP
function levelInfo(xp){
  let i=0;LEVELS.forEach((l,k)=>{if(xp>=l[0])i=k;});
  const next=LEVELS[i+1];
  return {n:i+1,name:LEVELS[i][1],next:next?next[0]:null,nextName:next?next[1]:"",pct:next?(xp-LEVELS[i][0])/(next[0]-LEVELS[i][0])*100:100};
}
// Racha: días consecutivos reales con al menos un reto completado
function calcStreak(){
  const set=new Set(state.days),d=new Date();let n=0;
  if(!set.has(fmt(d)))d.setDate(d.getDate()-1);
  while(set.has(fmt(d))){n++;d.setDate(d.getDate()-1);}
  return n;
}
function updateStats(){
  const done=Object.keys(state.completed).length,total=challengeData.length,L=levelInfo(state.xp);
  $("#xpTotal").innerHTML=`${state.xp} <small>XP</small>`;
  $("#completedTotal").innerHTML=`${done} <small>/ ${total}</small>`;
  $("#challengeProgress").style.width=`${done/total*100}%`;
  $("#levelTotal").innerHTML=`${L.n} <small>${L.name}</small>`;
  $("#levelBar").style.width=`${L.pct}%`;
  $("#levelNext").textContent=L.next?`Faltan ${L.next-state.xp} XP para ${L.nextName}`:"¡Nivel máximo!";
  $("#levelName").textContent=L.name;renderProfile(L);
  $("#streakCount").textContent=calcStreak();
  Object.keys(ROUTES).forEach(r=>{ // progreso real por ruta
    const t=challengeData.filter(c=>c.type===r),d=t.filter(c=>state.completed[c.id]).length,p=Math.round(d/t.length*100);
    document.querySelectorAll(`[data-bar="${r}"]`).forEach(e=>e.style.width=p+"%");
    document.querySelectorAll(`[data-pct="${r}"]`).forEach(e=>e.textContent=p+"%");
    document.querySelectorAll(`[data-pct-text="${r}"]`).forEach(e=>e.textContent=`${d} de ${t.length} retos`);
  });
  const week=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return state.activity.filter(a=>a.date===fmt(d)).reduce((s,a)=>s+a.xp,0);});
  const sum=week.reduce((a,b)=>a+b,0),max=Math.max(...week,1);
  $(".stat-trend").textContent=sum?`+${sum} XP esta semana`:"Sin datos todavía";
  document.querySelectorAll(".mini-bars i").forEach((b,i)=>b.style.height=`${Math.max(8,week[i]/max*100)}%`);
}
function renderProfile(L){
  const nm=USER||"Invitado";
  document.querySelectorAll(".avatar,.top-avatar").forEach(e=>e.textContent=state.avatar);
  $("#profName").textContent=nm;$("#helloName").textContent=nm;
  $("#pfStats").innerHTML=[["Nivel",`${L.n} · ${L.name}`],["XP",state.xp],["Retos completados",`${Object.keys(state.completed).length} / ${challengeData.length}`],["Proyectos",state.projects.length],["Racha",`${calcStreak()} días`]].map(([k,v])=>`<div class="pf-stat"><small>${k}</small><strong>${v}</strong></div>`).join("");
  $("#pfRoutes").innerHTML=Object.keys(ROUTES).map(r=>{const t=challengeData.filter(c=>c.type===r);return `<li>${ROUTES[r]}: ${t.filter(c=>state.completed[c.id]).length} de ${t.length} retos</li>`;}).join("");
}
function renderActivity(){
  const a=state.activity.slice(0,4);
  $("#activityList").innerHTML=a.length?a.map((it,i)=>`<div class="activity-item"><span class="activity-check ${i%2?"check-blue":""}">✓</span><div><strong>${escapeHTML(it.title)}</strong><small>Reto completado</small></div><b>+${it.xp} XP</b></div>`).join(""):'<div class="empty-state">Completa un reto para ver tu actividad.</div>';
}
// Estados: sin iniciar → Resolver · iniciado → Continuar · completado → Repetir
function renderChallenges(f=currentFilter){
  $("#challengeGrid").innerHTML=challengeData.filter(c=>f==="all"||c.type===f).map(c=>{
    const [btn,txt]=state.completed[c.id]?["Repetir reto","✓ Completado"]:state.started[c.id]?["Continuar reto","En progreso"]:["Resolver reto","Sin iniciar"];
    return `<article class="challenge-card ${state.completed[c.id]?"done":""}"><span class="challenge-type">${ROUTES[c.type].toUpperCase()}${c.kind?" · "+(c.kind==="fill"?"COMPLETAR CÓDIGO":"ENCONTRAR EL ERROR"):""} · ${c.xp} XP</span><h3>${escapeHTML(c.title)}</h3><p>${escapeHTML(c.description)}</p><div class="challenge-foot"><span>${txt}</span><button data-open-challenge="${c.id}">${btn} →</button></div></article>`;
  }).join("");
}
function setFilter(f){currentFilter=f;document.querySelectorAll(".filter[data-filter]").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));renderChallenges(f);}
function openChallenge(id){
  const c=challengeData.find(x=>x.id===id);if(!c)return;
  activeChallenge=c;answered=false;
  if(!state.completed[id]&&!state.started[id]){state.started[id]=today();saveState();renderChallenges();}
  $("#modalSymbol").textContent=c.type==="js"?"JS":c.type==="python"?"Py":"</>";
  $("#modalTitle").textContent=c.title;$("#modalQuestion").textContent=c.question;
  $("#modalFeedback").textContent="";$("#modalFeedback").className="modal-feedback";$("#modalNext").hidden=true;
  $("#modalOptions").innerHTML=c.kind
    ?`<pre class="code-box">${escapeHTML(c.code)}</pre><form id="codeForm"><input id="codeIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tu respuesta…" aria-label="Tu respuesta"><button class="primary-button" type="submit">Comprobar</button></form>`
    :c.options.map((o,i)=>`<button class="answer-option" data-answer="${i}">${escapeHTML(o)}</button>`).join("");
  if(c.kind)setTimeout(()=>$("#codeIn")&&$("#codeIn").focus(),60);
  $("#challengeModal").classList.add("open");$("#challengeModal").setAttribute("aria-hidden","false");
}
function closeChallenge(){$("#challengeModal").classList.remove("open");$("#challengeModal").setAttribute("aria-hidden","true");}
function chooseAnswer(i){
  if(answered)return;
  const c=activeChallenge,fb=$("#modalFeedback"),btns=[...document.querySelectorAll(".answer-option")];
  if(i!==c.answer){ // incorrecta: se puede reintentar, el reto queda "En progreso"
    btns[i].disabled=true;btns[i].classList.add("incorrect");
    fb.textContent="Aún no. Descarta las opciones que no encajan e inténtalo de nuevo.";fb.className="modal-feedback bad";return;
  }
  answered=true;btns.forEach(b=>b.disabled=true);btns[i].classList.add("correct");
  fb.textContent=c.explanation;fb.className="modal-feedback good";
  if(!state.completed[c.id])completeChallenge(c);else showToast("¡Reto repetido! Ya habías ganado estos XP.");
  $("#modalNext").hidden=false;
}
function completeChallenge(c){
  const before=levelInfo(state.xp).n,t=today();
  state.completed[c.id]=t;delete state.started[c.id];state.xp+=c.xp; // XP solo la primera vez
  if(!state.days.includes(t))state.days.push(t);
  state.activity.unshift({title:c.title,xp:c.xp,date:t});state.activity=state.activity.slice(0,60);
  saveState();updateStats();renderActivity();renderChallenges();
  showToast(`¡Ganaste ${c.xp} XP! ✨`);
  const L=levelInfo(state.xp);if(L.n>before)levelUp(L);
}
function levelUp(L){
  const el=document.createElement("div");el.className="levelup";
  el.innerHTML=`<div><span>🎉</span><strong>¡Subiste de nivel!</strong><p>Nivel ${L.n}: ${L.name}</p></div>`;
  document.body.appendChild(el);setTimeout(()=>el.remove(),3000);
}

/* ---------- Mis proyectos ---------- */
function renderProjects(){
  const l=$("#projectList");
  l.innerHTML=state.projects.length?state.projects.map(p=>`<article class="saved-project"><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description)}</p><button data-open-project="${p.id}">Abrir y editar</button> <button data-delete-project="${p.id}">Eliminar proyecto</button></article>`).join(""):'<div class="empty-state">Todavía no tienes proyectos. ¡Agrega tu primera idea arriba!</div>';
}
function preview(){
  $("#edPreview").srcdoc=`<style>${draft.css}</style>${draft.html}<script>${draft.js}<\/script>`;
}
function openEditor(id){
  const p=state.projects.find(x=>x.id===id);if(!p)return;
  editingId=id;draft={html:p.html||"",css:p.css||"",js:p.js||""};tab="html";
  $("#edName").value=p.name;$("#edDesc").value=p.description;$("#edCode").value=draft.html;
  document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab==="html"));
  preview();$("#editorModal").classList.add("open");$("#editorModal").setAttribute("aria-hidden","false");
}
function closeEditor(){$("#editorModal").classList.remove("open");$("#editorModal").setAttribute("aria-hidden","true");$("#edPreview").srcdoc="";}
function saveProject(){
  const p=state.projects.find(x=>x.id===editingId),name=$("#edName").value.trim();
  if(!p)return;if(!name){showToast("El proyecto necesita un nombre.");return;}
  draft[tab]=$("#edCode").value;
  Object.assign(p,{name,description:$("#edDesc").value.trim(),...draft});
  saveState();renderProjects();showToast("Cambios guardados ✅");
}

/* ---------- Navegación y eventos ---------- */
function switchView(view){
  const names={inicio:"Inicio",rutas:"Rutas de aprendizaje",retos:"Retos",proyectos:"Mis proyectos",perfil:"Perfil",ayuda:"Centro de ayuda"};
  document.querySelectorAll(".view").forEach(s=>s.classList.toggle("active",s.id===`view-${view}`));
  document.querySelectorAll(".nav-link").forEach(l=>l.classList.toggle("active",l.dataset.view===view));
  $("#pageTitle").textContent=names[view]||"Inicio";$("#aiFab").hidden=view==="ayuda";$("#sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",e=>{
  const g=s=>e.target.closest(s);
  const nav=g("[data-view]");if(nav){e.preventDefault();switchView(nav.dataset.view);history.replaceState(null,"",`#${nav.dataset.view}`);}
  const course=g("[data-course]");if(course){switchView("retos");setFilter(course.dataset.course);} // cada ruta muestra solo sus retos
  const ch=g("[data-open-challenge]");if(ch)openChallenge(ch.dataset.openChallenge);
  const ans=g("[data-answer]");if(ans)chooseAnswer(Number(ans.dataset.answer));
  const f=g(".filter[data-filter]");if(f)setFilter(f.dataset.filter);
  const op=g("[data-open-project]");if(op)openEditor(op.dataset.openProject);
  const del=g("[data-delete-project]");
  if(del&&confirm("¿Eliminar este proyecto? No se puede deshacer.")){state.projects=state.projects.filter(p=>p.id!==del.dataset.deleteProject);saveState();renderProjects();showToast("Proyecto eliminado.");}
  const t=g("[data-tab]");
  if(t){draft[tab]=$("#edCode").value;tab=t.dataset.tab;$("#edCode").value=draft[tab];document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b===t));}
});
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#modalClose").addEventListener("click",closeChallenge);
$("#modalNext").addEventListener("click",closeChallenge);
$("#challengeModal").addEventListener("click",e=>{if(e.target.id==="challengeModal")closeChallenge();});
$("#editorClose").addEventListener("click",closeEditor);
$("#editorModal").addEventListener("click",e=>{if(e.target.id==="editorModal")closeEditor();});
$("#edSave").addEventListener("click",saveProject);
let pvTimer;$("#edCode").addEventListener("input",()=>{draft[tab]=$("#edCode").value;clearTimeout(pvTimer);pvTimer=setTimeout(preview,400);});
$("#projectForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("#projectName").value.trim(),description=$("#projectDescription").value.trim();if(!name||!description)return;
  state.projects.unshift({id:Date.now().toString(),name,description,
    html:"<h1>¡Hola, SkillUp!</h1>\n<p>Haz clic en el título.</p>",css:"h1{color:#6c4cf1;font-family:sans-serif}",js:"document.querySelector('h1').addEventListener('click',()=>alert('¡Funciona!'));"});
  saveState();renderProjects();e.target.reset();showToast("¡Proyecto guardado! 🚀");
});
const VIEWS=["inicio","rutas","retos","proyectos","perfil","ayuda"];
// Login de demostración: guarda el nombre y recarga para cargar los datos de ese usuario
$("#loginForm")?.addEventListener("submit",e=>{e.preventDefault();const n=$("#loginName").value.trim();if(!n)return;localStorage.setItem("skillupUser",n);location.reload();});
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-avatar]");if(a){state.avatar=a.dataset.avatar;saveState();updateStats();showToast("Avatar actualizado");}
  if(e.target.id==="pfLogout"){localStorage.removeItem("skillupUser");location.reload();}
});
$("#pfSave").addEventListener("click",()=>{
  const n=$("#pfNameIn").value.trim();if(!n||n===USER)return;
  const nk="skillupState2:"+n;
  if(localStorage.getItem(nk)){showToast("Ese nombre de usuario ya existe.");return;}
  localStorage.setItem(nk,JSON.stringify(state));localStorage.removeItem(KEY);localStorage.setItem("skillupUser",n);location.reload();
});
// Formulario de contacto (DEMO: se guarda en el navegador; en la Fase 2 irá a la API y al panel admin)
$("#contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const r={name:$("#ctName").value.trim(),email:$("#ctEmail").value.trim(),type:$("#ctType").value,message:$("#ctMsg").value.trim(),date:new Date().toISOString()};
  if(!r.name||!r.message){showToast("Completa tu nombre y la descripción.");return;}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email)){showToast("Escribe un correo válido.");return;}
  const btn=e.target.querySelector("button");btn.disabled=true;btn.textContent="Enviando…";
  fetch(`${API}/api/reports`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)})
    .then(res=>{if(!res.ok)throw new Error();e.target.reset();showToast("Reporte enviado. ¡Gracias!");})
    .catch(()=>showToast("No se pudo enviar el reporte. Inténtalo más tarde."))
    .finally(()=>{btn.disabled=false;btn.innerHTML="Enviar reporte <span>↗</span>";});
});
window.addEventListener("hashchange",()=>{const v=location.hash.slice(1);if(VIEWS.includes(v))switchView(v);});
$("#eyebrowDay").innerHTML=`${new Date().toLocaleDateString("es",{weekday:"long"}).toUpperCase()} DE NUEVAS IDEAS <span class="tiny-star">✦</span>`;
$("#pfNameIn").value=USER||"";if(USER)$("#loginScreen").remove();
updateStats();renderActivity();renderChallenges();renderProjects();
if(VIEWS.includes(location.hash.slice(1)))switchView(location.hash.slice(1));

/* SkillUp AI: chat con el tutor (la clave de la IA vive solo en el backend) */
const aiHistory=[];
$("#aiForm").addEventListener("submit",async e=>{
  e.preventDefault();const q=$("#aiInput").value.trim(),log=$("#aiLog");if(!q)return;
  log.insertAdjacentHTML("beforeend",`<p class="ai-me">${escapeHTML(q)}</p>`);$("#aiInput").value="";
  const bot=document.createElement("p");bot.className="ai-bot";bot.textContent="Pensando…";log.appendChild(bot);log.scrollTop=log.scrollHeight;
  aiHistory.push({role:"user",content:q});
  try{
    const res=await fetch(`${API}/api/ai/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:aiHistory.slice(-10),
      context:{level:levelInfo(state.xp).name,xp:state.xp,completed:challengeData.filter(c=>state.completed[c.id]).map(c=>c.title)}})});
    const d=await res.json();if(!res.ok)throw new Error(d.error);
    bot.textContent=d.reply;aiHistory.push({role:"assistant",content:d.reply});
  }catch{bot.textContent="SkillUp AI no está disponible ahora. Prueba más tarde o escribe al administrador más abajo.";aiHistory.pop();}
  log.scrollTop=log.scrollHeight;
});

/* Retos de escribir código: se ignoran espacios y tipo de comillas, pero no mayúsculas */
const norm=t=>t.replace(/\s+/g,"").replace(/'/g,'"');
document.addEventListener("submit",e=>{
  if(e.target.id!=="codeForm")return;
  e.preventDefault();if(answered)return;
  const c=activeChallenge,val=$("#codeIn").value,fb=$("#modalFeedback");
  if(!val.trim()){fb.textContent="Escribe tu respuesta primero.";fb.className="modal-feedback bad";return;}
  if(!c.accepted.some(a=>norm(a)===norm(val))){fb.textContent="Aún no. Pista: "+c.hint;fb.className="modal-feedback bad";return;}
  answered=true;$("#codeIn").disabled=true;e.target.querySelector("button").disabled=true;
  fb.textContent=c.explanation;fb.className="modal-feedback good";
  if(!state.completed[c.id])completeChallenge(c);else showToast("¡Reto repetido! Ya habías ganado estos XP.");
  $("#modalNext").hidden=false;
});

/* Botón flotante: lleva directo al chat de SkillUp AI desde cualquier sección */
$("#aiFab").addEventListener("click",()=>{
  switchView("ayuda");history.replaceState(null,"","#ayuda");
  setTimeout(()=>{$("#aiForm").scrollIntoView({behavior:"smooth",block:"center"});$("#aiInput").focus({preventScroll:true});},350);
});
