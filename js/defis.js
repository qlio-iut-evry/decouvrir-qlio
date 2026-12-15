'use strict';
// =====================================================================
// Les 6 defis. Chaque defi : regle en 3 points, 3-2-1, partie, resultat.
// JEUX[id](zone, J) : J.gauche / J.droite mettent a jour l'en-tete,
// J.fin(...) affiche le resultat ; la valeur renvoyee est un nettoyage.
// =====================================================================
const DEFIS = ['qualite', 'picking', 'stock', 'lean', 'planete', 'eclair'];
const JEUX = {};

ECRANS.defis = (p) => {
  p.innerHTML = `<div class="corps"><p class="defis-int">Mettez-vous dans la peau d'un pro et battez votre record.</p><div class="defis">${DEFIS.map((id) => { const a = info(id), r = Suivi.d.records[id]; return `<a href="#${id}">${ic(a.ic, 36)}<b>${a.t}</b><small>${r !== undefined ? `Votre record : ${r} pts` : a.s}</small><span>${r !== undefined ? 'Rejouer' : 'Jouer'}</span></a>`; }).join('')}</div></div>`;
};

DEFIS.forEach((id) => { ECRANS[id] = (p) => {
  let nettoie = null, minuteurs = [], vivant = true;
  const z = el('<div class="jeu"></div>'); p.appendChild(z);
  const J = {
    score(s) { App.titreDroite(s); },
    apres(f, ms) { minuteurs.push(setTimeout(() => { if (vivant) f(); }, ms)); },
    fin({ score, titre, message, pct, txt, leg, plus = '' }) {
      if (nettoie) { nettoie(); nettoie = null; }
      const r = Suivi.score(id, score), nouv = Suivi.valider(id); if (!nouv) Son.joue('fin');
      const s = DEFIS.find((x) => x !== id && !Suivi.a(x)); App.titreDroite(''); z.className = 'jeu resultat';
      z.innerHTML = `<section class="fin"><div class="fin-h"></div><h2>${score} points</h2>${r.rec && r.avant !== undefined ? `<span class="rec">${ic('trophy', 18)} Nouveau record !</span>` : r.avant !== undefined ? `<span class="rec gris">Votre record : ${r.avant} pts</span>` : ''}<p class="fin-t">${titre}</p><p>${message}</p></section>${plus}
        <section class="conc">${ic('graduation-cap', 28)}<div><b>Et en BUT QLIO ?</b><p>${CONCLUSIONS[id]}</p></div></section>${nouv ? `<p class="ok-l">${ic('circle-check', 20)} Étape validée, ${Suivi.n()} sur ${ACTIVITES.length}</p>` : ''}
        ${s ? `<a class="btn" href="#${s}">${info(s).t} ${ic('arrow-right', 22)}</a>` : `<a class="btn" href="#bilan">Voir mon bilan ${ic('arrow-right', 22)}</a>`}<div class="duo-btn"><button class="btn b" id="re">${ic('rotate-ccw', 20)} Rejouer</button><a class="btn b" href="#defis">Les défis</a></div>`;
      $('.fin-h', z).appendChild(anneau(pct, txt, leg)); $('#re', z).onclick = () => App.rendu(); scrollTo(0, 0);
    }
  };
  const a = info(id);
  z.innerHTML = `<div class="regle"><span class="regle-ic">${ic(a.ic, 44)}</span><ol>${REGLES[id].map(([i, t]) => `<li>${ic(i, 32)}<span>${t}</span></li>`).join('')}</ol>${id === 'qualite' ? `<div class="legende">${[['Parfaite', null], ['Fissure', 'fissure'], ['Rouille', 'rouille'], ['Déformée', 'deforme']].map(([t, d]) => `<div class="${d ? 'ko' : ''}">${svgPiece('engrenage', d)}<span>${t}</span></div>`).join('')}</div>` : ''}<button class="btn jaune">${ic('play', 24)} J'ai compris, c'est parti !</button></div>`;
  $('.btn', z).onclick = () => {
    Son.joue('clic'); z.innerHTML = '<div class="decompte" aria-live="assertive"></div>'; let n = 3;
    const tic = () => { const d = $('.decompte', z); if (!d) return; d.innerHTML = `<b>${n || 'GO !'}</b>`; Son.joue(n ? 'tic' : 'ok'); if (n--) J.apres(tic, 650); else J.apres(() => { z.innerHTML = ''; nettoie = JEUX[id](z, J) || null; }, 400); }; tic();
  };
  return () => { vivant = false; minuteurs.forEach(clearTimeout); if (nettoie) nettoie(); };
}; });

// ---------------------------------------------------------------------
// Pieces mecaniques dessinees, avec ou sans defaut
// ---------------------------------------------------------------------
let _idPiece = 0;
function svgPiece(forme, defaut) {
  const id = 'pg' + (++_idPiece), rouille = defaut === 'rouille';
  const [c1, c2, c3] = rouille ? ['#f0b27a', '#b45f2a', '#6b2f12'] : ['#ffffff', '#a7b1c2', '#334155'];
  let corps;
  if (forme === 'engrenage') {
    let d = ''; for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2, b = (k + 1) / 24 * Math.PI * 2, r = k % 2 ? 34 : 44; d += `${k ? 'L' : 'M'}${50 + r * Math.cos(a + .05)},${50 + r * Math.sin(a + .05)} L${50 + r * Math.cos(b - .05)},${50 + r * Math.sin(b - .05)} `; }
    corps = `<path d="${d}Z" fill="url(#${id})" stroke="#111" stroke-width="3" stroke-linejoin="round"/>${[0, 1, 2, 3, 4, 5].map((k) => `<circle cx="${50 + 20 * Math.cos(k * Math.PI / 3)}" cy="${50 + 20 * Math.sin(k * Math.PI / 3)}" r="3.2" fill="#1f2937"/>`).join('')}<circle cx="50" cy="50" r="11" fill="#1f2937" stroke="#111" stroke-width="3"/>`;
  } else if (forme === 'ecrou') {
    corps = `<polygon points="${[...Array(6)].map((_, k) => { const a = k * Math.PI / 3 + Math.PI / 6; return `${50 + 43 * Math.cos(a)},${50 + 43 * Math.sin(a)}`; }).join(' ')}" fill="url(#${id})" stroke="#111" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="50" r="17" fill="#1f2937" stroke="#111" stroke-width="3"/>`;
  } else corps = `<circle cx="50" cy="50" r="42" fill="url(#${id})" stroke="#111" stroke-width="3"/><circle cx="50" cy="50" r="32" fill="none" stroke="${c3}" stroke-opacity=".35" stroke-width="2"/><circle cx="50" cy="50" r="19" fill="#1f2937" stroke="#111" stroke-width="3"/>`;
  let x = '<path d="M26 28 Q40 16 58 20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>';
  if (defaut === 'fissure') { const f = 'M18 24 L36 38 L30 47 L50 57 L43 65 L64 82'; x += `<path d="${f}" fill="none" stroke="#111" stroke-width="7" stroke-linejoin="round"/><path d="${f}" fill="none" stroke="#ef4444" stroke-width="3" stroke-linejoin="round"/>`; }
  if (rouille) x += '<circle cx="30" cy="34" r="8" fill="#7c2d12" opacity=".65"/><circle cx="68" cy="68" r="10" fill="#7c2d12" opacity=".6"/><circle cx="72" cy="32" r="5" fill="#9a3412" opacity=".7"/>';
  return `<svg viewBox="0 0 100 100"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient></defs><g${defaut === 'deforme' ? ' transform="translate(50 50) scale(1.12 .6) rotate(14) translate(-50 -50)"' : ''}>${corps}${x}</g></svg>`;
}

// ---------------------------------------------------------------------
// CHASSE AUX DEFAUTS : deux tapis verticaux, 45 secondes
// ---------------------------------------------------------------------
JEUX.qualite = (z, J) => {
  const DUREE = 45, T = 84; let pieces = [], score = 0, combo = 0, total = 0, rates = 0, t = 0, dernier = 0, prochain = 0, raf = 0, sec = DUREE;
  z.className = 'jeu tapis-jeu'; z.innerHTML = '<div class="hud"><b id="q-s">0 point</b><span>Touchez les pièces défectueuses</span></div><div class="tapis"><i></i><i></i></div>';
  const zone = $('.tapis', z), maj = () => { $('#q-s', z).textContent = pl(score, 'point').replace('-1 point', '−1 point'); };
  const pop = (x, y, txt, ok) => { const n = el(`<b class="pop ${ok ? 'ok' : ''}" style="left:${x}px;top:${y}px">${txt}</b>`); zone.appendChild(n); n.onanimationend = () => n.remove(); };
  const creer = () => {
    const L = [0, 1].filter((l) => !pieces.some((o) => o.l === l && !o.fini && o.y < 12)); if (!L.length) return false;
    const l = hasard(L), d = Math.random() < .4 ? hasard(['fissure', 'rouille', 'deforme']) : null; if (d) total++;
    const n = el(`<button class="piece" aria-label="Pièce">${svgPiece(hasard(['engrenage', 'ecrou', 'rondelle']), d)}</button>`), o = { n, l, y: -T, d, fini: false, x: zone.clientWidth * (l ? .75 : .25) - T / 2 };
    n.onpointerdown = (e) => { e.preventDefault(); if (o.fini) return; o.fini = true;
      if (d) { combo++; const g = 10 + Math.min(combo - 1, 5) * 2; score += g; Son.joue('ok'); pop(o.x, o.y, `+${g}`, true); } else { combo = 0; score -= 15; Son.joue('ko'); pop(o.x, o.y, '−15 conforme'); }
      n.classList.add('ejecte'); setTimeout(() => n.remove(), 300); maj(); };
    zone.appendChild(n); pieces.push(o); return true;
  };
  const boucle = (h) => {
    const dt = Math.min(50, h - (dernier || h)) / 1000; dernier = h; t += dt; const H = zone.clientHeight, v = (H / 4.6) * (1 + t / 70);
    if (t >= prochain && creer()) prochain = t + Math.max(.42, .95 - t * .011) * (.75 + Math.random() * .5);
    pieces = pieces.filter((o) => { if (o.fini) return false; o.y += v * dt; o.n.style.transform = `translate(${o.x}px,${o.y}px)`; if (o.y > H) { o.n.remove(); if (o.d) { rates++; combo = 0; score -= 10; Son.joue('ko'); pop(o.x - 10, H - 70, '−10 réclamation'); maj(); } return false; } return true; });
    const r = Math.max(0, Math.ceil(DUREE - t)); if (r !== sec) { sec = r; J.score(`${r} s`); if (r <= 5 && r) Son.joue('tic'); }
    if (t >= DUREE) return finir(); raf = requestAnimationFrame(boucle);
  };
  const finir = () => { total -= pieces.filter((o) => o.d).length; const pris = total - rates, q = total ? Math.round(pris / total * 100) : 100; J.fin({ score: Math.max(0, score), titre: `${pris} pièce(s) défectueuse(s) écartée(s) sur ${total}`, pct: q, txt: `${q} %`, leg: 'repérées', message: 'En BUT QLIO, l\'objectif va plus loin : <b>supprimer la cause</b> des défauts, pour ne plus avoir à les trier.' }); };
  J.score(`${DUREE} s`); maj(); raf = requestAnimationFrame(boucle); return () => cancelAnimationFrame(raf);
};

// ---------------------------------------------------------------------
// COURSE EN ENTREPOT : 3 bons de commande, 18 casiers
// ---------------------------------------------------------------------
JEUX.picking = (z, J) => {
  let m = 0, err = 0; const t0 = performance.now(), temps = () => (performance.now() - t0) / 1000 + err * 3, fr = (x) => x.toFixed(1).replace('.', ',');
  z.className = 'jeu entrepot'; const it = setInterval(() => J.score(`${fr(temps())} s`), 100);
  const tour = () => {
    const a = melange(EMO_ARTICLES.map((_, k) => k)), bon = a.slice(0, 4 + m), reste = new Set(bon); let passe = false;
    z.innerHTML = `<div class="bon"><small>Bon ${m + 1} sur 3${err ? ` · ${pl(err, 'erreur')} (+${err * 3} s)` : ''}</small><div>${bon.map((x) => `<span data-a="${x}">${emo(EMO_ARTICLES[x])}</span>`).join('')}</div></div><div class="rayons">${melange(a.slice(0, 18)).map((x, i) => `<button data-a="${x}"><small>${'ABCDEF'[Math.floor(i / 3)]}${i % 3 + 1}</small>${emo(EMO_ARTICLES[x])}</button>`).join('')}</div>`;
    $$('.rayons button', z).forEach((b) => b.onclick = () => { const x = +b.dataset.a; if (b.classList.contains('ok') || passe) return;
      if (reste.delete(x)) { b.classList.add('ok'); Son.joue('ok'); $(`.bon [data-a="${x}"]`, z).classList.add('pris'); if (!reste.size) { passe = true; m++; m < 3 ? J.apres(tour, 350) : finir(); } }
      else { err++; Son.joue('ko'); $('.bon small', z).textContent = `Bon ${m + 1} sur 3 · ${pl(err, 'erreur')} (+${err * 3} s)`; b.classList.remove('ko'); void b.offsetWidth; b.classList.add('ko'); } });
  };
  const finir = () => { clearInterval(it); const T = temps(); J.apres(() => J.fin({ score: Math.max(0, Math.round(2000 - T * 40)), titre: `15 articles prélevés en ${fr(T)} s, pénalités comprises`, pct: Math.max(5, 100 - err * 15), txt: err, leg: err > 1 ? 'erreurs' : 'erreur', message: 'Dans un vrai entrepôt, un logiciel (le WMS) indique le chemin le plus court et range les articles les plus demandés près de la sortie.' }), 300); };
  tour(); return () => clearInterval(it);
};

// ---------------------------------------------------------------------
// ZERO RUPTURE : un magasin de trottinettes pendant 6 semaines
// ---------------------------------------------------------------------
JEUX.stock = (z, J) => {
  const prevus = [30, 35, 30, 55, 40, 30], reels = prevus.map((d) => d + Math.round((Math.random() - .5) * 10)); let t = 0, stock = 10, cmd = 20, score = 0, sv = 0, cl = 0, pe = 0, dort = 0;
  z.className = 'jeu magasin'; const rang = (n, e) => n ? emo(e).repeat(Math.min(12, Math.ceil(n / 5))) : 'vide';
  const commande = () => {
    J.score(`${Math.max(0, score)} pts`);
    z.innerHTML = `<p class="sem">Semaine ${t + 1} sur 6${t === 3 ? ' <b>Promo !</b>' : ''}</p><div class="duo"><div class="case"><small>En réserve</small><b>${stock}</b><div>${rang(stock, '🛴')}</div></div><div class="case"><small>Clients attendus</small><b>≈ ${prevus[t]}</b><div>${rang(prevus[t], '🙂')}</div></div></div>
      <div class="cmd"><p>${emo('🚚')} Combien commandez-vous ?</p><div class="qte"><button data-d="-5" aria-label="5 de moins">−5</button><output></output><button data-d="5" aria-label="5 de plus">+5</button></div><small></small><div class="jauge"><i></i><u style="left:${prevus[t] / 90 * 100}%"></u></div><em aria-live="polite"></em></div>
      <button class="btn jaune">${ic('store', 24)} Ouvrir le magasin</button><p class="bareme">${emo('😃')} servi +10 · ${emo('😡')} pas servi −20 · ${emo('🛴')} en réserve −2</p>`;
    const maj = () => { const tot = stock + cmd, e = tot - prevus[t], [txt, c] = e < -2 ? ['Risque de clients mécontents !', '#dc2626'] : e > 12 ? ['Beaucoup de trottinettes vont dormir…', '#b45309'] : ['Bien vu, ça semble juste !', '#15803d']; $('output', z).textContent = cmd; $('.cmd small', z).textContent = `Ouverture avec ${tot} trottinettes. Le trait noir : les clients attendus.`; $('.jauge i', z).style.cssText = `width:${Math.min(100, tot / 90 * 100)}%;background:${c}`; const m = $('.cmd em', z); m.textContent = txt; m.style.color = c; };
    $$('.qte button', z).forEach((b) => b.onclick = () => { cmd = Math.max(0, Math.min(80, cmd + +b.dataset.d)); Son.joue('tic'); maj(); }); $('.jaune', z).onclick = ouvrir; maj();
  };
  const ouvrir = () => {
    stock += cmd; const d = reels[t], s = Math.min(stock, d), p = d - s; stock -= s; const pts = s * 10 - p * 20 - stock * 2; score += pts; sv += s; cl += d; pe += p; dort += stock; Son.joue(p ? 'ko' : 'ok'); J.score(`${Math.max(0, score)} pts`);
    z.innerHTML = `<p class="sem">Semaine ${t + 1} sur 6</p><h2 class="bulle">${p ? `Aïe ! ${p} client${p > 1 ? 's sont repartis' : ' est reparti'} les mains vides.` : stock > 12 ? `Tout le monde est servi, mais ${stock} trottinettes dorment en réserve.` : 'Parfait ! Clients servis, réserve presque vide.'}</h2><div class="visages">${emo('😃').repeat(Math.ceil(s / 5))}${emo('😡').repeat(Math.ceil(p / 5))}</div>
      <div class="grille2"><div class="chiffre"><b>${d}</b><span>clients venus</span></div><div class="chiffre"><b>${s}</b><span>servis</span></div><div class="chiffre"><b>${p}</b><span>sans trottinette</span></div><div class="chiffre"><b>${stock}</b><span>en réserve</span></div></div><p class="pts ${pts < 0 ? 'neg' : ''}">${pts >= 0 ? '+' : '−'}${Math.abs(pts)} points</p><button class="btn">${t < 5 ? 'Semaine suivante' : 'Voir le résultat'} ${ic('arrow-right', 22)}</button>`;
    $('.btn', z).onclick = () => { t++; cmd = 20; scrollTo(0, 0); t < 6 ? commande() : finir(); }; scrollTo(0, 0);
  };
  const finir = () => { const q = Math.round(sv / cl * 100); J.fin({ score: Math.max(0, score), titre: `${pe} client(s) perdu(s), ${dort} trottinette(s) restée(s) en réserve`, pct: q, txt: `${q} %`, leg: 'servis', message: pe === 0 && dort < 40 ? 'Un vrai pro de l\'approvisionnement : clients servis et réserve maîtrisée.' : pe > 10 ? 'Trop de clients repartis les mains vides : un petit stock de sécurité aurait évité ça.' : 'Clients bien servis. Le bon dosage entre service et réserve, ça s\'apprend !' }); };
  commande();
};

// ---------------------------------------------------------------------
// TRAQUE AU GASPILLAGE : toucher le bon bac
// ---------------------------------------------------------------------
JEUX.lean = (z, J) => {
  const types = melange([...new Set(SITUATIONS_LEAN.map((s) => s.ok))]).slice(0, 4), dispo = melange(SITUATIONS_LEAN.filter((s) => types.includes(s.ok))), un = types.map((t) => dispo.find((s) => s.ok === t));
  const cartes = melange([...un, ...dispo.filter((s) => !un.includes(s))].slice(0, 6)), N = cartes.length, C = ['#c2410c', '#1d4ed8', '#15803d', '#be185d']; let k = 0, score = 0, bon = 0, bloque = false; const t0 = performance.now();
  z.className = 'jeu tri'; z.innerHTML = `<div class="situ" aria-live="polite"></div><div class="bacs">${types.map((t, i) => `<button data-t="${t}" style="--c:${C[i]}">${emo(EMO_MUDA[t][0])}<b>${EMO_MUDA[t][1]}</b><small>${EMO_MUDA[t][2]}</small></button>`).join('')}</div>`;
  const montre = () => { J.score(`${score} pts`); const s = cartes[k]; $('.situ', z).innerHTML = `<small>Carte ${k + 1} sur ${N}</small>${emo(s.e)}<p>${s.t}</p>`; };
  $$('.bacs button', z).forEach((b) => b.onclick = () => { if (bloque) return; bloque = true; const ok = b.dataset.t === cartes[k].ok; if (ok) { score += 150; bon++; } Son.joue(ok ? 'ok' : 'ko'); b.classList.add(ok ? 'ok' : 'faux'); if (!ok) $(`.bacs [data-t="${cartes[k].ok}"]`, z).classList.add('ok'); J.score(`${score} pts`);
    J.apres(() => { $$('.bacs button', z).forEach((x) => x.classList.remove('ok', 'faux')); bloque = false; k++; k < N ? montre() : finir(); }, ok ? 550 : 1400); });
  const finir = () => { const bonus = bon ? Math.max(0, Math.round(300 - (performance.now() - t0) / 200)) : 0; J.fin({ score: score + bonus, titre: bonus ? `Dont bonus de rapidité : +${bonus}` : 'Traque terminée', pct: bon / N * 100, txt: `${bon}/${N}`, leg: 'bien rangées', message: 'Il existe 8 gaspillages en tout. Les repérer et les supprimer, c\'est le <b>Lean</b>, la méthode née chez Toyota et utilisée partout, de l\'usine à l\'hôpital.' }); };
  montre();
};

// ---------------------------------------------------------------------
// USINE VERTE : 6 gaspillages en deux vagues de 6 cartes, 30 secondes
// ---------------------------------------------------------------------
JEUX.planete = (z, J) => {
  let it = null; z.className = 'jeu verte';
  z.innerHTML = `<h2>Choisissez votre secteur</h2><div class="secteurs">${Object.entries(SECTEURS_VERTS).map(([k, S]) => `<button data-k="${k}">${emo(S.e)}<b>${S.t}</b>${ic('chevron-right', 26)}</button>`).join('')}</div><p class="aide">Le chrono démarre dès votre choix.</p>`;
  $$('.secteurs button', z).forEach((b) => b.onclick = () => jouer(SECTEURS_VERTS[b.dataset.k]));
  const jouer = (S) => {
    Son.joue('clic'); const f = melange(S.fuites).slice(0, 6), v = melange(S.vertueux).slice(0, 6), vagues = [0, 1].map((i) => melange([...f.slice(i * 3, i * 3 + 3).map((x) => ({ ...x, f: true })), ...v.slice(i * 3, i * 3 + 3)]));
    const trouves = []; let w = 0, score = 0, fautes = 0, s = 30, fini = false;
    const vague = () => { z.innerHTML = `<div class="hud"><b>Trouvez les gaspillages</b><b id="v-n">${trouves.length}/6</b></div><div class="cartes6">${vagues[w].map((T, k) => `<button data-k="${k}">${emo(T.e)}<b>${T.t}</b></button>`).join('')}</div>`;
      $$('.cartes6 button', z).forEach((b) => b.onclick = () => { const T = vagues[w][+b.dataset.k]; if (fini || b.classList.contains('ok') || b.classList.contains('deja')) return;
        if (T.f) { trouves.push(T); score += 150 + s * 5; Son.joue('ok'); b.classList.add('ok'); $('#v-n', z).textContent = `${trouves.length}/6`; if (trouves.length === 6) J.apres(finir, 500); else if (trouves.length === 3) J.apres(() => { if (!fini) { w = 1; vague(); } }, 450); }
        else { fautes++; score = Math.max(0, score - 60); Son.joue('ko'); b.classList.add('deja'); $('b', b).textContent = 'Déjà bien fait !'; } }); };
    const finir = () => { if (fini) return; fini = true; clearInterval(it); const n = trouves.length;
      J.fin({ score, titre: `${S.t}${fautes ? `, ${pl(fautes, 'fausse')} alerte${fautes > 1 ? 's' : ''}` : ''}`, pct: n / 6 * 100, txt: `${n}/6`, leg: 'trouvés', message: 'Repérer, mesurer, corriger : c\'est la démarche qualité et environnement (norme ISO 14001), dans tous les secteurs.', plus: `<h2>Les solutions</h2><ul class="liste">${f.map((x) => `<li>${emo(x.e)}<span class="tx"><b>${x.fix}</b><small>${x.t}</small></span></li>`).join('')}</ul>` }); };
    J.score('30 s'); vague(); it = setInterval(() => { s--; J.score(`${Math.max(0, s)} s`); if (s <= 5 && s > 0) Son.joue('tic'); if (s <= 0) finir(); }, 1000);
  };
  return () => clearInterval(it);
};

// ---------------------------------------------------------------------
// QUIZ QLIO EVRY : 8 questions, 12 secondes chacune
// ---------------------------------------------------------------------
JEUX.eclair = (z, J) => {
  const qs = melange(QUIZ_QLIO).slice(0, 8); let k = 0, score = 0, combo = 1, bon = 0, raf = 0; z.className = 'jeu quiz';
  const question = () => {
    const Q = qs[k], rep = melange(Q.r.map((t, j) => ({ t, ok: j === Q.ok }))), D = 12000, t0 = performance.now(); let fini = false; J.score(`${score} pts`);
    z.innerHTML = `<div class="chrono"><i></i></div><div class="q"><small>Question ${k + 1} sur 8${combo > 1 ? ` · série x${combo}` : ''}</small><div class="q-emo">${emo(Q.e)}</div><h2>${Q.q}</h2></div><div class="choix">${rep.map((r, j) => `<button data-j="${j}"><span class="let">${'ABCD'[j]}</span>${r.t}</button>`).join('')}</div><p class="reac" aria-live="polite"></p>`;
    const b = $$('.choix button', z), barre = $('.chrono i', z);
    const repondre = (j) => { if (fini) return; fini = true; cancelAnimationFrame(raf); b.forEach((x, i) => { x.disabled = true; if (rep[i].ok) x.classList.add('bon'); }); const R = $('.reac', z);
      if (j !== null && rep[j].ok) { const g = Math.round((100 + 100 * Math.max(0, 1 - (performance.now() - t0) / D)) * combo); score += g; bon++; combo = Math.min(4, combo + 1); Son.joue('ok'); R.textContent = `${hasard(BRAVO_QUIZ)} +${g}`; R.classList.add('ok'); }
      else { combo = 1; Son.joue('ko'); if (j !== null) b[j].classList.add('faux'); R.textContent = j === null ? '⏰ Trop tard !' : hasard(RATE_QUIZ); }
      J.score(`${score} pts`); J.apres(() => { k++; k < 8 ? question() : finir(); }, 1500); };
    b.forEach((x, j) => x.onclick = () => repondre(j));
    const tic = () => { if (fini) return; const r = 1 - (performance.now() - t0) / D; barre.style.transform = `scaleX(${Math.max(0, r)})`; r <= 0 ? repondre(null) : raf = requestAnimationFrame(tic); }; raf = requestAnimationFrame(tic);
  };
  const finir = () => J.fin({ score, titre: 'Quiz terminé', pct: bon / 8 * 100, txt: `${bon}/8`, leg: 'justes', message: bon >= 7 ? 'Impressionnant : vous connaissez déjà bien la formation !' : bon >= 4 ? 'Bon résultat. La visite vous donnera les réponses qui manquent.' : 'Pas de panique : la rubrique « QLIO Évry, chez nous » contient les réponses.' });
  question(); return () => cancelAnimationFrame(raf);
};
