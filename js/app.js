'use strict';
// =====================================================================
// Application : navigation par adresse (#ecran), pour que le bouton retour
// du telephone fonctionne, en-tete, onglets, installation, hors ligne.
// =====================================================================
const App = {
  ecran: 'accueil', nettoyage: null, invite: null,
  ONGLETS: [['accueil', 'house', 'Accueil'], ['visite', 'compass', 'Visite'], ['defis', 'gamepad-2', 'Défis'], ['contact', 'mail', 'Contact'], ['bilan', 'flag', 'Bilan']],
  TITRES: { accueil: '', visite: 'La visite', defis: 'Les défis', bilan: 'Mon bilan', contact: 'Candidater et contact' },

  init() {
    addEventListener('hashchange', () => this.rendu());
    addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); this.invite = e; const z = $('#installer'); if (z) this.encartInstall(z); });
    addEventListener('appinstalled', () => { this.invite = null; const z = $('#installer'); if (z) z.innerHTML = ''; });
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    this.rendu();
    if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  },

  rendu() {
    let [id, sous] = location.hash.slice(1).split('/'); if (!ECRANS[id]) { id = 'accueil'; sous = ''; }
    if (this.nettoyage) { this.nettoyage(); this.nettoyage = null; }
    this.ecran = id; this.sous = sous || ''; this.droite = '';
    const jeu = DEFIS.includes(id), onglet = jeu ? 'defis' : this.TITRES[id] !== undefined ? id : 'visite';
    document.body.dataset.ecran = id; document.body.classList.toggle('en-jeu', jeu); document.body.classList.toggle('sombre', id === 'defis');
    document.body.classList.toggle('diapo', id === 'presentation'); this.nom = id === 'presentation' ? 'Présentation' : this.TITRES[id] ?? info(id).t; this.majTete();
    $('#onglets').innerHTML = this.ONGLETS.map(([i, icone, t]) => `<a href="#${i}" ${i === onglet ? 'aria-current="page"' : ''}>${ic(icone, 25)}<span>${t}</span></a>`).join('');
    const v = $('#vue'); v.innerHTML = ''; this.nettoyage = ECRANS[id](v, this.sous) || null;
    scrollTo(0, 0); v.focus({ preventScroll: true });
  },
  majTete() {
    const t = $('#tete'), racine = this.TITRES[this.ecran] !== undefined;
    const parent = this.sous ? this.ecran : DEFIS.includes(this.ecran) ? 'defis' : 'visite';
    const droite = this.droite || (this.ecran === 'visite' || this.ecran === 'bilan' ? `${Suivi.n()}/${ACTIVITES.length} étapes` : this.ecran === 'defis' ? `${DEFIS.filter((d) => Suivi.a(d)).length}/6 réussis` : '');
    t.innerHTML = `${racine ? '<img src="img/logo-qlio.png" alt="QLIO">' : `<a class="ico-b" href="#${parent}" aria-label="${DEFIS.includes(this.ecran) ? 'Quitter le défi' : 'Retour'}">${ic(DEFIS.includes(this.ecran) ? 'x' : 'arrow-left', 26)}</a>`}<h1>${this.nom}</h1><span id="droite">${droite}</span><button class="ico-b" id="son" aria-label="${Suivi.d.son ? 'Couper le son' : 'Activer le son'}">${ic(Suivi.d.son ? 'volume-2' : 'volume-x', 22)}</button>`;
    $('#son').onclick = () => { Suivi.d.son = !Suivi.d.son; Suivi.garder(); this.majTete(); Son.joue('clic'); };
    document.title = this.nom ? `${this.nom} · BUT QLIO Évry` : 'BUT QLIO Évry';
  },
  titre(t) { this.nom = t; this.majTete(); },
  titreDroite(t) { this.droite = t; const d = $('#droite'); if (d) d.textContent = t; },

  // Proposition d'installation, adaptee au telephone
  encartInstall(z) {
    if (!z || matchMedia('(display-mode: standalone)').matches || navigator.standalone || location.protocol === 'file:') return;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (!ios && !this.invite) { z.innerHTML = ''; return; }
    z.innerHTML = `<section class="inst">${ic('smartphone', 30)}<div><b>Gardez QLIO sur votre téléphone</b><p>${ios ? `Dans Safari, touchez Partager ${ic('share', 18)} puis « Sur l'écran d'accueil ».` : 'L\'application fonctionne ensuite sans connexion.'}</p>${ios ? '' : `<button class="btn">${ic('download', 22)} Installer</button>`}</div></section>`;
    const b = $('.btn', z); if (b) b.onclick = async () => { const i = this.invite; this.invite = null; z.innerHTML = ''; if (i) { i.prompt(); await i.userChoice.catch(() => {}); } };
  }
};
App.init();
