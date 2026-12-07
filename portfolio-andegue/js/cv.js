/* Rendu du CV à partir de l'objet CV de data.js (utilisé par index.html et cv.html) */
function rendreCV(cible) {
  const esc = t => String(t).replace(/\[À COMPLÉTER[^\]]*\]/g, m => "<span class='todo'>" + m + "</span>");
  const bloc = (titre, html) => "<div class='cv-b'><h3>" + titre + "</h3>" + html + "</div>";
  const item = e => "<div class='cv-i'><p class='cv-q'>" + e.quand + "</p><div><h4>" + e.titre + "</h4><p class='cv-l'>" + (e.lieuLien ? "<a href='" + e.lieuLien + "' target='_blank' rel='noopener'>" + e.lieu + "</a>" : e.lieu) + "</p>" +
    (e.texte ? "<p>" + e.texte + "</p>" : "") + (e.points ? "<ul>" + e.points.map(p => "<li>" + p + "</li>").join("") + "</ul>" : "") + "</div></div>";
  cible.innerHTML =
    "<header class='cv-h'><h3 class='cv-nom'>" + CV.nom + "</h3><p class='cv-t'>" + CV.titre + "</p><p>" + CV.accroche + "</p>" +
    "<dl class='cv-c'>" + CV.contact.map(c => "<div><dt>" + c[0] + "</dt><dd>" + esc(c[1]) + "</dd></div>").join("") + "</dl></header>" +
    bloc("Formation", CV.formation.map(item).join("")) +
    bloc("Expérience", CV.experience.map(item).join("")) +
    bloc("Projets", "<ul>" + CV.projets.map(p => "<li><b>" + p.titre + "</b> : " + p.texte + (p.liens ? "<div class='cv-projet-liens'>" + p.liens.map(l => "<a href='" + l.href + "' target='_blank' rel='noopener'>" + l.texte + "</a>").join("") + "</div>" : "") + "</li>").join("") + "</ul>") +
    bloc("Certifications", "<ul>" + CV.certifications.map(c => "<li>" + c + "</li>").join("") + "</ul>") +
    bloc("Compétences", "<dl class='cv-k'>" + CV.competences.map(c => "<div><dt>" + c[0] + "</dt><dd>" + c[1] + "</dd></div>").join("") + "</dl>") +
    bloc("Langues", "<p>" + esc(CV.langues) + "</p>");
}
