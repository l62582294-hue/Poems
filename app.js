const SITE_TITLE = "Poemas en un Rincón recóndito";

const POEMS = [
  {
    id: "atardecer-de-invierno",
    title: "Atardecer de Invierno",
    category: "Nostalgia",
    badgeClass: "badge-nostalgia",
    date: "Escrito en diciembre",
    readTime: "Lectura: 1 min",
    likes: 14,
    body: `El sol se esconde entre las ramas frías,
un hilo de oro que la tarde teje,
mientras el viento en su vaivén deshoja
la última luz que el horizonte cede.

¿Adónde van los días que no vuelven?
¿Quién guarda el eco de lo que callamos?
Queda la sombra de lo que quisimos,
la calma breve que al final hallamos.`
  },
  {
    id: "silencio-entre-la-lluvia",
    title: "Silencio entre la lluvia",
    category: "Nostalgia",
    badgeClass: "badge-nostalgia",
    date: "Cuaderno de campo",
    readTime: "Lectura: 1 min",
    likes: 9,
    body: `Golpea el agua el vidrio sin apuro,
como quien pide permiso para entrar,
y en el rincón más tibio de la casa
aprende a respirar la soledad.`
  },
  {
    id: "hojas-de-otono",
    title: "Hojas de Otoño",
    category: "Naturaleza",
    badgeClass: "badge-naturaleza",
    date: "Sendero sur",
    readTime: "Lectura: 1 min",
    likes: 11,
    body: `No caen por vencidas, sino leves,
cumpliendo el pacto antiguo del color,
mientras el valle guarda en su memoria
el verde que ayer mismo nos cubrió.`
  },
  {
    id: "el-rumor-del-mar",
    title: "El rumor del mar",
    category: "Mar",
    badgeClass: "badge-mar",
    date: "Notas de viaje",
    readTime: "Lectura: 1 min",
    likes: 7,
    body: `Vuelve la espuma a borrar nuestras huellas
con la paciencia terca de un reloj,
y en cada ola que se lleva el nombre
queda un latido limpio, sin temor.`
  },
  {
    id: "antes-del-amanecer",
    title: "Antes del amanecer",
    category: "Tiempo",
    badgeClass: "badge-tiempo",
    date: "Madrugada",
    readTime: "Lectura: 1 min",
    likes: 12,
    body: `Todavía no es día ni es noche,
el cielo duda entre el carbón y el gris,
y el mundo entero aguarda en puntas de pie
la primera promesa de existir.`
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
