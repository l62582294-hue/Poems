const poemas = [
  {
    titulo: "Inmensa espera",
    fecha: "19 de diciembre, 2026",
    categoria: "Nocturno",
    texto: 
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
    titulo: "Enamorados",
    fecha: "19 de diciembre, 2026",
    categoria: "Amor",
    texto: 
`Hogar es, porque acogidos se sienten,
se miran y disfrutan;
late el corazón fuerte y no miente,
son enamorados, que a pesar de todo se gustan.

Crean versos de miel, tan dulces;
cada palabra aún más melosa que la otra
recorren lugares llenos de luces
recorren esos lugares que los complementan.

Miran al cielo, piden buenos deseos,
buscan una vida "juntos por siempre"
quieren ser libres, no ser presos
de multicolor las flores florecen

Se embarcan en odiseas...
guardan sus retratos...
miran a la tempestad como atardecer soleado`
  }
];

function verPoema(i) {
  const p = poemas[i];
  document.getElementById("titulo-poema").textContent = p.titulo;
  document.getElementById("meta-poema").textContent = `${p.fecha} • ${p.categoria}`;
  const box = document.getElementById("cuerpo-poema");
  box.innerHTML = "";
  p.texto.split("\n\n").forEach(est => {
    const el = document.createElement("p");
    el.textContent = est;
    box.appendChild(el);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function pintar(lista) {
  const grid = document.getElementById("lista-poemas");
  document.getElementById("contador").textContent = lista.length;
  grid.innerHTML = "";
  lista.forEach(p => {
    const idx = poemas.indexOf(p);
    const card = document.createElement("div");
    card.className = "tarjeta";
    card.onclick = () => verPoema(idx);
    card.innerHTML = `<h4>${p.titulo}</h4><p>${p.texto.replace(/\n/g, " ").slice(0, 75)}...</p>`;
    grid.appendChild(card);
  });
}

function filtrar() {
  const q = document.getElementById("buscador").value.toLowerCase();
  pintar(poemas.filter(p => p.titulo.toLowerCase().includes(q) || p.texto.toLowerCase().includes(q)));
}

function copiarEnlace() {
  navigator.clipboard.writeText(window.location.href);
  alert("Enlace copiado.");
}

verPoema(0);
pintar(poemas);