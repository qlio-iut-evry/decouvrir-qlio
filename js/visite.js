'use strict';
// =====================================================================
// Ecrans de visite : accueil, liste, QLIO Evry, metiers au quotidien,
// competences, test d'orientation, explorateur de metiers, bilan.
// Chaque ecran recoit son conteneur et peut renvoyer une fonction de nettoyage.
// =====================================================================
const ECRANS = {};
const ligne = (id) => { const a = info(id); return `<a class="carte lien" href="#${id}" style="--c:${COULEUR[id]}"><span class="pic">${ic(a.ic, 26)}</span><span class="tx"><b>${a.t}</b><small>${a.s}</small></span>${Suivi.a(id) ? `<span class="fait" aria-label="Étape validée">${ic('circle-check', 26)}</span>` : ic('chevron-right', 24)}</a>`; };
const PRES_LIEN = () => `<a class="carte lien" href="#presentation" style="--c:var(--n)"><span class="pic">${ic('presentation', 26)}</span><span class="tx"><b>La présentation du département</b><small>${DIAPOS.length} diapos à faire glisser</small></span>${ic('chevron-right', 24)}</a>`;
// Page a part : la 3D ne ralentit pas le reste de l'application
const USINE_LIEN = () => `<a class="carte lien" href="usine3d/index.html" style="--c:#b93a72"><span class="pic">${ic('factory', 26)}</span><span class="tx"><b>Visiter l'usine 4.0</b><small>En 3D, avec visite guidée</small></span>${ic('chevron-right', 24)}</a>`;
const COULEUR = { evry: '#b93a72', decouvrir: '#b93a72', competences: '#2f6fed', outils: '#2f6fed', profil: '#0f8f60', metiers: '#0f8f60' };
const barreProg = (n, tot) => `<div class="prog" role="progressbar" aria-valuenow="${n}" aria-valuemax="${tot}"><i style="width:${n / tot * 100}%"></i></div>`;

// ---------------------------------------------------------------------
ECRANS.accueil = (p) => {
  const n = Suivi.n();
  const piliers = [['briefcase', 'Apprentissage dès la 1re année', 'Salarié(e), formation financée, 3 ans d\'expérience au diplôme'], ['factory', 'Usine pédagogique 4.0', 'Compétences évaluées en SAÉ, sur site'], ['shield-check', 'Expertise Qualité', 'Maîtrise des procédés, audits, normes ISO'],
    ['truck', 'Expertise Supply Chain', 'Stocks, planification, logistique globale'], ['cpu', 'Expertise Digitalisation', 'ERP, WMS, MES, données, industrie 4.0'], ['hard-hat', 'Des industriels en 3e année', 'Une grande partie des cours assurée par des professionnels']];
  p.innerHTML = `<section class="hero"><img class="hero-logo" src="img/logo-qlio.png" alt="QLIO">
      <div class="hero-tx"><span class="sur">IUT d'Évry · Université d'Évry</span><h1>BUT<em>QLIO</em></h1>
      <p>Qualité, Logistique Industrielle et Organisation. Bac+3, en formation initiale ou en <b>apprentissage dès la 1re année</b>.</p>
      <a class="btn grand" href="#visite">${n ? 'Continuer la visite' : 'Commencer la visite'} ${ic('arrow-right', 26)}</a></div></section>
    <div class="corps">
      <div class="duo"><a class="tuile" href="#profil" style="--c:#0f8f60">${ic('compass', 32)}<b>Quelle option vous ressemble ?</b><small>10 questions</small></a><a class="tuile" href="#defis" style="--c:#5b21b6">${ic('gamepad-2', 32)}<b>Relevez les défis</b><small>6 mini-jeux</small></a></div>
      ${USINE_LIEN()}${PRES_LIEN()}
      <h2>Pourquoi QLIO à Évry</h2>
      <div class="stats"><div><b>93 %</b><span>des diplômés 2025 interrogés étaient apprentis</span></div><div><b>549 k€</b><span>investis dans l'usine pédagogique 4.0</span></div><div><b>150 m</b><span>entre le RER D et l'IUT</span></div></div>
      <ul class="liste">${piliers.map(([i, t, s]) => `<li><span class="pic">${ic(i, 24)}</span><span class="tx"><b>${t}</b><small>${s}</small></span></li>`).join('')}</ul>
      <div class="marches"><div><b>Bac</b></div>${ic('arrow-right', 20)}<div><b>Bac+3</b><small>BUT QLIO</small></div>${ic('arrow-right', 20)}<div><b>Bac+5</b><small>école d'ingénieurs ou master</small></div></div>
      <div id="installer"></div></div>`;
  App.encartInstall($('#installer', p));
};

// ---------------------------------------------------------------------
ECRANS.visite = (p) => {
  const n = Suivi.n(), tot = ACTIVITES.length;
  p.innerHTML = `<div class="corps">${barreProg(n, tot)}
    <h2>Chez nous à Évry</h2>${USINE_LIEN()}${PRES_LIEN()}${ligne('evry')}${ligne('decouvrir')}<h2>Apprendre</h2>${ligne('competences')}${ligne('outils')}<h2>S'orienter</h2>${ligne('profil')}${ligne('metiers')}
    <a class="btn violet" href="#defis">${ic('gamepad-2', 24)} Passer aux défis</a></div>`;
};

// ---------------------------------------------------------------------
ECRANS.evry = (p) => {
  const L = (t, d, i) => `<li><span class="pic">${ic(i, 24)}</span><span class="tx"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</span></li>`;
  const c = el('<div class="corps"></div>'); p.appendChild(c);
  rubriques(c, 'evry', [
    { ic: 'factory', t: 'Usine 4.0', html: () => `<figure><img src="img/up-ligne.jpg" alt="L'usine pédagogique et ses postes d'assemblage" width="900" height="506"><figcaption>L'usine pédagogique, sur le campus d'Évry</figcaption></figure>
      ${USINE_LIEN()}<h2>Dans l'usine 4.0</h2><ul class="liste">${EVRY.usine.map(([i, t]) => L(t, '', i)).join('')}</ul>
      <h2>L'équipe</h2><div class="grille2">${EVRY.equipe.map(([n, t, d]) => `<div class="chiffre"><b>${n}</b><span>${t}</span><small>${d}</small></div>`).join('')}</div>` },
    { ic: 'building-2', t: 'Nos apprentis', html: () => `<div class="gros"><b>93 %</b><p>des diplômés de la promo 2025 interrogés ont fait leur BUT en <strong>apprentissage</strong> : un salaire, une formation financée, 3 ans d'expérience.</p></div>
      <h2>Ils ont accueilli nos apprentis</h2><div class="nuage">${EVRY.entreprises.map((e) => `<span>${e}</span>`).join('')}</div><p class="src">Entreprises citées par les diplômés 2024 et 2025.</p>` },
    { ic: 'graduation-cap', t: 'Nos diplômés', html: () => `<div class="grille2">${EVRY.chiffres.map(([n, t, d]) => `<div class="chiffre"><b>${n}</b><span>${t}</span><small>${d}</small></div>`).join('')}</div>
      <h2>Ils poursuivent notamment à</h2><div class="nuage">${EVRY.ecoles.map((e) => `<span>${e}</span>`).join('')}</div><p class="src">${EVRY.source}</p>` },
    { ic: 'party-popper', t: 'Vie étudiante', html: () => `<figure><img src="img/lignes-karting.jpg" alt="Les kartings électriques fabriqués par les étudiants" width="900" height="506"><figcaption>Le défi karting : 4 kartings électriques fabriqués en 8 heures</figcaption></figure>
      <ul class="liste">${EVRY.vie.map(([i, t, d]) => L(t, d, i)).join('')}</ul>` },
    { ic: 'award', t: 'Nos atouts', html: () => `<h2>Les points forts de QLIO Évry</h2><ul class="liste">${POINTS_FORTS.map((a) => L(a.t, a.d, a.ic)).join('')}</ul>
      <h2>L'Université d'Évry</h2><ul class="liste">${ATOUTS_UNIV.map((a) => `<li><span class="pic">${ic(a.ic, 24)}</span><span class="tx"><b><em>${a.n}</em> ${a.t}</b><small>${a.d}</small></span></li>`).join('')}</ul>` }
  ]);
};

// ---------------------------------------------------------------------
ECRANS.decouvrir = (p) => {
  const c = el(`<div class="corps">${intro('photo-port', 'Peu connus, les diplômés QLIO interviennent derrière la plupart des objets que vous utilisez.')}
    <div class="segment"><button>Objets du quotidien</button><button>Une journée type</button></div><div class="bloc"></div></div>`); p.appendChild(c);
  const z = $('.bloc', c), onglets = $$('.segment button', c);
  const objets = () => {
    z.innerHTML = '<p class="aide">Touchez un objet pour révéler le métier caché.</p>';
    const g = el('<div class="grille2"></div>'); z.appendChild(g);
    QUOTIDIEN.forEach((o) => {
      const P = PARCOURS[o.p];
      const b = el(`<button class="objet" style="--c:${P.couleur}" aria-expanded="false"><span class="pic">${ic(o.ic, 28)}</span><b>${o.t}</b><small>${o.q}</small></button>`);
      let ouvert = false;
      b.onclick = () => { ouvert = !ouvert; Son.joue(ouvert ? 'ok' : 'clic'); b.setAttribute('aria-expanded', ouvert); b.classList.toggle('ouvert', ouvert);
        b.innerHTML = ouvert ? `<em>${P.court}</em><b>${o.m}</b><small>${o.r}</small>` : `<span class="pic">${ic(o.ic, 28)}</span><b>${o.t}</b><small>${o.q}</small>`; };
      g.appendChild(b);
    });
    const s = el(`<button class="btn b">Une journée type ${ic('arrow-right', 22)}</button>`); s.onclick = () => { Son.joue('clic'); montre(1); scrollTo(0, 0); }; z.appendChild(s);
  };
  const journees = () => {
    z.innerHTML = '';
    rubriques(z, 'decouvrir', JOURNEES.map((J) => { const P = PARCOURS[J.p]; return { ic: P.ic, t: P.court, html: () => `<div class="perso" style="--c:${P.couleur};background-image:linear-gradient(transparent 10%,rgba(26,15,21,.88) 62%),url(${P.img})"><b>${J.m}</b><small>Option ${P.nom}</small></div>
      <ol class="frise" style="--c:${P.couleur}">${J.h.map(([h, i, t]) => `<li><b>${h}</b><span class="pic">${ic(i, 20)}</span><p>${t}</p></li>`).join('')}</ol>` }; }));
  };
  const montre = (k) => { onglets.forEach((b, j) => b.setAttribute('aria-pressed', j === k)); k ? journees() : objets(); };
  onglets.forEach((b, k) => b.onclick = () => { Son.joue('clic'); montre(k); });
  montre(0);
};

// ---------------------------------------------------------------------
ECRANS.competences = (p) => {
  const c = el('<div class="corps"></div>'); p.appendChild(c);
  rubriques(c, 'competences', COMPETENCES.map((C) => { const S = C.simple; return { ic: C.ic, t: S.titre, html: () => `<section class="comp" style="--c:${C.c}"><span class="pic">${ic(C.ic, 32)}</span><h2>${S.titre}</h2><p>${S.accroche}</p></section>
    <h2>Concrètement, vous saurez</h2><ul class="liste">${S.savoir.map((t) => `<li style="--c:${C.c}"><span class="coche">${ic('check', 20, 3)}</span><span class="tx">${t}</span></li>`).join('')}</ul>
    <h2>Vous le ferez en vrai, dès la 1re année</h2><ul class="liste">${S.vrai.map(([i, t, x]) => `<li style="--c:${C.c}"><span class="pic">${ic(i, 24)}</span><span class="tx"><b>${t}</b><small>${x}</small></span></li>`).join('')}</ul>
    <p class="exemple">${ic('lightbulb', 24)}<span>${S.ex}</span></p>
    <div class="nuage">${C.outils.slice(0, 5).map((o) => `<span>${o}</span>`).join('')}</div><p class="src">Dans le jargon : « compétence ${C.n} », évaluée en SAÉ.</p>` }; }));
};

// ---------------------------------------------------------------------
ECRANS.profil = (p) => {
  const c = el('<div class="corps plein"></div>'); p.appendChild(c);
  let pts = { sc: 0, qse: 0, num: 0 }, k = 0;
  const historique = [];
  const question = () => {
    const Q = QUIZ_PROFIL[k]; App.titreDroite(`${k + 1}/${QUIZ_PROFIL.length}`);
    c.innerHTML = `${barreProg(k, QUIZ_PROFIL.length)}<div class="q"><div class="q-emo">${emo(Q.e)}</div><h2>${Q.q}</h2></div><div class="choix"></div>`;
    let pris = false;
    melange(Q.r).forEach((r, j) => {
      const b = el(`<button><span class="let">${'ABCD'[j]}</span>${r.t}</button>`);
      b.onclick = () => { if (pris) return; pris = true; Son.joue('clic'); b.classList.add('sel'); historique.push({ ...pts }); Object.entries(r.p).forEach(([x, v]) => { pts[x] += v; }); setTimeout(() => { if (!c.isConnected) return; k++; scrollTo(0, 0); k < QUIZ_PROFIL.length ? question() : fin(); }, 280); };
      $('.choix', c).appendChild(b);
    });
    if (k) { const r = el(`<button class="lien-txt">${ic('arrow-left', 18)} Question précédente</button>`); r.onclick = () => { pts = historique.pop(); k--; question(); }; c.appendChild(r); }
  };
  const fin = () => { Suivi.d.profil = { pts }; Suivi.garder(); Suivi.valider('profil'); Son.joue('fin'); resultat(); };
  const resultat = () => {
    const P = Suivi.d.profil.pts, tot = P.sc + P.qse + P.num, max = Math.max(P.sc, P.qse, P.num);
    const tops = Object.keys(P).filter((x) => P[x] === max), T = PARCOURS[tops[0]];
    App.titreDroite('');
    c.innerHTML = `<section class="res" style="--c:${T.couleur}"><img src="${T.img}" alt="" width="900" height="600"><div><small>${tops.length > 1 ? 'Vos options les plus proches' : 'L\'option la plus proche de votre profil'}</small><h2>${tops.map((x) => PARCOURS[x].nom).join(' et ')}</h2><p>${tops.length > 1 ? 'Votre profil est équilibré : la 1re année, commune à tous, vous aidera à choisir.' : T.pitch}</p></div></section>
      ${barres3(P, tot)}<h2>Métiers visés</h2><div class="nuage">${[...new Set(tops.flatMap((x) => PARCOURS[x].metiers))].map((m) => `<span>${m}</span>`).join('')}</div>
      <p class="exemple">${ic('info', 22)}<span>La 1re année est commune à toutes les options : le choix définitif intervient en 2e année.</span></p>
      <a class="btn" href="#metiers">Explorer les métiers ${ic('arrow-right', 22)}</a><button class="btn b" id="pa">${ic('share-2', 22)} Partager mon résultat</button><button class="lien-txt" id="re">${ic('rotate-ccw', 18)} Refaire le test</button>`;
    $('#pa', c).onclick = () => partager(`Mon option la plus proche en BUT QLIO à l'IUT d'Évry : ${tops.map((x) => PARCOURS[x].nom).join(' et ')}. Et vous ?`);
    $('#re', c).onclick = () => { pts = { sc: 0, qse: 0, num: 0 }; k = 0; historique.length = 0; scrollTo(0, 0); question(); };
  };
  Suivi.d.profil ? resultat() : question();
};

// ---------------------------------------------------------------------
ECRANS.metiers = (p) => {
  const c = el('<div class="corps plein"></div>'); p.appendChild(c);
  const pile = melange(METIERS).slice(0, 12), gardes = []; let k = 0, occupe = false;
  const carte = () => {
    occupe = false; App.titreDroite(`${k + 1}/${pile.length}`);
    const m = pile[k], P = PARCOURS[m.p];
    c.innerHTML = `${barreProg(k, pile.length)}<div class="pile"><article class="fiche" style="--c:${P.couleur}"><span class="tampon oui">Intéressé(e)</span><span class="tampon non">Non</span>
        <div class="fiche-ph" style="background-image:url(${m.img})"></div><div class="fiche-tx"><em>${ic(P.ic, 16)} ${P.court}</em><h2>${m.t}</h2><p>${m.d}</p><ul>${m.jour.map((j) => `<li>${ic('check', 18, 3)}<span>${j}</span></li>`).join('')}</ul></div></article></div>
      <div class="duo-btn"><button class="btn b" id="non">${ic('x', 24)} Pas pour moi</button><button class="btn" id="oui">${ic('check', 24)} Ça m'intéresse</button></div>`;
    const f = $('.fiche', c); let x0 = null, dx = 0;
    const decide = (oui) => { if (occupe) return; occupe = true; if (oui) gardes.push(m); Son.joue(oui ? 'ok' : 'clic'); f.style.transition = 'transform .25s, opacity .25s'; f.style.transform = `translateX(${oui ? 120 : -120}%) rotate(${oui ? 12 : -12}deg)`; f.style.opacity = 0; setTimeout(() => { if (!c.isConnected) return; k++; scrollTo(0, 0); k < pile.length ? carte() : fin(); }, 230); };
    f.onpointerdown = (e) => { if (occupe) return; x0 = e.clientX; dx = 0; f.style.transition = 'none'; };
    f.onpointermove = (e) => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) < 8) return; try { f.setPointerCapture(e.pointerId); } catch { /* rien */ } f.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`; $('.oui', f).style.opacity = Math.max(0, dx / 90); $('.non', f).style.opacity = Math.max(0, -dx / 90); };
    const lache = (annule) => { if (x0 === null) return; x0 = null; if (!annule && Math.abs(dx) > 80) decide(dx > 0); else { f.style.transition = 'transform .25s'; f.style.transform = ''; $$('.tampon', f).forEach((t) => { t.style.opacity = 0; }); } };
    f.onpointerup = () => lache(false); f.onpointercancel = () => lache(true);
    $('#oui', c).onclick = () => decide(true); $('#non', c).onclick = () => decide(false);
  };
  const fin = () => {
    App.titreDroite(''); Suivi.valider('metiers'); Son.joue('fin');
    const s = { sc: 0, qse: 0, num: 0 }; gardes.forEach((m) => s[m.p]++); const max = Math.max(...Object.values(s)); const tops = Object.keys(s).filter((x) => s[x] === max);
    c.innerHTML = gardes.length ? `<section class="res" style="--c:${PARCOURS[tops[0]].couleur}"><div><small>${pl(gardes.length, 'métier')} gardé${gardes.length > 1 ? 's' : ''} sur ${pile.length}</small><h2>${tops.map((x) => PARCOURS[x].court).join(' et ')}</h2><p>C'est l'univers qui revient le plus dans vos choix.</p></div></section>${barres3(s, gardes.length)}
      <h2>Vos métiers</h2><ul class="liste">${gardes.map((m) => `<li style="--c:${PARCOURS[m.p].couleur}"><span class="pic">${ic(m.ic, 24)}</span><span class="tx"><b>${m.t}</b><small>${m.d}</small></span></li>`).join('')}</ul>`
      : `<section class="res"><div><small>Aucun métier gardé</small><h2>Rien ne presse</h2><p>La 1re année du BUT, commune à tous, permet de découvrir ces métiers en situation réelle avant de choisir.</p></div></section>`;
    c.appendChild(suiteVisite('metiers')); const r = el(`<button class="lien-txt">${ic('rotate-ccw', 18)} Recommencer avec d'autres métiers</button>`); r.onclick = () => App.rendu(); c.appendChild(r);
  };
  carte();
};

// ---------------------------------------------------------------------
ECRANS.bilan = (p) => {
  const n = Suivi.n(), tot = ACTIVITES.length;
  const niveau = n === tot ? 'Visite complète, bravo !' : n >= 7 ? 'Visite approfondie' : n >= 3 ? 'Bonne découverte' : n ? 'Premiers pas' : 'La visite commence ici';
  const pr = Suivi.d.profil && Suivi.d.profil.pts; const max = pr && Math.max(...Object.values(pr)); const opt = pr && Object.keys(pr).filter((x) => pr[x] === max);
  const c = el(`<div class="corps"><section class="bilan"></section>
    ${opt ? `<a class="carte lien" href="#profil" style="--c:${PARCOURS[opt[0]].couleur}"><span class="pic">${ic(PARCOURS[opt[0]].ic, 26)}</span><span class="tx"><small>Votre option la plus proche</small><b>${opt.map((x) => PARCOURS[x].court).join(' et ')}</b></span>${ic('chevron-right', 24)}</a>` : ''}
    <h2>Vos étapes</h2><div class="etapes">${ACTIVITES.map((a) => `<a href="#${a.id}" class="${Suivi.a(a.id) ? 'ok' : ''}">${ic(Suivi.a(a.id) ? 'circle-check' : a.ic, 24)}<span>${a.t}</span>${Suivi.d.records[a.id] !== undefined ? `<b>${Suivi.d.records[a.id]} pts</b>` : ''}</a>`).join('')}</div>
    <h2>Et maintenant ?</h2><ol class="suite"><li><b>Venez nous rencontrer</b> lors d'une porte ouverte ou d'une journée d'immersion à l'IUT d'Évry.</li><li><b>Posez vos questions</b> aux étudiants et aux enseignants du département.</li><li><b>Candidatez sur Parcoursup</b> : BUT QLIO, IUT d'Évry, en formation initiale et/ou en apprentissage.</li></ol>
    <a class="btn" href="#contact">Candidater et nous contacter ${ic('arrow-right', 22)}</a>
    <button class="btn b" id="pa">${ic('share-2', 22)} Faire découvrir QLIO</button><div id="installer"></div><button class="lien-txt" id="raz">${ic('rotate-ccw', 18)} Effacer ma progression</button>
    <p class="src">Votre progression reste sur ce téléphone. Aucune donnée n'est collectée ni envoyée.</p></div>`);
  p.appendChild(c);
  const b = $('.bilan', c); b.append(anneau(n / tot * 100, `${n}/${tot}`, 'étapes'), el(`<div><h2>${niveau}</h2><p>${n === tot ? 'Vous avez tout vu. Il ne reste plus qu\'à venir nous voir.' : 'Retrouvez ici tout ce que vous avez exploré.'}</p></div>`));
  App.encartInstall($('#installer', c));
  $('#pa', c).onclick = () => partager('Découvrez le BUT QLIO de l\'IUT d\'Évry : métiers, test d\'orientation et défis.');
  let sur = false; $('#raz', c).onclick = (e) => { if (!sur) { sur = true; e.currentTarget.textContent = 'Toucher encore pour tout effacer'; return; } Suivi.effacer(); toast('Progression effacée'); App.rendu(); App.majTete(); };
};

// ---------------------------------------------------------------------
ECRANS.contact = (p) => {
  const K = CONTACT, plan = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`IUT d'Évry, ${K.adresse}`)}`;
  const L = (url, i, t, s, c, ext) => `<a class="carte lien" href="${url}" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ''} style="--c:${c}"><span class="pic">${ic(i, 26)}</span><span class="tx"><b>${t}</b><small>${s}</small></span>${ic(ext ? 'arrow-up-right' : 'chevron-right', 24)}</a>`;
  p.innerHTML = `<div class="corps"><h2>Candidater sur Parcoursup</h2><p>Deux vœux possibles : vous pouvez demander l'un, l'autre ou les deux.</p>
    ${L(K.initial, 'graduation-cap', 'BUT QLIO en formation initiale', 'Fiche officielle Parcoursup', '#b93a72', 1)}${L(K.apprentissage, 'briefcase', 'BUT QLIO en apprentissage', 'Fiche officielle Parcoursup', '#b93a72', 1)}
    <h2>Nous contacter</h2>${L(`mailto:${K.mail}?subject=${encodeURIComponent('Question sur le BUT QLIO')}`, 'mail', 'Écrire au secrétariat QLIO', K.mail.replace('@', '<wbr>@'), '#2f6fed')}${L(`tel:+33${K.tel.replace(/ /g, '').slice(1)}`, 'phone', 'Appeler l\'IUT', `${K.tel} (accueil)`, '#2f6fed')}${L(K.site, 'globe', 'Site de l\'IUT d\'Évry', K.site.replace('https://', ''), '#2f6fed', 1)}
    <h2>Suivre l'Université d'Évry</h2>${L(K.instagram, 'camera', 'Instagram', 'Compte de l\'université : @univevry', '#5b21b6', 1)}${L(K.linkedin, 'briefcase', 'LinkedIn', 'Page de l\'université', '#5b21b6', 1)}
    <h2>Venir nous voir</h2>${Date.now() < new Date(K.jpo.fin) ? L(K.jpo.url, 'calendar-days', K.jpo.t, K.jpo.s, '#0f8f60', 1) : ''}${L(plan, 'map-pin', 'IUT d\'Évry', K.adresse, '#0f8f60', 1)}<p class="src">Gare RER D Évry-Courcouronnes à 150 m. Les liens ouvrent des sites extérieurs et demandent une connexion Internet.</p></div>`;
};
