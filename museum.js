/******************************************************************
 * Museum — il raccoglitore delle app pubblicate
 *
 * La sala mostra SOLO le icone: chi cerca un'app la riconosce, chi
 * non la riconosce ha la ricerca e i filtri. La scheda si apre sopra
 * la sala e si chiude col tasto indietro del telefono, perche' ogni
 * apertura lascia un segno nella cronologia (#app=<id>).
 ******************************************************************/
'use strict';

const el = {};
[
  'griglia', 'sala', 'vuoto', 'conta', 'cerca', 'pulisci', 'filtri', 'versione', 'ordina', 'nomi',
  'scheda', 'indietro', 's-icona', 's-nome', 's-sotto', 's-etichette', 's-testo',
  's-url', 's-apri', 's-copia', 's-tag', 's-repo', 'avviso'
].forEach(id => { el[id.replace(/-/g, '_')] = document.getElementById(id); });

const TIPI = [
  { id: 'tutte',     nome: 'Tutte' },
  { id: 'gioco',     nome: 'Giochi' },
  { id: 'strumento', nome: 'Strumenti' },
  { id: 'scuola',    nome: 'Scuola' },
  { id: 'svago',     nome: 'Svago' }
];

const ORDINI = ['az', 'recenti', 'vecchie', 'tipo'];
const CHIAVE_ORDINE = 'museum-ordine';

/* L'ordine e' una preferenza, non un filtro: si ricorda fra una visita e
   l'altra e il tasto indietro non lo azzera. */
function ordineSalvato() {
  try {
    const o = localStorage.getItem(CHIAVE_ORDINE);
    return ORDINI.includes(o) ? o : 'az';
  } catch (err) { return 'az'; }
}

const stato = { tipo: 'tutte', testo: '', tag: null, ordine: ordineSalvato() };

/* Anche i nomi sotto le icone sono una preferenza che si ricorda. */
const CHIAVE_NOMI = 'museum-nomi';
function mostraNomi(si) {
  document.body.classList.toggle('con-nomi', si);
  el.nomi.checked = si;
}

/******************************************************************
 * SEZIONE 1: FILTRI E RICERCA
 ******************************************************************/
/** Cerca in tutto quello che di un'app e' scritto: nome, riga di
 *  presentazione, descrizione e parole chiave. */
function combacia(app) {
  if (stato.tipo !== 'tutte' && app.tipo !== stato.tipo) return false;
  if (stato.tag && !app.tag.includes(stato.tag)) return false;
  if (!stato.testo) return true;
  const dentro = [app.nome, app.sotto, app.testo, app.tag.join(' ')]
    .join(' ')
    .toLowerCase();
  // tutte le parole scritte devono esserci, in qualunque ordine
  return stato.testo.split(/\s+/).every(p => dentro.includes(p));
}

function costruisciFiltri() {
  TIPI.forEach(t => {
    const b = document.createElement('button');
    b.className = 'filtro';
    b.type = 'button';
    b.textContent = t.nome;
    b.dataset.tipo = t.id;
    b.setAttribute('aria-pressed', String(t.id === stato.tipo));
    b.addEventListener('click', () => {
      stato.tipo = t.id;
      stato.tag = null;
      disegnaFiltri();
      disegnaSala();
    });
    el.filtri.appendChild(b);
  });
}

function disegnaFiltri() {
  el.filtri.querySelectorAll('.filtro').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.tipo === stato.tipo && !stato.tag));
  });
}

/******************************************************************
 * SEZIONE 2: L'ORDINE
 ******************************************************************/
const perNome = (a, b) => a.nome.localeCompare(b.nome, 'it', { sensitivity: 'base' });

/** Restituisce le app in gruppi: [{ titolo, app: [...] }]. Senza gruppi
 *  (tutti gli ordini tranne "per tipo") c'e' un gruppo solo, senza titolo. */
function ordina(viste) {
  const lista = viste.slice();
  switch (stato.ordine) {
    case 'recenti':
      lista.sort((a, b) => b.nato.localeCompare(a.nato) || perNome(a, b));
      return [{ titolo: '', app: lista }];
    case 'vecchie':
      lista.sort((a, b) => a.nato.localeCompare(b.nato) || perNome(a, b));
      return [{ titolo: '', app: lista }];
    case 'tipo': {
      lista.sort(perNome);
      const gruppi = TIPI.filter(t => t.id !== 'tutte')
        .map(t => ({ titolo: t.nome, tipo: t.id, app: lista.filter(a => a.tipo === t.id) }))
        .filter(g => g.app.length);
      // con un gruppo solo il titolo ripeterebbe il filtro appena scelto
      if (gruppi.length === 1) gruppi[0].titolo = '';
      return gruppi;
    }
    default:
      lista.sort(perNome);
      return [{ titolo: '', app: lista }];
  }
}

/******************************************************************
 * SEZIONE 3: LA SALA
 ******************************************************************/
/** Ogni tipo ha la sua parete: il colore sta nel CSS, qui si dice solo la sala.
 *  Va detto anche al browser, che ci tinge la barra dell'indirizzo. */
function tingi(sala) {
  document.body.dataset.sala = sala;
  document.getElementById('themeColor').content =
    getComputedStyle(document.body).getPropertyValue('--parete').trim();
}

function disegnaSala() {
  tingi(stato.tipo);
  const viste = APP.filter(combacia);
  el.griglia.innerHTML = '';

  ordina(viste).forEach(gruppo => {
    if (gruppo.titolo) {
      const h = document.createElement('h2');
      h.className = 'gruppo';
      h.dataset.sala = gruppo.tipo;
      h.textContent = gruppo.titolo;
      const n = document.createElement('span');
      n.textContent = gruppo.app.length;
      h.appendChild(n);
      el.griglia.appendChild(h);
    }
    gruppo.app.forEach(tessera);
  });

  el.vuoto.hidden = viste.length > 0;
  const parte = stato.tag ? ' · ' + stato.tag : '';
  el.conta.textContent = viste.length === APP.length
    ? APP.length + ' app'
    : viste.length + ' su ' + APP.length + parte;
}

function tessera(app) {
  const b = document.createElement('button');
  b.className = 'tessera';
  b.type = 'button';
  b.title = app.nome;
  b.setAttribute('aria-label', app.nome);
  const riquadro = document.createElement('span');
  riquadro.className = 'riquadro';
  const img = document.createElement('img');
  img.src = 'icone/' + app.id + '.png';
  img.alt = '';
  img.loading = 'lazy';
  riquadro.appendChild(img);
  const nome = document.createElement('span');
  nome.className = 'nome';
  nome.textContent = app.nome;
  nome.setAttribute('aria-hidden', 'true');
  b.append(riquadro, nome);
  b.addEventListener('click', () => apriScheda(app.id, true));
  el.griglia.appendChild(b);
}

/******************************************************************
 * SEZIONE 4: LA SCHEDA
 ******************************************************************/
function apriScheda(id, spingi) {
  const app = APP.find(a => a.id === id);
  if (!app) return;

  el.scheda.dataset.sala = app.tipo;
  el.s_icona.src = 'icone/' + app.id + '.png';
  el.s_icona.alt = app.nome;
  el.s_nome.textContent = app.nome;
  el.s_sotto.textContent = app.sotto;
  el.s_testo.textContent = app.testo;
  el.s_url.textContent = app.url;
  el.s_apri.href = app.url;
  el.s_repo.href = app.repo;

  el.s_etichette.innerHTML = '';
  const tipo = TIPI.find(t => t.id === app.tipo);
  el.s_etichette.appendChild(etichetta(tipo ? tipo.nome : app.tipo));
  el.s_etichette.appendChild(etichetta(meseAnno(app.nato), 'data'));

  el.s_tag.innerHTML = '';
  app.tag.forEach(t => {
    const b = document.createElement('button');
    b.className = 'tag';
    b.type = 'button';
    b.textContent = t;
    b.addEventListener('click', () => {
      stato.tag = t;
      stato.tipo = 'tutte';
      stato.testo = '';
      el.cerca.value = '';
      el.pulisci.hidden = true;
      disegnaFiltri();
      disegnaSala();
      chiudiScheda();
    });
    el.s_tag.appendChild(b);
  });

  el.scheda.hidden = false;
  el.scheda.scrollTop = 0;
  if (spingi) spingiStoria(id);
}

function etichetta(testo, tipo) {
  const s = document.createElement('span');
  s.className = 'etichetta' + (tipo ? ' ' + tipo : '');
  s.textContent = testo;
  return s;
}

const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio',
              'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
/** '2026-09-12' -> 'settembre 2026' */
function meseAnno(data) {
  const [anno, mese] = data.split('-');
  return MESI[Number(mese) - 1] + ' ' + anno;
}

function chiudiScheda() {
  el.scheda.hidden = true;
}

/* Ogni scheda aperta lascia un segno nella cronologia, cosi' il tasto indietro
   la chiude. Dove la cronologia non si puo' toccare (la pagina dentro una
   cornice chiusa, come nell'app desktop di Claude) la scheda si chiude da se'. */
let inCronologia = false;
function spingiStoria(id) {
  try {
    history.pushState({ app: id }, '', '#app=' + id);
    inCronologia = true;
  } catch (err) { inCronologia = false; }
}
function indietroScheda() {
  if (inCronologia) history.back();
  else chiudiScheda();
}

/******************************************************************
 * SEZIONE 5: COPIARE IL LINK
 ******************************************************************/
let timerAvviso = null;
function avvisa(messaggio) {
  el.avviso.textContent = messaggio;
  el.avviso.hidden = false;
  clearTimeout(timerAvviso);
  timerAvviso = setTimeout(() => { el.avviso.hidden = true; }, 1800);
}

/** Negli APK e sulle pagine aperte da file:// la scrivania degli
 *  appunti moderna non c'e': si ricade sul vecchio execCommand, che
 *  ha bisogno di un campo vero da cui copiare. */
async function copia(testo) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(testo);
      return true;
    }
  } catch (err) { /* si prova l'altra strada */ }
  const campo = document.createElement('textarea');
  campo.value = testo;
  campo.setAttribute('readonly', '');
  campo.style.position = 'fixed';
  campo.style.opacity = '0';
  document.body.appendChild(campo);
  campo.select();
  let fatto = false;
  try { fatto = document.execCommand('copy'); } catch (err) { fatto = false; }
  campo.remove();
  return fatto;
}

/******************************************************************
 * SEZIONE 6: EVENTI
 ******************************************************************/
el.cerca.addEventListener('input', () => {
  stato.testo = el.cerca.value.trim().toLowerCase();
  el.pulisci.hidden = !el.cerca.value;
  if (stato.testo) stato.tag = null;
  disegnaFiltri();
  disegnaSala();
});

el.pulisci.addEventListener('click', () => {
  el.cerca.value = '';
  stato.testo = '';
  el.pulisci.hidden = true;
  disegnaSala();
  el.cerca.focus();
});

el.ordina.addEventListener('change', () => {
  stato.ordine = el.ordina.value;
  try { localStorage.setItem(CHIAVE_ORDINE, stato.ordine); } catch (err) { /* niente memoria: pazienza */ }
  disegnaSala();
  el.sala.scrollTop = 0;
});

el.nomi.addEventListener('change', () => {
  mostraNomi(el.nomi.checked);
  try { localStorage.setItem(CHIAVE_NOMI, el.nomi.checked ? '1' : '0'); } catch (err) { /* niente memoria: pazienza */ }
});

el.indietro.addEventListener('click', indietroScheda);

el.s_copia.addEventListener('click', async () => {
  const fatto = await copia(el.s_url.textContent);
  if (fatto) { avvisa('Link copiato'); return; }
  // se proprio non si puo' copiare, almeno si lascia l'indirizzo gia' selezionato
  const scelta = window.getSelection();
  const tratto = document.createRange();
  tratto.selectNodeContents(el.s_url);
  scelta.removeAllRanges();
  scelta.addRange(tratto);
  avvisa('Selezionato: copialo tenendo premuto');
});

// il tasto indietro del telefono (e quello del browser) chiude la scheda
window.addEventListener('popstate', event => {
  const id = event.state && event.state.app;
  inCronologia = !!id;
  if (id) apriScheda(id, false);
  else chiudiScheda();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !el.scheda.hidden) indietroScheda();
});

/******************************************************************
 * SEZIONE 7: AVVIO
 ******************************************************************/
function dentroApp() {
  return !!(window.Capacitor && window.Capacitor.isNativePlatform &&
            window.Capacitor.isNativePlatform());
}

if (dentroApp()) {
  document.body.classList.add('capacitor');
  /* Dentro l'APK il tasto indietro di Android NON segue la cronologia della
     pagina: se non lo si prende in mano chiude l'app anche con la scheda
     aperta. Qui torna indietro un passo alla volta — prima la scheda, poi i
     filtri — e solo dall'elenco intero esce davvero. */
  const nativa = window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (nativa && nativa.addListener) {
    nativa.addListener('backButton', () => {
      if (!el.scheda.hidden) { indietroScheda(); return; }
      if (stato.testo || stato.tag || stato.tipo !== 'tutte') {
        stato.testo = ''; stato.tag = null; stato.tipo = 'tutte';
        el.cerca.value = '';
        el.pulisci.hidden = true;
        disegnaFiltri();
        disegnaSala();
        return;
      }
      nativa.exitApp();
    });
  }
}

/* La versione e' quella scritta accanto al file: cosi' la pagina dice
   sempre quale build sta girando, senza doverla ricordare a mano. */
(function mostraVersione() {
  const src = document.currentScript ? document.currentScript.src
                                     : (document.scripts[document.scripts.length - 1] || {}).src;
  const m = /[?&]v=([^&]+)/.exec(src || '');
  el.versione.textContent = 'museum v' + (m ? m[1] : '?');
})();

costruisciFiltri();
el.ordina.value = stato.ordine;
try { mostraNomi(localStorage.getItem(CHIAVE_NOMI) === '1'); } catch (err) { mostraNomi(false); }
disegnaSala();

/* Aperti con un link diretto a una scheda (#app=<id>): sotto ci si mette
   comunque la sala, se no il tasto indietro porterebbe fuori dal museo. */
(function daIndirizzo() {
  const m = /#app=(.+)$/.exec(location.hash);
  if (!m) return;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (err) { /* cornice chiusa */ }
  apriScheda(decodeURIComponent(m[1]), true);
})();

// gancio per le prove
window.__museum = { APP, stato, disegnaSala, apriScheda, chiudiScheda, avvisa };
