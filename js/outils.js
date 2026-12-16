'use strict';
// =====================================================================
// Les outils des pros : une liste, puis un ecran par outil.
// L'etape est validee quand les 8 outils et le catalogue ont ete ouverts.
// =====================================================================
const TOUS_OUTILS = [...OUTILS, { id: 'catalogue', ic: 'book-open', t: 'Catalogue des outils', s: `${CATALOGUE.length} méthodes étudiées en BUT QLIO` }];

ECRANS.outils = (p, sous) => {
  const c = el('<div class="corps"></div>'); p.appendChild(c);
  const i = TOUS_OUTILS.findIndex((o) => o.id === sous);
  if (i < 0) {
    c.innerHTML = `${intro('photo-formation', 'Les méthodes utilisées chaque jour par les pros de la qualité, de la supply chain et de l\'industrie 4.0.')}
      <p class="aide">${Suivi.nVus('outils')} sur ${TOUS_OUTILS.length} outils découverts</p>${TOUS_OUTILS.map((o) => `<a class="carte lien" href="#outils/${o.id}" style="--c:#2f6fed"><span class="pic">${ic(o.ic, 26)}</span><span class="tx"><b>${o.t}</b><small>${o.s}</small></span>${Suivi.aVu('outils', o.id) ? `<span class="fait">${ic('circle-check', 26)}</span>` : ic('chevron-right', 24)}</a>`).join('')}`;
    if (Suivi.a('outils')) c.appendChild(suiteVisite('outils'));
    return;
  }
  const o = TOUS_OUTILS[i]; App.titre(o.t);
  const z = el('<div class="zone"></div>'); c.appendChild(z); DEMOS[o.id](z);
  const n = Suivi.vu('outils', o.id); if (n >= TOUS_OUTILS.length) Suivi.valider('outils');
  const s = TOUS_OUTILS.find((x) => !Suivi.aVu('outils', x.id));
  if (s) c.appendChild(el(`<a class="btn b" href="#outils/${s.id}">${s.t} ${ic('arrow-right', 22)}</a>`)); else c.appendChild(suiteVisite('outils'));
};

const DEMOS = {
  pareto(z) {
    let data = melange(PARETO_DATA), trie = false; const max = Math.max(...data.map((d) => d.n)), tot = data.reduce((s, d) => s + d.n, 0);
    z.innerHTML = `<p>Un entrepôt a relevé ses erreurs de livraison du mois. Lesquelles traiter en priorité ?</p><div class="carte pareto"></div><button class="btn">${ic('chart-column', 22)} Trier par fréquence</button><div class="rep" aria-live="polite"></div>`;
    const dessine = () => { let cum = 0; $('.pareto', z).innerHTML = data.map((d, k) => { cum += d.n; return `<div class="${trie && k < 3 ? 'fort' : ''}"><span>${d.c}</span><i><u style="width:${d.n / max * 100}%"></u></i><b>${d.n}</b>${trie ? `<em>${Math.round(cum / tot * 100)} %</em>` : ''}</div>`; }).join('') + (trie ? '<p class="src">À droite : le pourcentage cumulé des erreurs.</p>' : ''); };
    dessine();
    $('.btn', z).onclick = (e) => { trie = true; data = [...data].sort((a, b) => b.n - a.n); dessine(); Son.joue('ok'); e.currentTarget.remove(); $('.rep', z).innerHTML = `<p class="exemple">${ic('lightbulb', 24)}<span><b>3 causes sur 7 représentent plus de 80 % des erreurs.</b> On les traite en priorité : c'est le principe de Pareto, outil de base du technicien qualité.</span></p>`; };
  },

  ishikawa(z) {
    const causes = melange(ISHIKAWA.causes), places = {}; let k = 0, bloque = false;
    const DEF = { mat: 'Eau, café, gobelets…', mil: 'Température, air, lieu', meth: 'Règles et procédures', mach: 'Équipements et réglages', mo: 'Formation, savoir-faire' };
    z.innerHTML = `<p class="exemple">${ic('triangle-alert', 24)}<span>Problème : <b>${ISHIKAWA.probleme}</b></span></p><div class="cause" aria-live="polite"></div><div class="fam5">${ISHIKAWA.branches.map((b) => `<button data-id="${b.id}"><span>${ic(b.ic, 22)} <b>${b.t}</b><small>${DEF[b.id]}</small></span><ul></ul></button>`).join('')}</div>`;
    const montre = () => { $('.cause', z).innerHTML = k < causes.length ? `<small>Cause ${k + 1} sur ${causes.length} : dans quelle famille la ranger ?</small><b>${causes[k].t}</b>` : `<small>${ic('circle-check', 20)} Diagramme complet</small><b>Les causes sont classées : on peut chercher la bonne.</b>`; $('.cause', z).classList.toggle('fini', k >= causes.length); };
    $$('.fam5 button', z).forEach((b) => b.onclick = () => {
      if (k >= causes.length || bloque) return;
      if (b.dataset.id === causes[k].ok) { places[b.dataset.id] = (places[b.dataset.id] || 0) + 1; $('ul', b).appendChild(el(`<li>${causes[k].t}</li>`)); k++; Son.joue(k === causes.length ? 'fin' : 'ok'); montre(); }
      else { bloque = true; Son.joue('ko'); b.classList.add('faux'); setTimeout(() => { b.classList.remove('faux'); bloque = false; }, 450); }
    });
    montre();
  },

  pdca(z) {
    const E = ['📝', '🛠️', '📊', '🚀'], M = ['Planifier', 'Réaliser', 'Vérifier', 'Agir'], R = 150, r = 70;
    const pt = (q, a) => `${160 + q * Math.cos(a)} ${160 + q * Math.sin(a)}`;
    const arc = (k) => { const a = -Math.PI / 2 + k * Math.PI / 2 + .03, b = a + Math.PI / 2 - .06; return `M${pt(R, a)} A${R} ${R} 0 0 1 ${pt(R, b)} L${pt(r, b)} A${r} ${r} 0 0 0 ${pt(r, a)}Z`; };
    z.innerHTML = `<p>Touchez les étapes dans l'ordre : la roue tourne toujours dans le même sens.</p><svg class="roue" viewBox="0 0 320 320" role="group" aria-label="Roue PDCA">${PDCA.map((x, k) => { const a = -Math.PI / 4 + k * Math.PI / 2, X = 160 + 110 * Math.cos(a), Y = 160 + 110 * Math.sin(a); return `<g data-k="${k}"><path d="${arc(k)}" fill="${x.c}"/><text x="${X}" y="${Y + 4}" class="l">${x.l}</text><text x="${X}" y="${Y + 24}" class="m">${M[k]}</text></g>`; }).join('')}<circle cx="160" cy="160" r="60" fill="#1a0f15"/><text x="160" y="168" class="c">PDCA</text></svg><div class="det" aria-live="polite"></div>
      <p class="exemple">${ic('repeat', 22)}<span>Une fois le cycle bouclé, on recommence avec un nouvel objectif : c'est le <b>Kaizen</b>, l'amélioration continue.</span></p>`;
    const montre = (k, bruit = true) => { if (bruit) Son.joue('ok'); $$('g', z).forEach((g) => g.classList.toggle('on', +g.dataset.k === k)); const x = PDCA[k]; $('.det', z).innerHTML = `<div class="carte fiche-o" style="--c:${x.c}">${emo(E[k])}<div><b>${x.t}</b><p>${x.d}</p></div></div><button class="btn b">${k === 3 ? 'Nouveau cycle' : `Étape suivante : ${M[k + 1]}`} ${ic(k === 3 ? 'repeat' : 'arrow-right', 22)}</button>`; $('.det .btn', z).onclick = () => montre((k + 1) % 4); };
    $$('g', z).forEach((g) => g.onclick = () => montre(+g.dataset.k)); montre(0, false);
  },

  pourquoi(z) {
    const E = ['🚚', '📦', '🔍', '🗄️', '📋']; let k = 0;
    z.innerHTML = `<div class="pb">${emo('😡')}<div><small>Le problème</small><b>${POURQUOI.probleme}</b></div></div><ol class="puits"></ol><div class="bas"><button class="btn">${ic('circle-help', 24)} Pourquoi ? (1/5)</button></div>`;
    $('.btn', z).onclick = () => {
      const t = POURQUOI.etapes[k].replace(/^Pourquoi\s\?\s/, ''); $('.puits', z).appendChild(el(`<li class="${k === 4 ? 'racine' : ''}" style="--k:${k}">${emo(E[k])}<span>${t}</span></li>`)); k++; Son.joue(k === 5 ? 'fin' : 'tic');
      if (k < 5) $('.btn', z).innerHTML = `${ic('circle-help', 24)} Pourquoi ? (${k + 1}/5)`; else $('.bas', z).innerHTML = `<p class="exemple">${ic('target', 24)}<span><b>${POURQUOI.solution.split(/ ?Action/)[0]}</b> Action${POURQUOI.solution.split(/ ?Action/)[1]}</span></p>`;
    };
  },

  '5s'(z) {
    const E = ['🗑️', '🗂️', '🧽', '📏', '🔁'], H = ['😩', '😕', '😐', '🙂', '😊', '😎'], ETAT = ['en désordre', 'trié', 'rangé', 'propre', 'standardisé', 'exemplaire !']; let n = 0;
    z.innerHTML = `<div class="poste"></div><p>Touchez les 5 cartes, dans l'ordre, pour ranger le poste de travail.</p>${CINQ_S.map((x, k) => `<button class="carte s5" data-k="${k}"><span class="num">${k + 1}</span><span class="tx"><b>${x.j}</b><small>Que veut dire ce mot japonais ?</small></span>${emo(E[k])}</button>`).join('')}`;
    const maj = () => { $('.poste', z).innerHTML = `${emo(H[n])}<div><b>Poste de travail : ${ETAT[n]}</b>${barreProg(n, 5)}</div>`; };
    $$('.s5', z).forEach((b) => b.onclick = () => { const k = +b.dataset.k; if (b.classList.contains('ok')) return; if (k !== n) { Son.joue('ko'); toast(`Commencez par la carte ${n + 1}`); return; } n++; b.classList.add('ok'); const x = CINQ_S[k]; $('.tx', b).innerHTML = `<b>${x.f}</b><em>${x.j}</em><small>${x.d}</small>`; Son.joue(n === 5 ? 'fin' : 'ok'); maj(); });
    maj();
  },

  kanban(z) {
    const P = { 'OF 101': '🚲', 'OF 102': '🛴', 'OF 103': '🪑', 'OF 104': '⌚', 'OF 105': '🧸' }, c = { attente: Object.keys(P), cours: [], fini: [] };
    const info0 = 'Le Kanban vient de Toyota : on ne lance un nouveau travail que lorsqu\'une place se libère. C\'est le <b>flux tiré</b>.'; let msg = info0, stop = false;
    const dessine = () => {
      const col = (k, t, s) => `<section class="kb ${k} ${stop && k === 'cours' ? 'stop' : ''}"><h3>${t}<small>${s}</small></h3><div>${c[k].map((x) => k === 'fini' ? `<span class="of">${emo(P[x])}${x}</span>` : `<button class="of" data-x="${x}">${emo(P[x])}${x}<b>${k === 'attente' ? 'Lancer' : 'Terminer'}</b></button>`).join('')}${k === 'cours' ? '<span class="of libre">Place libre</span>'.repeat(2 - c.cours.length) : ''}</div></section>`;
      z.innerHTML = `<p>Lancez les 5 ordres de fabrication, puis terminez-les. Jamais plus de <b>2 en cours</b> à la fois.</p>${col('attente', 'À lancer', `${c.attente.length} en attente`)}${col('cours', 'En cours', `${c.cours.length} sur 2`)}${col('fini', 'Livré', `${c.fini.length} sur 5`)}<p class="exemple" aria-live="polite">${ic(stop ? 'hand' : 'info', 22)}<span>${msg}</span></p>`;
      $$('button.of', z).forEach((b) => b.onclick = () => { const x = b.dataset.x; stop = false; msg = info0;
        if (c.attente.includes(x)) { if (c.cours.length >= 2) { stop = true; msg = '<b>Stop : les 2 places sont prises.</b> Terminez d\'abord un ordre : on évite d\'accumuler du travail inachevé.'; Son.joue('ko'); return dessine(); } c.attente.splice(c.attente.indexOf(x), 1); c.cours.push(x); }
        else { c.cours.splice(c.cours.indexOf(x), 1); c.fini.push(x); }
        if (c.fini.length === 5) msg = '<b>Tous les ordres sont livrés !</b> Le Kanban est utilisé dans l\'industrie comme chez les développeurs de logiciels.';
        Son.joue(c.fini.length === 5 ? 'fin' : 'ok'); dessine(); });
    };
    dessine();
  },

  usine(z) {
    z.innerHTML = `<p>La halle technologique de l'IUT d'Évry. Glissez l'image et touchez un numéro pour découvrir la zone.</p><div class="plan large"><div class="pl-in"><img src="img/halle-3-4.jpg" alt="Vue en 3D de l'usine pédagogique" width="1300" height="845">${USINE_HOTSPOTS.map((h, i) => `<button data-i="${i}" style="left:${h.x}%;top:${h.y}%" aria-label="${h.t}"${h.neuf ? ' class="neuf"' : ''}><span>${i + 1}</span></button>`).join('')}</div></div><div class="det" aria-live="polite"></div>`;
    const N = USINE_HOTSPOTS.length, plan = $('.plan', z);
    const montre = (i, bruit = true) => { const h = USINE_HOTSPOTS[i]; plan.scrollTo({ left: plan.scrollWidth * h.x / 100 - plan.clientWidth / 2, behavior: bruit ? 'smooth' : 'instant' }); if (bruit) Son.joue('ok'); $$('.plan button', z).forEach((b) => b.classList.toggle('on', +b.dataset.i === i)); $('.det', z).innerHTML = `<div class="carte fiche-o" style="--c:#b93a72"><span class="num">${i + 1}</span><div><b>${h.t}</b><p>${h.d}</p></div></div><div class="duo-btn"><button class="btn b">${ic('arrow-left', 22)} Zone ${(i + N - 1) % N + 1}</button><button class="btn b">Zone ${(i + 1) % N + 1} ${ic('arrow-right', 22)}</button></div>`; const [a, b] = $$('.duo-btn button', z); a.onclick = () => montre((i + N - 1) % N); b.onclick = () => montre((i + 1) % N); };
    $$('.plan button', z).forEach((b) => b.onclick = () => montre(+b.dataset.i)); montre(0, false);
  },

  apps(z) {
    z.innerHTML = `<p>Au département QLIO, l'équipe <b>développe ses propres applications</b> pour piloter l'usine pédagogique. Vous les utiliserez dès la 1re année.</p><ul class="liste">${APPS_MAISON.map((a) => `<li style="--c:#2f6fed"><span class="pic">${ic(a.ic, 24)}</span><span class="tx"><b>${a.t}</b><small>${a.d}</small></span></li>`).join('')}</ul>`;
  },

  catalogue(z) {
    z.innerHTML = `<p>Touchez un outil pour lire sa définition.</p><div class="puces">${FAMILLES_OUTILS.map((f) => `<button data-f="${f.id}" style="--c:${f.c}">${ic(f.ic, 18)} ${f.t}</button>`).join('')}</div><div class="cat"></div>`;
    const montre = (id) => { const f = FAMILLES_OUTILS.find((x) => x.id === id); $$('.puces button', z).forEach((b) => b.setAttribute('aria-selected', b.dataset.f === id)); $('.cat', z).innerHTML = CATALOGUE.filter((o) => o[1] === id).map((o) => `<details style="--c:${f.c}"><summary>${o[0]}${ic('chevron-down', 22)}</summary><p>${o[2]}</p></details>`).join(''); };
    $$('.puces button', z).forEach((b) => b.onclick = () => { Son.joue('clic'); montre(b.dataset.f); }); montre('qualite');
  }
};
