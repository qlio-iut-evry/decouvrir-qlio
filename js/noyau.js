'use strict';
// =====================================================================
// Noyau : utilitaires, progression enregistree sur le telephone, sons,
// composants communs (rubriques, anneau, partage).
// Rien n'est envoye sur Internet : tout reste dans le navigateur.
// =====================================================================
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const melange = (t) => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hasard = (t) => t[Math.floor(Math.random() * t.length)];
const emo = (e) => `<span class="emo" aria-hidden="true">${e}</span>`;
const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

// ---------------------------------------------------------------------
// Progression
// ---------------------------------------------------------------------
const Suivi = {
  cle: 'qlio-tel-v1', d: null,
  vide: () => ({ etapes: [], vus: {}, records: {}, profil: null, son: true }),
  charger() { let x = null; try { x = JSON.parse(localStorage.getItem(this.cle)); } catch { /* stockage bloque */ } this.d = Object.assign(this.vide(), x || {}); },
  garder() { try { localStorage.setItem(this.cle, JSON.stringify(this.d)); } catch { /* navigation privee : la visite fonctionne sans sauvegarde */ } },
  a(id) { return this.d.etapes.includes(id); },
  n() { return this.d.etapes.length; },
  valider(id) { if (this.a(id)) return false; this.d.etapes.push(id); this.garder(); Son.joue('etape'); App.majTete(); return true; },
  vu(groupe, x) { const l = this.d.vus[groupe] || (this.d.vus[groupe] = []); if (!l.includes(x)) { l.push(x); this.garder(); } return l.length; },
  aVu(groupe, x) { return (this.d.vus[groupe] || []).includes(x); },
  nVus(groupe) { return (this.d.vus[groupe] || []).length; },
  score(id, s) { const avant = this.d.records[id]; const rec = avant === undefined || s > avant; if (rec) { this.d.records[id] = s; this.garder(); } return { rec, avant }; },
  effacer() { const son = this.d.son; this.d = this.vide(); this.d.son = son; this.garder(); }
};
Suivi.charger();
const info = (id) => ACTIVITES.find((a) => a.id === id);

// ---------------------------------------------------------------------
// Sons : bruitages courts uniquement, pas de musique
// ---------------------------------------------------------------------
const Son = {
  ctx: null, tampons: {}, noms: ['clic', 'ok', 'ko', 'etape', 'fin', 'tic'],
  async preparer() { // appele au premier toucher (obligatoire sur iPhone)
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    this.ctx = new C();
    await Promise.all(this.noms.map(async (n) => { try { const r = await fetch(`son/${n}.wav`); const b = await r.arrayBuffer(); this.tampons[n] = await new Promise((ok, ko) => this.ctx.decodeAudioData(b, ok, ko)); } catch { /* son absent */ } }));
  },
  joue(n) {
    if (!Suivi.d.son || document.hidden) return;
    const b = this.tampons[n];
    if (!b) { if (location.protocol === 'file:') { const a = new Audio(`son/${n}.wav`); a.volume = .5; a.play().catch(() => {}); } return; }
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; g.gain.value = n === 'tic' ? .3 : .5; s.connect(g).connect(this.ctx.destination); s.start();
  }
};
['touchend', 'pointerup'].forEach((e) => addEventListener(e, () => Son.preparer(), { passive: true }));

// ---------------------------------------------------------------------
// Composants
// ---------------------------------------------------------------------
function anneau(pct, txt, leg = '') {
  const c = 2 * Math.PI * 42;
  const n = el(`<div class="anneau"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle class="val" cx="50" cy="50" r="42" stroke-dasharray="${c}" stroke-dashoffset="${c}"/></svg><div><b>${txt}</b>${leg ? `<small>${leg}</small>` : ''}</div></div>`);
  setTimeout(() => { $('.val', n).style.strokeDashoffset = c * (1 - Math.max(0, Math.min(100, pct)) / 100); }, 60);
  return n;
}
function toast(m) { $$('.toast').forEach((t) => t.remove()); const t = el(`<div class="toast" role="status">${m}</div>`); document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }

// Intro d'un ecran : photo + phrase
const intro = (img, texte) => `<section class="intro" style="background-image:linear-gradient(90deg,rgba(26,15,21,.94) 25%,rgba(26,15,21,.6)),url(img/${img}.jpg)"><p>${texte}</p></section>`;

// Encart de fin de lecture : il se place APRES le contenu, jamais par-dessus
function suiteVisite(id) {
  const n = Suivi.n(), tot = ACTIVITES.length;
  const visites = ['evry', 'competences', 'profil', 'metiers', 'outils', 'decouvrir'];
  const s = visites.find((x) => x !== id && !Suivi.a(x)) || ['qualite', 'picking', 'stock', 'lean', 'planete', 'eclair'].find((x) => !Suivi.a(x));
  return el(`<section class="etape"><div class="etape-h">${ic('circle-check', 30, 2.4)}<div><b>${n === tot ? 'Visite complète !' : 'Étape validée'}</b><span>${n} sur ${tot}</span></div></div>
    <a class="btn" href="#${s || 'bilan'}">${s ? `${info(s).t}` : 'Voir mon bilan'} ${ic('arrow-right', 22)}</a></section>`);
}

// Rubriques : pastilles a faire defiler en haut, contenu, bouton « rubrique suivante ».
// L'etape est validee quand toutes les rubriques ont ete ouvertes.
function rubriques(p, id, liste, apres) {
  const barre = el(`<div class="puces" role="tablist">${liste.map((r, k) => `<button role="tab" data-k="${k}">${ic(r.ic, 18)} ${r.t}</button>`).join('')}</div>`);
  const zone = el('<div class="zone"></div>'); p.append(barre, zone);
  const montre = (k, defile = true) => {
    const n = Suivi.vu(id, k); zone.innerHTML = liste[k].html();
    $$('button', barre).forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.classList.toggle('vu', Suivi.aVu(id, j)); });
    const b = $$('button', barre)[k]; barre.scrollTo({ left: b.offsetLeft - 16, behavior: defile ? 'smooth' : 'auto' });
    if (k + 1 < liste.length) { const s = el(`<button class="btn b">${liste[k + 1].t} ${ic('arrow-right', 22)}</button>`); s.onclick = () => { Son.joue('clic'); montre(k + 1); }; zone.appendChild(s); }
    if (n === liste.length) { Suivi.valider(id); if (k + 1 === liste.length || !zone.querySelector('.btn.b')) zone.appendChild(suiteVisite(id)); }
    if (apres) apres(zone, k);
    if (defile) scrollTo(0, 0);
  };
  $$('button', barre).forEach((b) => b.onclick = () => { Son.joue('clic'); montre(+b.dataset.k); });
  montre(0, false);
}

// Resultat en trois barres (test d'orientation, explorateur de metiers)
const barres3 = (valeurs, tot) => `<div class="carte barres">${Object.keys(valeurs).sort((a, b) => valeurs[b] - valeurs[a]).map((k) => {
  const P = PARCOURS[k], pc = Math.round(valeurs[k] / (tot || 1) * 100);
  return `<div style="--c:${P.couleur}"><p><b>${ic(P.ic, 20)} ${P.court}</b><b>${pc} %</b></p><i><u style="width:${pc}%"></u></i></div>`; }).join('')}</div>`;

async function partager(texte) {
  const url = /^https?:/.test(location.protocol) ? location.origin + location.pathname : '';
  try {
    if (navigator.share) await navigator.share({ title: 'BUT QLIO Évry', text: texte, ...(url ? { url } : {}) });
    else { await navigator.clipboard.writeText(`${texte} ${url}`.trim()); toast('Texte copié : collez-le dans un message'); }
  } catch (e) { if (e && e.name !== 'AbortError') toast('Le partage n\'est pas disponible ici'); }
}
