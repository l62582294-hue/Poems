const SITE_TITLE = "Poemas en un Rincón recóndito";

const POEMS = [
  {
    id: "Inmensa espera",
    title: "Inmensa espera",
    category: "Destello",
    badgeClass: "badge-Destello",
    date: "Rincón recóndito",
    readTime: "Lectura: 1 min",
    likes: 190,
    body:
`Cuánto tiempo es el que se ha perdido...
Tu aroma en mí se profundizó,
alarmaron a mis sentidos,
conquistó a mi corazón.

La frialdad me quiere acabar,
la esperanza cálida se desvanece;
tanto frío, cuánta tempestad,
y en mi mente yaces presente.

Anhelo tus brillantes ojos...
ansío tu querer...
Habla entonces, mi corazón:
"Si no eres tú, nadie podrá ser."

Cuán lejanos pueden estar
aquellos sueños que dicen que se hacen realidad...
Un soñador ya no puede soñar
si su mente vacía está.

Inmensa es la espera,
oscuras y tristes las noches,
pero eres tú quien se presenta
como una estrella y luz ferviente.`




  },
  {
    id: "Cuando te observo",
    title: "Cuando te observo",
    category: "Amor",
    badgeClass: "badge-Amor",
    date: "Rincón recóndito",
    readTime: "Lectura: 1 min",
    likes: 92,
    body: 
    `Cuando te observo, mis ojos
    no se desprenden de tí
    es como si llamases a la llama encendida en mi
    es fuego ardiente que consigo trae amor.
    
    El jardín por el que paseas, estan llenos
    de "Jazmín"
    tan hermosamente florecen...
    dicen cosas sobre tí y sobre mí
    cosas como: "se gustan y se entienden"
    
    Cuando te observo, no hago más que esperar
    miento si no quiero verme a tu lado
    junto a tí, mi vida va a  terminar,
    mientras espero con ansias, a aquel destino

    "Ineludible" es que no te piense
    cuando trato de calmar mis escenarios
    ficticios,
    más cerca se reflejan tu rostro y el mio

    Cuando te observo, no siento mariposas 
    en mi barriga
    lo que siento, son sensaciones nunca antes
    sentidas...
    como "nervios jamas sentidos"

    Das significativo a lo insignificativo
    llevas una gran parte de las perlas, su brillo,
    tu presencia es como una luz,
    resplandece a lo sombrío y a mis ojos
    eres tan fascinante.`
  },
  {
    id: "Enamorados",
    title: "Enamorados",
    category: "Amor",
    badgeClass: "badge-Amor",
    date: "Rincón recóndito",
    readTime: "Lectura: 1 min",
    likes: 110,
    body:
`Hogar es, porque acogidos se sienten,
se miran y disfrutan;
late el corazón fuerte y no miente,
son enamorados, que a pesar de todo se gustan

Crean versos de miel, tan dulces;
cada palabra aún más melosa que la otra
recorren lugares llenos de luces
recorren esos lugares que los complementan

Miran al cielo, piden buenos deseos,
buscan una vida "juntos por siempre"
quieren ser libres, no ser presos
de multicolor las flores florecen

Se embarcan en odiseas...
guardan sus retratos...
miran a la tempestad como atardecer soleado.`
  },
  {
    id: "Albos dias",
    title: "Albos dias",
    category: "Naturaleza",
    badgeClass: "badge-Naturaleza",
    date: "Rincón recóndito",
    readTime: "Lectura: 1 min",
    likes: 94,
    body: 
  `Cuan sencillez la del Albo dia,
  serena luz que causa sensaciones primorosas
  
  Desvelos por verte...
  querer alcanzarte en lo alto donde estas
  es casualidad, que tu sencillez cabe
  como un botón en cualquier lugar
  
  He guardado en mí, para tí, un refugio
  en él, para sentir notable tu magnifica 
  alborada
  
  Persisten las flores tu llegada...
  ya se acostumbraron a tí,
  traes reflejos de luz y eso es vida
  
  "Alborada, Albos dias"...
  ilumina mi mente y razón, tan solo con 
  un mirar
  desfallece mi alma entera de alivio,
  mientras el día me va llenando


"Alborada", entras por el umbral de mi ventana
cuando mis ojos están apenas abriense
no quieres que sea Bella durmiente,
sino, que yo posea un corazon ferviente.`
  },
  {
    id: "Nudos que esconde el silencio",
    title: "Nudos que esconde el silencio",
    category: "Soledad",
    badgeClass: "badge-Soledad",
    date: "Rincón recóndito",
    readTime: "Lectura: 1 min",
    likes: 86,
    body: 
`En el silencio clamó el llanto
fueron como olas del mar,
se elevó e irrumpió lo que era paz,
desató cadenas que le habían atado

Cuando refugiado el llanto estába
despertó con verdades que ni los sotos
ocultaban

Amarga e incesata evocación
Silencios, que pilares grandes eran
poco a poco desmoronó,
ya no pudo con más penas

Una sutil voz había dicho:
"No dejes huellas en tu camino",
Aunque quiera, no se puede, pués el
caminante se ha perdido

Cuán comparación clara hay en ahogarse
y tragarse ingratas palabras
vuelven y se envuelven nudos,
sin poderse desatar.

En el silencio clamó una voz 
pero cayó lentamente,
no hubieron oidos para escucharla
solo fué una idealización de fantasmas
en la mente.`
  }
];

const poemListEl = document.getElementById("poemList");
const searchInputEl = document.getElementById("searchInput");
const toggleAllBtnEl = document.getElementById("toggleAllBtn");
const totalCountEl = document.getElementById("totalCount");

const poemTitleEl = document.getElementById("poemTitle");
const poemTagEl = document.getElementById("poemTag");
const poemDateEl = document.getElementById("poemDate");
const poemBodyEl = document.getElementById("poemBody");
const readTimeEl = document.getElementById("readTime");

const likeBtnEl = document.getElementById("likeBtn");
const likeCountEl = document.getElementById("likeCount");
const saveBtnEl = document.getElementById("saveBtn");
const shareBtnEl = document.getElementById("shareBtn");

const hashId = window.location.hash.replace(/^#/, "");
let activeId = POEMS.some((p) => p.id === hashId) ? hashId : POEMS[0].id;
let showAll = false;
const likedIds = new Set(JSON.parse(localStorage.getItem("poems_liked") || "[]"));
const savedIds = new Set(JSON.parse(localStorage.getItem("poems_saved") || "[]"));

totalCountEl.textContent = POEMS.length;

function renderSidebar() {
  const query = searchInputEl.value.trim().toLowerCase();
  const filtered = POEMS.filter(
    (p) => p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
  );
  const visible = showAll || query ? filtered : filtered.slice(0, 5);

  poemListEl.innerHTML = "";
  visible.forEach((poem) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `poem-item-btn ${poem.id === activeId ? "is-active" : ""}`;
    btn.innerHTML = `
      <span>${poem.title}</span>
      <span class="mini-badge ${poem.badgeClass}">${poem.category}</span>
    `;
    btn.addEventListener("click", () => selectPoem(poem.id));
    li.appendChild(btn);
    poemListEl.appendChild(li);
  });

  toggleAllBtnEl.textContent = showAll
    ? "Mostrar menos"
    : `+ Ver todos (${POEMS.length} poemas)`;
}

function updateGiscusTerm(term) {
  const iframe = document.querySelector("iframe.giscus-frame");
  if (!iframe) return;
  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { term } } },
    "https://giscus.app"
  );
}

function selectPoem(id) {
  const poem = POEMS.find((p) => p.id === id) || POEMS[0];
  activeId = poem.id;
  document.title = `${poem.title} — ${SITE_TITLE}`;

  poemTitleEl.textContent = poem.title;
  poemTagEl.textContent = poem.category;
  poemTagEl.className = `tag-pill ${poem.badgeClass}`;
  poemDateEl.textContent = `· ${poem.date}`;
  poemBodyEl.textContent = poem.body;
  readTimeEl.textContent = poem.readTime;

  const isLiked = likedIds.has(poem.id);
  likeBtnEl.classList.toggle("is-liked", isLiked);
  likeBtnEl.setAttribute("aria-pressed", String(isLiked));
  likeCountEl.textContent = poem.likes + (isLiked ? 1 : 0);

  const isSaved = savedIds.has(poem.id);
  saveBtnEl.setAttribute("aria-pressed", String(isSaved));
  saveBtnEl.textContent = isSaved ? "Guardado" : "Guardar";

  updateGiscusTerm(poem.id);
  renderSidebar();
}

likeBtnEl.addEventListener("click", () => {
  if (likedIds.has(activeId)) likedIds.delete(activeId);
  else likedIds.add(activeId);
  localStorage.setItem("poems_liked", JSON.stringify([...likedIds]));
  selectPoem(activeId);
});

saveBtnEl.addEventListener("click", () => {
  if (savedIds.has(activeId)) savedIds.delete(activeId);
  else savedIds.add(activeId);
  localStorage.setItem("poems_saved", JSON.stringify([...savedIds]));
  selectPoem(activeId);
});

shareBtnEl.addEventListener("click", async () => {
  const url = `${window.location.origin}${window.location.pathname}#${activeId}`;
  try {
    await navigator.clipboard.writeText(url);
    shareBtnEl.textContent = "¡Copiado!";
    setTimeout(() => (shareBtnEl.textContent = "Compartir"), 1500);
  } catch {
    shareBtnEl.textContent = "Listo";
  }
});

searchInputEl.addEventListener("input", renderSidebar);
toggleAllBtnEl.addEventListener("click", () => {
  showAll = !showAll;
  renderSidebar();
});

selectPoem(activeId);
