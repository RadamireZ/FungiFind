{
const $ = id => document.getElementById(id), svg = $('italia'), NS = 'http://www.w3.org/2000/svg';
const crea = (n, a, t) => {const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t) e.textContent = t; return e;};
const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Italia ----------
ANELLI.forEach((d, i) => $('anelli').append(crea('path', {d, 'stroke-opacity': (.62 * .72 ** i).toFixed(2)})));
const LUOGHI = [['Cosenza', 39.3, 16.25], ['Catanzaro', 38.905, 16.59], ['Crotone', 39.08, 17.1], ['Reggio Calabria', 38.11, 15.67], ['Vibo Valentia', 38.676, 16.1], ['Pollino', 39.82, 16.12, 1], ['Sila', 39.43, 16.52, 1], ['Serre', 38.5, 16.27, 1], ['Aspromonte', 38.23, 15.93, 1]];   // 1 = montagne
for (const [n, la, lo, monte] of LUOGHI) {
  const x = (lo - 6.4) * 74.31, y = (47.25 - la) * 100, sx = n === 'Crotone';
  if (!monte) $('luoghi').append(crea('circle', {cx: x, cy: y, r: 1.5}));
  $('luoghi').append(crea('text', {x: x + (monte ? 0 : sx ? -3.5 : 3.5), y: y + 2.6, 'text-anchor': sx ? 'end' : 'start', class: monte ? 'monte' : ''}, n));
}
const TUTTA = [-70, 0, 1120, 1190]; let vista = TUTTA.slice(), giro = 0;
function vola(b) {                               // sposta il riquadro della mappa, con calma
  const da = vista.slice(), t0 = performance.now(); cancelAnimationFrame(giro);
  const passo = t => {
    const k = fermo ? 1 : Math.min(1, Math.max(0, (t - t0) / 750)), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
    vista = da.map((v, i) => v + (b[i] - v) * e); svg.setAttribute('viewBox', vista.map(v => v.toFixed(2)).join(' ')); if (k < 1) giro = requestAnimationFrame(passo);
  };
  giro = requestAnimationFrame(passo);
}
const nome = $('nome'), scrivi = r => {nome.textContent = r && !r.file ? r.n : ''; if (r) {nome.setAttribute('x', Math.min(860, Math.max(130, r.x))); nome.setAttribute('y', r.y + 10);}};
const forme = {}; let scelta = null;
for (const r of REGIONI) {
  const p = forme[r.n] = crea('path', {d: r.d, class: 'reg' + (r.file ? ' pronta' : ''), tabindex: 0, role: 'button', 'aria-label': r.n + (r.file ? ', pronta da scaricare' : ', non ancora disponibile')});
  p.addEventListener('click', () => scegli(r, true)); p.addEventListener('keydown', e => {if (e.key === 'Enter' || e.key === ' ') {e.preventDefault(); scegli(r);}});
  p.addEventListener('pointerenter', () => scrivi(r)); p.addEventListener('pointerleave', () => scrivi(scelta)); p.addEventListener('focus', () => scrivi(r)); p.addEventListener('blur', () => scrivi(scelta));
  $('regioni').append(p);
}
$('regioni').append(forme.Calabria);             // sopra le altre, così il bordo si vede intero
for (const r of [...REGIONI].sort((a, b) => a.n.localeCompare(b.n, 'it'))) $('r-lista').append(new Option(r.n + (r.file ? ' (pronta)' : ''), r.n));
const tasti = html => {$('r-tasti').innerHTML = html; for (const b of $('r-tasti').querySelectorAll('[data-vai]')) b.onclick = () => scegli(REGIONI.find(r => r.n === b.dataset.vai) || null);};
function scegli(r, tocco) {
  if (scelta) forme[scelta.n].classList.remove('scelta');
  scelta = r; $('r-lista').value = r ? r.n : ''; scrivi(r); svg.classList.toggle('dentro', !!(r && r.file));
  if (!r) {$('r-nome').textContent = 'Scegli la tua regione'; $('r-testo').textContent = 'Tocca una regione sulla mappa. Per ora è pronta la Calabria.'; tasti('<a class="tasto" href="#scarica">Scarica la Calabria</a>'); return vola(TUTTA);}
  $('r-nome').textContent = r.n;
  if (r.file) {
    $('r-testo').textContent = `Pronta. Un file da ${DATI.mb.toFixed(0)} MB con mappe, sentieri, satellite e 21 funghi, da usare senza rete.`;
    tasti(`<a class="tasto" href="${r.file}index.html" download="FungiFind-${r.n}.html">Scarica il file</a><a class="tasto vuoto" href="${r.file}">Apri nel browser</a><button type="button" class="tasto vuoto" data-vai="">Torna all'Italia</button>`);
    vola([628, 690, 232, 266]);
  } else {
    forme[r.n].classList.add('scelta'); $('r-testo').textContent = 'Non è ancora disponibile. Per ogni regione servono i dati di boschi, suolo e quote: per ora ci sono quelli della Calabria.';
    tasti('<button type="button" class="tasto" data-vai="Calabria">Guarda la Calabria</button>'); vola(TUTTA);
  }
  if (tocco && innerWidth <= 860) $('regione').scrollIntoView({block: 'nearest', behavior: fermo ? 'auto' : 'smooth'});
}
$('r-lista').onchange = e => scegli(REGIONI.find(r => r.n === e.target.value) || null);

// ---------- prova della formula ----------
const RAMPA = [[0, 172, 178, 166], [5, 222, 112, 92], [12, 246, 176, 110], [20, 251, 224, 132], [30, 156, 208, 110], [40, 52, 158, 92]];
const colore = v => {for (let i = 1; i < RAMPA.length; i++) if (v <= RAMPA[i][0]) {const a = RAMPA[i - 1], b = RAMPA[i], t = (v - a[0]) / (b[0] - a[0]); return `rgb(${[1, 2, 3].map(k => Math.round(a[k] + (b[k] - a[k]) * t))})`;} return `rgb(${RAMPA[5].slice(1)})`;};
// posti attorno a quello scelto: differenze di idoneità, come in una valle vera
const VICINI = [-70, -55, -40, -25, -15, -30, -45, -60, -75, -50, -30, -12, 0, 0, 0, -22, -40, -62, -38, -16, 2, 0, 0, 0, -8, -26, -48, -30, -10, 6, 0, 0, 0, 0, -18, -36, -44, -24, -6, 4, 8, -4, -14, -34, -56, -66, -48, -28, -12, -2, -20, -38, -58, -78];
$('p-mappa').innerHTML = VICINI.map((_, i) => `<i style="grid-area:${Math.floor(i / 9) + 1}/${i % 9 + 1}"></i>`).join('') + '<b></b>';
const quadri = [...$('p-mappa').querySelectorAll('i')], centro = $('p-mappa').querySelector('b');
$('p-sp').innerHTML = DATI.funghi.map((f, i) => `<option value="${i}">${f.nome}</option>`).join('');
const LIMITI = {pioggia: 'è caduta poca pioggia', aria: 'l\'aria non ha la temperatura giusta', stagione: 'non è la sua stagione', gelo: 'fa troppo freddo'};
function prova() {
  const f = DATI.funghi[+$('p-sp').value], g = new Date(Date.UTC(2026, 0, +$('p-g').value)), mm = +$('p-mm').value, ta = +$('p-ts').value, t = +$('p-t').value, s = $('p-foto').checked ? .12 : 0;
  // acqua nel suolo ed evaporazione seguono la pioggia; calo di temperatura e umidità restano su valori normali
  const m = Modello.meteo(f, {mm, riserva: Math.min(1, mm / 75), sm: NaN, bil: mm - 45, ta, ts: ta + .7, tn: ta - 5, sn: 0, calo: 3, caldo: 0, rh: 80, st: Modello.stagione(f, g.toISOString().slice(0, 10))});
  const p = Modello.perc(t / 100, m.v, s) * 100, giorno = g.toLocaleDateString('it-IT', {day: 'numeric', month: 'long', timeZone: 'UTC'});
  $('o-g').value = giorno; $('o-mm').value = mm + ' mm'; $('o-ts').value = ta + ' °C'; $('o-t').value = t + ' su 100';
  centro.textContent = Math.round(p) + '%'; centro.style.background = colore(p);
  quadri.forEach((q, i) => q.style.background = colore(Modello.perc(Math.min(100, Math.max(0, t + VICINI[i])) / 100, m.v, 0) * 100));
  for (const [k, v] of [['t', t], ['m', m.v * 100], ['s', s * 100]]) {$('b-' + k).textContent = Math.round(v); $('i-' + k).style.setProperty('--v', v + '%');}
  const [k, v] = Object.entries(m.f).filter(x => LIMITI[x[0]]).sort((a, b) => a[1] - b[1])[0];
  $('p-frase').textContent = `${f.nome}, ${giorno}: ` + (v < .6 ? `il freno principale è che ${LIMITI[k]}.` : t < 50 ? 'il tempo è buono, ma il posto è poco adatto.' : 'tempo e posto sono favorevoli.');
}
$('p-form').addEventListener('input', prova); prova();

// ---------- calendario: ordinato per periodo ----------
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'], ora = new Date().getMonth();
const picco = f => {let x = 0, y = 0; for (const m in f.season) {const a = (m - 1.5) / 12 * 2 * Math.PI, w = f.season[m] ** 2; x += w * Math.cos(a); y += w * Math.sin(a);} return (Math.atan2(y, x) / (2 * Math.PI) * 12 + 12 - 1.5) % 12;};
$('calendario').innerHTML = '<div role="row"><span role="columnheader"></span>' + MESI.map((m, i) => `<i role="columnheader" class="${i === ora ? 'ora' : ''}" title="${m}">${m[0].toUpperCase()}</i>`).join('') + '</div>' +
  [...DATI.funghi].sort((a, b) => picco(a) - picco(b)).map(f => `<div role="row"><span role="rowheader"><button type="button" aria-expanded="false">${f.nome.split(' / ')[0].replace(' (colombina)', '')}</button></span>` + MESI.map((m, i) => {const v = f.season[i + 1] || 0; return `<i role="cell" class="${i === ora ? 'qui' : ''}" style="background:rgba(24,112,66,${(.05 + .95 * v).toFixed(2)})" title="${f.nome}, ${m}: ${Math.round(v * 100)} su 100" aria-label="${m} ${Math.round(v * 100)} su 100"></i>`;}).join('') +
    `</div><div role="row" hidden><div role="cell" aria-colspan="13" class="nota"><p><em>${f.latino}</em>${f.testo}</p><p><b>Attenzione</b>${f.attenzione}</p></div></div>`).join('');
for (const b of $('calendario').querySelectorAll('button')) {
  const riga = b.closest('[role=row]'), nota = riga.nextElementSibling;
  riga.onclick = () => {nota.hidden = !nota.hidden; b.setAttribute('aria-expanded', !nota.hidden);};      // vale anche toccando i mesi
}

// ---------- su cosa si basa: voci del modello e studi ----------
const PESO = {forte: 'prove forti', media: 'prove medie', nessuna: 'solo da vedere, non contano'}, note = {}; let conta = 0;
const rimandi = l => l.map(k => `<a href="#s-${k}">${note[k] = note[k] || ++conta}</a>`).join(', ');
$('voci-modello').innerHTML = [...Object.values(Modello.FATTORI), ['Bosco né fitto né rado', 'media', ['densita', 'abeti']], ['Incendi', 'media', ['fuoco']], ['Tagli del bosco', 'media', ['ceppaie']], ['Acqua che il suolo trattiene', 'media', ['tessitura']], ['Vento e nebbia', 'nessuna', ['nebbia']]]
  .map(([nome, prova, studi]) => `<li class="${prova}"><b>${nome}</b><span>${PESO[prova]}${studi.length ? ' ' + rimandi(studi) : ''}</span></li>`).join('');
$('studi').innerHTML = Object.keys(note).map(k => {const [a, b, u] = DATI.studi[k]; return `<li id="s-${k}"><a href="${u}" rel="noopener noreferrer" target="_blank">${a}</a>. ${b}</li>`;}).join('');

$('voci-modello').onclick = e => {if (e.target.closest('a')) document.querySelector('#basi details').open = true;};

// ---------- legenda: i colori dei quadrati ----------
$('l-colori').innerHTML = [0, 5, 10, 15, 20, 25, 30, 35, 40].map(v => `<i style="background:${colore(v)}">${v}%${v === 40 ? '+' : ''}</i>`).join('');

// ---------- schermate ----------
const ALT = {curve: 'le curve di livello: quadrati colorati, sentieri e cime attorno a Monte Cocuzzo', strade: 'le strade: quadrati colorati, paesi e sigle delle strade nella stessa zona', satellite: 'il satellite: boschi scuri e campi chiari nella stessa zona'};
for (const b of document.querySelectorAll('[data-foto]')) b.onclick = () => {
  document.querySelectorAll('[data-foto]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('s-foto').src = `img/${b.dataset.foto}.webp`; $('s-tel').srcset = `img/${b.dataset.foto}-t.webp`; $('s-foto').alt = 'FungiFind con ' + ALT[b.dataset.foto];
};

// ---------- peso del file, date, condivisione ----------
const PARTI = [['Satellite', 6.2, '#2f6f4a'], ['Boschi, suolo, incendi e quote', 7.2, '#8a5a2b'], ['Strade, sentieri e curve', 4, '#3f7fae'], ['Rilievo', .6, '#b7a27a'], ['Meteo di tre mesi, funghi e programma', .9, '#f7b718']], tot = PARTI.reduce((a, p) => a + p[1], 0);
$('peso').innerHTML = `<div class="barra" aria-hidden="true">${PARTI.map(p => `<i style="width:${p[1] / tot * 100}%;background:${p[2]}"></i>`).join('')}</div><ul>${PARTI.map(p => `<li><i style="background:${p[2]}"></i>${p[0]}, ${p[1].toLocaleString('it-IT')} MB</li>`).join('')}</ul>`;
document.querySelectorAll('.mb').forEach(e => e.textContent = DATI.mb.toFixed(0));
if (DATI.meteo) $('d-meteo').textContent = new Date(DATI.meteo + 'T12:00:00').toLocaleDateString('it-IT', {day: 'numeric', month: 'long', year: 'numeric'});
$('condividi').onclick = () => {$('c-esito').textContent = 'La condivisione non è ancora attiva: non è stato inviato nulla.';};
}
