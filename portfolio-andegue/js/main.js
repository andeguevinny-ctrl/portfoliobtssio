/* Comportements dynamiques du portfolio. Rien à modifier ici pour changer le contenu :
   tout se règle dans js/data.js et index.html. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LIBELLES = { "a-venir": "Pas réalisé", "en-cours": "En cours", "termine": "Terminé" };
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 1. Thème clair / sombre (mémorisé) */
try { const t = localStorage.getItem("theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
$("#theme").addEventListener("click", () => {
  const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch (e) {}
});

/* 2. Menu mobile */
const menu = $("#menu"), burger = $("#burger");
burger.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", ouvert);
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* 3. Texte qui s'écrit tout seul */
const phrases = ["une maquette de 30 postes", "trois VLAN avec routage et NAT", "un script d'administration Bash", "quatre certificats Cisco"];
const cible = $("#typed");
if (calme) { cible.textContent = phrases[0]; } else {
  let p = 0, c = 0, efface = false;
  (function tape() {
    const mot = phrases[p];
    c += efface ? -1 : 1;
    cible.textContent = mot.slice(0, c);
    let delai = efface ? 35 : 70;
    if (!efface && c === mot.length) { efface = true; delai = 1600; }
    else if (efface && c === 0) { efface = false; p = (p + 1) % phrases.length; delai = 400; }
    setTimeout(tape, delai);
  })();
}

/* 4. Avancement du stage, calculé avec les dates de data.js */
(function avancement() {
  const j = 86400000, d = new Date(STAGE.debut), f = new Date(STAGE.fin);
  const total = Math.round((f - d) / j) + 1;
  const ecoule = Math.min(Math.max(Math.floor((Date.now() - d) / j) + 1, 0), total);
  const sem = Math.min(Math.max(Math.ceil(ecoule / 7), 1), 5);
  $("#semaine").textContent = ecoule <= 0 ? "Le stage commence bientôt" : ecoule >= total ? "Stage terminé" : "Semaine " + sem + " sur 5";
  $("#jours").textContent = "Jour " + ecoule + " sur " + total;
  const pct = Math.round(ecoule / total * 100);
  $(".bar").setAttribute("aria-valuenow", pct);
  setTimeout(() => $("#barre").style.width = pct + "%", 200);
})();

/* Compteurs animés */
function compte(el, valeur) {
  if (calme || valeur === 0) { el.textContent = valeur; return; }
  let n = 0; const pas = setInterval(() => { el.textContent = ++n; if (n >= valeur) clearInterval(pas); }, 80);
}
compte($("#st-fin"), MISSIONS.filter(m => m.statut === "termine").length);
compte($("#st-cours"), MISSIONS.filter(m => m.statut === "en-cours").length);
compte($("#st-venir"), MISSIONS.filter(m => m.statut === "a-venir").length);
compte($("#st-comp"), new Set(MISSIONS.filter(m => m.statut !== "a-venir").flatMap(m => m.competences)).size);

/* 5. Tableau de synthèse généré (✓ = travail commencé ou fait, ○ = prévu, pas encore fait) */
(function tableau() {
  const t = $("#tableau");
  t.innerHTML = "<thead><tr><th>Réalisation</th>" + COMPETENCES.map(c => "<th>" + c + "</th>").join("") + "</tr></thead><tbody>" +
    MISSIONS.map(m => "<tr><th scope='row'><a href='#" + m.id + "'>" + m.titre + "</a><br><small>" + m.periode + "</small></th>" +
      COMPETENCES.map((_, i) => "<td" + (m.statut === "a-venir" && m.competences.includes(i) ? " class='prevu'" : "") + ">" + (m.competences.includes(i) ? (m.statut === "a-venir" ? "○" : "✓") : "") + "</td>").join("") + "</tr>").join("") + "</tbody>";
  t.addEventListener("mouseover", e => {
    const td = e.target.closest("td"); $$(".hl", t).forEach(x => x.classList.remove("hl"));
    if (!td) return;
    const tr = td.parentElement, col = [...tr.children].indexOf(td);
    tr.classList.add("hl"); $$("tr", t).forEach(r => r.children[col] && r.children[col].classList.add("hl"));
  });
  t.addEventListener("mouseleave", () => $$(".hl", t).forEach(x => x.classList.remove("hl")));
})();

/* 6. Cartes de réalisations avec filtres */
function afficher(filtre) {
  const liste = MISSIONS.filter(m => filtre === "tous" || m.statut === filtre);
  $("#cartes").innerHTML = liste.length ? liste.map(m =>
    "<details class='mission' id='" + m.id + "' data-statut='" + m.statut + "'><summary>" +
    "<span class='badge " + m.statut + "'>" + LIBELLES[m.statut] + "</span> <small>" + m.periode + "</small>" +
    "<h3>" + m.titre + "</h3><p>" + m.resume + "</p></summary>" +
    "<h4 class='t-fait'>Fait</h4><ul class='l-fait'>" + (m.fait.length ? m.fait.map(d => "<li>" + d + "</li>").join("") : "<li>Rien à ce jour</li>") + "</ul>" +
    (m.reste.length ? "<h4 class='t-reste'>Reste à faire</h4><ul class='l-reste'>" + m.reste.map(d => "<li>" + d + "</li>").join("") + "</ul>" : "") +
    "</details>").join("")
    : "<p class='vide'>Aucune réalisation dans cette catégorie pour le moment.</p>";
}
afficher("tous");
$$(".filters .chip").forEach(b => b.addEventListener("click", () => {
  $$(".filters .chip").forEach(x => x.classList.toggle("on", x === b));
  afficher(b.dataset.filtre);
}));
/* Un lien du tableau ouvre la carte correspondante */
addEventListener("hashchange", () => { const c = $(location.hash + ".mission"); if (c) c.open = true; });
$("#tableau").addEventListener("click", e => {
  if (e.target.tagName !== "A") return;
  $$(".filters .chip")[0].click();
  setTimeout(() => { const c = $(e.target.getAttribute("href")); if (c) c.open = true; }, 0);
});

/* 7. Barre de lecture, menu actif, bouton retour, apparition */
const haut = $("#haut");
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  haut.hidden = h.scrollTop < 600;
}, { passive: true });
haut.addEventListener("click", () => scrollTo({ top: 0 }));

const liens = $$("#menu a");
const actif = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) liens.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
const revele = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vu"); revele.unobserve(e.target); } }), { threshold: .08 });
$$("main section").forEach(s => actif.observe(s));
$$(".reveal").forEach(s => revele.observe(s));

/* 8. Schéma interactif : clic ou clavier sur un élément */
(function schema() {
  const info = $("#schema-info"), noeuds = $$("#schema-svg .noeud");
  if (calme) $$("#schema-svg .paquets").forEach(g => g.remove());
  function montre(n) {
    const d = NOEUDS[n.dataset.n]; if (!d) return;
    noeuds.forEach(x => x.classList.toggle("on", x === n));
    info.innerHTML = "<h3>" + d.titre + "</h3><p>" + d.texte + "</p>" +
      d.missions.map(id => { const mi = MISSIONS.find(x => x.id === id); return mi ? "<a href='#" + id + "'>" + mi.titre + " (" + LIBELLES[mi.statut].toLowerCase() + ")</a>" : ""; }).join("");
  }
  noeuds.forEach(n => {
    n.addEventListener("click", () => montre(n));
    n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); montre(n); } });
  });
  info.addEventListener("click", e => {
    if (e.target.tagName !== "A") return;
    $$(".filters .chip")[0].click();
    setTimeout(() => { const c = $(e.target.getAttribute("href")); if (c) c.open = true; }, 0);
  });
  montre($("#schema-svg .noeud.fw"));
})();

/* 9. Fond animé : réseau de points reliés */
(function fond() {
  const cv = $("#fond"), ctx = cv.getContext("2d");
  let L, H, pts = [], souris = { x: -999, y: -999 };
  function taille() {
    const r = devicePixelRatio || 1; L = innerWidth; H = innerHeight;
    cv.width = L * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
    const n = Math.min(80, Math.round(L * H / 20000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * L, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
  }
  function dessine() {
    const sombre = document.documentElement.dataset.theme === "dark";
    const col = sombre ? "45,212,240" : "11,122,158", force = sombre ? 1 : .55;
    ctx.clearRect(0, 0, L, H);
    pts.forEach((p, i) => {
      if (!calme) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > L) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      ctx.fillStyle = "rgba(" + col + "," + .6 * force + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 7); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 140) { ctx.strokeStyle = "rgba(" + col + "," + (1 - d / 140) * .35 * force + ")"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      const dm = Math.hypot(p.x - souris.x, p.y - souris.y);
      if (dm < 160) { ctx.strokeStyle = "rgba(245,179,1," + (1 - dm / 160) * .6 + ")"; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(souris.x, souris.y); ctx.stroke(); }
    });
    if (!calme) requestAnimationFrame(dessine);
  }
  addEventListener("resize", () => { taille(); if (calme) dessine(); });
  addEventListener("pointermove", e => { souris.x = e.clientX; souris.y = e.clientY; }, { passive: true });
  $("#theme").addEventListener("click", () => { if (calme) dessine(); });
  taille(); dessine();
})();

/* 10. Terminal : état des missions, lu dans data.js */
(function terminal() {
  const sym = { "a-venir": ["wait", "…  pas réalisé"], "en-cours": ["go", "▶  en cours"], "termine": ["ok", "✔  terminé"] };
  const lignes = MISSIONS.filter(x => x.semaine > 0).map(x => {
    const [c, t] = sym[x.statut];
    return "<span class='p'>[M" + x.id.slice(1) + "]</span> " + x.titre.slice(0, 22).padEnd(22) + " <span class='" + c + "'>" + t + "</span>";
  });
  $("#term").innerHTML = "<span class='p'>$</span> missions --statut\n" + lignes.join("\n");
})();

/* 11. Planning : une carte par semaine, la semaine en cours est repérée */
(function planning() {
  const j = 86400000, debut = new Date(STAGE.debut), jour = Math.floor((Date.now() - debut) / j);
  $("#semaines").innerHTML = SEMAINES.map(s => {
    const etat = jour >= s.n * 7 ? "passe" : jour >= (s.n - 1) * 7 ? "now" : "";
    return "<article class='sem " + etat + "'><span class='dates'>Semaine " + s.n + " · " + s.dates + (etat === "now" ? " · en cours" : "") + "</span>" +
      "<h3>" + s.titre + "</h3><p class='m'>" + s.missions.map(id => { const mi = MISSIONS.find(x => x.id === id); return "<a href='#" + id + "'>Mission " + id.slice(1) + " · " + mi.titre + "</a>"; }).join("") + "</p>" +
      "<p><b>En semaine</b></p><ul>" + s.semaine.map(x => "<li>" + x + "</li>").join("") + "</ul>" +
      "<p><b>Week-end (laboratoire de 4 h)</b> : " + s.weekend + "</p>" +
      "<p class='liv'><b>Livrable</b> : " + s.livrable + "</p><p class='reel'><b>Réellement fait</b> : " + s.reel + "</p></article>";
  }).join("");
  $("#semaines").addEventListener("click", e => {
    if (e.target.tagName !== "A") return;
    $$(".filters .chip")[0].click();
    setTimeout(() => { const c = $(e.target.getAttribute("href")); if (c) c.open = true; }, 0);
  });
})();

/* 12. CV : la fonction rendreCV est dans js/cv.js */
if ($("#cv-contenu")) rendreCV($("#cv-contenu"));

/* 13. Bilan : fait / pas fait, lu dans MISSIONS */
(function bilan() {
  const faits = MISSIONS.filter(m => m.fait.length && m.fait[0] !== "Rien dans le dossier à ce jour");
  const nbFait = faits.reduce((a, m) => a + m.fait.length, 0), nbReste = MISSIONS.reduce((a, m) => a + m.reste.length, 0);
  $("#bilan-stats").innerHTML =
    "<div><b>" + MISSIONS.filter(m => m.statut === "termine").length + "</b><span>mission terminée</span></div>" +
    "<div><b>" + MISSIONS.filter(m => m.statut === "en-cours").length + "</b><span>missions en cours</span></div>" +
    "<div><b>" + MISSIONS.filter(m => m.statut === "a-venir").length + "</b><span>missions pas commencées</span></div>" +
    "<div><b>" + nbFait + "</b><span>réalisations notées</span></div>" +
    "<div><b>" + nbReste + "</b><span>points restants</span></div>";
  $("#bilan-fait").innerHTML = faits.map(m => "<h4><a href='#" + m.id + "'>" + m.titre + "</a></h4><ul>" + m.fait.map(x => "<li>" + x + "</li>").join("") + "</ul>").join("");
  $("#bilan-reste").innerHTML = MISSIONS.filter(m => m.reste.length).map(m => "<h4><a href='#" + m.id + "'>" + m.titre + "</a></h4><ul>" + m.reste.map(x => "<li>" + x + "</li>").join("") + "</ul>").join("");
  $("#bilan").addEventListener("click", e => {
    if (e.target.tagName !== "A") return;
    $$(".filters .chip")[0].click();
    setTimeout(() => { const c = $(e.target.getAttribute("href")); if (c) c.open = true; }, 0);
  });
})();

/* 14. Preuves : galerie avec agrandissement */
(function galerie() {
  $("#galerie").innerHTML = PREUVES.map((p, i) =>
    "<figure><button class='vignette' data-i='" + i + "' aria-label='Agrandir : " + p.titre + "'><img src='" + p.src + "' alt='" + p.titre + "' loading='lazy'></button>" +
    "<figcaption><b>" + p.titre + "</b><br>" + p.legende + "</figcaption></figure>").join("");
  const lb = $("#lightbox");
  const ferme = () => { lb.hidden = true; };
  $("#galerie").addEventListener("click", e => {
    const b = e.target.closest(".vignette"); if (!b) return;
    const p = PREUVES[b.dataset.i];
    $("#lb-img").src = p.src; $("#lb-img").alt = p.titre; $("#lb-cap").textContent = p.titre + " : " + p.legende; lb.hidden = false;
  });
  $("#lb-fermer").addEventListener("click", ferme);
  lb.addEventListener("click", e => { if (e.target === lb) ferme(); });
  addEventListener("keydown", e => { if (e.key === "Escape") ferme(); });
})();

/* 15. Documents à télécharger */
$("#docs-liste").innerHTML = DOCUMENTS.map(d => "<li><a href='" + d.fichier + "' download>" + d.titre + "</a><br><small>" + d.note + "</small></li>").join("");
