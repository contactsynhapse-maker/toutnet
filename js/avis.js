/* =====================================================================
   TOUT'NET — AVIS GOOGLE
   Demande au serveur Google de Tout'Net (action « avis ») la note, le
   nombre d'avis et les derniers avis de la fiche Google, puis remplit
   la section #avis. Tant que rien n'est configuré côté serveur, ou s'il
   n'y a pas encore d'avis, la section reste masquée.
   ===================================================================== */
(function () {
  "use strict";

  var Site = window.Site;
  var C = window.SITE_CONFIG || {};
  var section = document.querySelector("[data-avis-google]");
  var API = ((C.reservation || {}).apiUrl || "").trim();
  if (!Site || !section || !API) return;
  var el = Site.el;
  var LIEN_AVIS = ((C.contact || {}).avisGoogle || "").trim();

  function etoiles(n) {
    var plein = Math.round(n || 0);
    var s = el("span", { class: "etoiles", role: "img", "aria-label": (n || 0).toString().replace(".", ",") + " sur 5" });
    for (var i = 1; i <= 5; i++) s.appendChild(el("span", { class: i <= plein ? "is-on" : "", "aria-hidden": "true", text: "★" }));
    return s;
  }
  function note1(n) { return (Math.round(n * 10) / 10).toFixed(1).replace(".", ","); }

  function afficher(d) {
    if (!d || !d.ok || !d.nombre) return;
    var noteBox = section.querySelector("[data-avis-note]");
    noteBox.appendChild(el("span", { class: "avis-note__chiffre", text: note1(d.note) }));
    noteBox.appendChild(etoiles(d.note));
    noteBox.appendChild(el("span", { class: "avis-note__nombre", text: d.nombre + " avis Google" }));

    var liste = section.querySelector("[data-avis-liste]");
    (d.avis || []).forEach(function (a) {
      if (!a.texte) return;
      var texte = el("p", { class: "avis-carte__texte", text: a.texte });
      var carte = el("article", { class: "avis-carte" }, [
        etoiles(a.note),
        texte,
        el("p", { class: "avis-carte__auteur" }, [el("strong", { text: a.auteur }), a.quand ? " · " + a.quand : ""]),
      ]);
      if (a.texte.length > 260) {
        carte.classList.add("is-long");
        var plus = el("button", { type: "button", class: "link-btn avis-carte__plus", text: "Lire la suite" });
        plus.addEventListener("click", function () { carte.classList.remove("is-long"); plus.remove(); });
        carte.insertBefore(plus, carte.lastChild);
      }
      liste.appendChild(carte);
    });

    var actions = section.querySelector("[data-avis-actions]");
    if (d.lien) actions.appendChild(el("a", { class: "btn btn--outline", href: d.lien, target: "_blank", rel: "noopener", text: "Voir tous les avis sur Google" }));
    if (LIEN_AVIS) actions.appendChild(el("a", { class: "btn btn--accent", href: LIEN_AVIS, target: "_blank", rel: "noopener", text: "Laisser un avis" }));
    section.appendChild(el("p", { class: "avis-source container", text: (C.avisClients || {}).avis && C.avisClients.avis.length ? "Avis publiés par nos clients sur Google." : "Avis publiés sur Google, mis à jour automatiquement." }));
    section.hidden = false;
    var lienMenu = document.querySelector("[data-nav-avis]");
    if (lienMenu) lienMenu.hidden = false;
    // L'encadré « Laisser un avis » de la partie Contact ferait doublon : on le masque
    var doublon = document.querySelector("[data-avis]");
    if (doublon) doublon.hidden = true;
  }

  // Avis saisis à la main dans config.js (prioritaires) ; sinon, avis Google via le serveur
  var M = C.avisClients || {};
  if ((M.avis || []).length) {
    var n = M.nombre || M.avis.length;
    var moy = M.note || M.avis.reduce(function (s, a) { return s + (a.note || 0); }, 0) / M.avis.length;
    afficher({ ok: true, note: moy, nombre: n, lien: M.lienGoogle || "", avis: M.avis });
    return;
  }
  fetch(API + (API.indexOf("?") > -1 ? "&" : "?") + "action=avis", { method: "GET", redirect: "follow" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(afficher)
    .catch(function () { /* pas d'avis affichés : la section reste masquée */ });
})();
