// Bearbeiten von Ereignissen: Formular zum Hinzufügen, Ändern und Löschen, für Person und Familie.
// Die Seite ruft f4wBearbeiten() nur auf, wenn webtrees dem Benutzer das Bearbeiten erlaubt (canEdit); sie setzt
// die Stifte (button.stift[data-id]), den Knopf #neuknopf und die Meldungszeile #b-meldung selbst.
// Geschrieben wird über api4webtrees (Fact, DeleteFact, Citation, Source); Rechte, Prüfung und Änderungsprotokoll bleiben bei webtrees.
(() => {
const STIL = `.stift{font:inherit;font-size:.95rem;line-height:1;background:none;border:1px solid transparent;border-radius:6px;padding:.15rem .35rem;margin-left:.4rem;color:var(--text2);cursor:pointer}
.stift:hover,.stift:focus-visible{border-color:var(--akzent);color:var(--akzent)}
.wartet{display:inline-block;margin-left:.5rem;font-size:.8rem;font-weight:500;color:#8A5A00;background:#FFF3D6;border-radius:999px;padding:.05rem .6rem}
.neuknopf{font:inherit;font-size:.9rem;background:none;border:1px solid var(--linie);border-radius:999px;padding:.15rem .8rem;color:var(--text2);cursor:pointer;margin:1rem 0 0}
.neuknopf:hover{border-color:var(--akzent);color:var(--akzent)}
.ereig+p{margin:-1.4rem 0 2.2rem}
.angzeile{margin:1rem 0 0;display:flex;flex-wrap:wrap;gap:.5rem}
.loesen{list-style:none;margin:0 0 2.2rem;padding:0}
.loesen li{display:flex;flex-wrap:wrap;gap:.3rem 1rem;justify-content:space-between;align-items:baseline;padding:.45rem 0;border-bottom:1px solid var(--linie)}
.loesen small{color:var(--text2);margin-left:.4rem}
.loesen button{font:inherit;font-size:.9rem;background:none;border:none;color:#A32020;cursor:pointer;padding:0;text-decoration:underline}
.zur .stift,.abschn+p .stift{font-size:.9rem}
.b-meldung{margin:0 0 1rem;padding:.5rem .8rem;border-radius:8px;background:#E8F3EA;color:#1E5631}
.bearb{border:none;border-radius:14px;padding:1.5rem;width:min(34rem,calc(100vw - 2rem));box-shadow:0 20px 60px rgba(0,0,0,.3);color:var(--text);background:var(--karte);font:inherit}
.bearb::backdrop{background:rgba(20,20,20,.45)}
.bearb h2{margin:0 0 1rem;font-family:var(--serif);font-size:1.4rem}
.bearb label{display:block;margin:0 0 .85rem;font-size:.9rem;color:var(--text2)}
dialog.bearb{max-height:calc(100vh - 2rem);overflow:auto}
.bearb input,.bearb select,.bearb textarea{display:block;width:100%;box-sizing:border-box;margin-top:.2rem;font:inherit;font-size:1rem;color:var(--text);background:#fff;border:1px solid var(--linie);border-radius:8px;padding:.45rem .6rem}
.bearb textarea{min-height:5rem;resize:vertical}
.bearb small{display:block;margin-top:.2rem;font-size:.82rem}
.bearb [hidden]{display:none}
.held .stift{color:inherit;opacity:.7;font-size:1.3rem;vertical-align:middle}
.held .stift:hover,.held .stift:focus-visible{opacity:1;color:inherit;border-color:currentColor}
.bearb .b-fehler{color:#A32020;margin:0 0 .8rem}
.bearb .b-fehler:empty{display:none}
.bearb .b-knoepfe{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:flex-end}
.bearb .b-knoepfe button{font:inherit;border:1px solid var(--linie);border-radius:999px;padding:.4rem 1.1rem;background:none;color:var(--text);cursor:pointer}
.bearb .b-knoepfe button[type=submit]{background:var(--akzent);border-color:var(--akzent);color:#fff}
.bearb .b-knoepfe #b-weg{margin-right:auto;color:#A32020}
.bearb .b-knoepfe button:disabled{opacity:.5;cursor:default}
.ereig .stift{font-family:var(--sans,inherit)}
.loesen .bk{display:flex;flex-wrap:wrap;gap:.3rem 1rem}
.loesen button.ruhig{color:var(--akzent)}
.bildverw{margin:1.2rem 0 0}
.bearb input[type=file]{padding:.35rem;background:none}
.b-qu{margin:0 0 1rem;padding:.7rem 0 0;border-top:1px solid var(--linie)}
.b-qu>p{margin:0 0 .3rem;font-size:.9rem;color:var(--text2)}
.b-qu ul{list-style:none;margin:0;padding:0}
.b-qu li{display:flex;gap:.3rem 1rem;justify-content:space-between;align-items:baseline;padding:.3rem 0;border-bottom:1px solid var(--linie)}
.b-qu li span{overflow-wrap:anywhere}
.b-qu li small{display:inline;margin-left:.5rem;color:var(--text2)}
.b-qu li button{font:inherit;font-size:.9rem;background:none;border:none;color:var(--akzent);cursor:pointer;padding:0;text-decoration:underline;white-space:nowrap}
.b-qu .neuknopf{margin:.6rem 0 0}`;
// Datum, wie man es schreibt („12.3.1865“, „um 1865“, „zwischen 1860 und 1865“), in die GEDCOM-Schreibweise;
// was schon so geschrieben ist, bleibt. Geprüft wird das Ergebnis vom Server (Fehler invalid-date).
const MONATE = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const MONATSNAMEN = {januar: 1, jan: 1, februar: 2, feb: 2, märz: 3, maerz: 3, mär: 3, mrz: 3, april: 4, apr: 4, mai: 5, juni: 6, jun: 6, juli: 7, jul: 7, august: 8, aug: 8, september: 9, sep: 9, sept: 9, oktober: 10, okt: 10, november: 11, nov: 11, dezember: 12, dez: 12};
function datumGed(eingabe) {
  const tag = x => {
    x = x.trim();
    let m = /^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{3,4})$/.exec(x); if (m && MONATE[m[2] - 1]) return `${+m[1]} ${MONATE[m[2] - 1]} ${m[3]}`;
    m = /^(\d{1,2})\.\s*(\d{3,4})$/.exec(x); if (m && MONATE[m[1] - 1]) return `${MONATE[m[1] - 1]} ${m[2]}`;
    m = /^(?:(\d{1,2})\.?\s+)?([A-Za-zäÄ]+)\.?\s+(\d{3,4})$/.exec(x); if (m && MONATSNAMEN[m[2].toLowerCase()]) return `${m[1] ? +m[1] + ' ' : ''}${MONATE[MONATSNAMEN[m[2].toLowerCase()] - 1]} ${m[3]}`;
    return x;
  };
  const s = eingabe.trim().replace(/\s+/g, ' ');
  let m = /^zwischen (.+) und (.+)$/i.exec(s); if (m) return `BET ${tag(m[1])} AND ${tag(m[2])}`;
  m = /^von (.+) bis (.+)$/i.exec(s); if (m) return `FROM ${tag(m[1])} TO ${tag(m[2])}`;
  m = /^(um|ca\.?|circa|etwa|vor|nach|von|seit|ab|bis)\s+(.+)$/i.exec(s);
  if (m) return ({um: 'ABT', ca: 'ABT', circa: 'ABT', etwa: 'ABT', vor: 'BEF', nach: 'AFT', von: 'FROM', seit: 'FROM', ab: 'FROM', bis: 'TO'})[m[1].toLowerCase().replace('.', '')] + ' ' + tag(m[2]);
  return tag(s);
}
const FEHLERTEXT = {'not-editable': 'Sie dürfen diesen Datensatz nicht bearbeiten.', 'invalid-date': 'Dieses Datum versteht webtrees nicht.', 'invalid-value': 'Diese Angabe ist nicht zulässig.', 'last-name': 'Der letzte Name kann nicht gelöscht werden.', 'invalid-name': 'Dieser Name ist so nicht zulässig.', 'link-exists': 'Diese Verknüpfung gibt es schon.', 'parent-exists': 'Diese Person hat schon einen solchen Elternteil.', 'family-locked': 'Diese Familie ist gesperrt.', 'fact-locked': 'Dieses Ereignis ist gesperrt.', 'not-editor': 'Sie dürfen diesen Datensatz nicht bearbeiten.', 'name-required': 'Bitte einen Namen eintragen.', 'not-found': 'Das Ereignis gibt es nicht mehr. Bitte die Seite neu laden.', 'source-missing': 'Bitte eine Quelle angeben.', 'source-not-found': 'Diese Quelle gibt es nicht.', 'citation-not-found': 'Diese Quellenangabe gibt es nicht mehr. Bitte die Seite neu laden.', 'title-missing': 'Bitte eine Quelle angeben.', 'upload-not-allowed': 'Sie dürfen keine Dateien hochladen.', 'upload-failed': 'Die Datei konnte nicht hochgeladen werden.', 'media-not-found': 'Diese Datei gibt es nicht.', 'link-not-found': 'Diese Verknüpfung gibt es nicht mehr. Bitte die Seite neu laden.'};
window.f4wBearbeiten = ({api, h, t, baum, xref, typ, fakten, csrf, apiOhne, weitere = [], nachname = '', sexSelbst = '', maxUpload = 0}) => {
  const F4W = window.F4W || null, BAUM = baum, XREF = xref, API = apiOhne; let CSRF = csrf;
  if (!document.getElementById('b-stil')) document.head.insertAdjacentHTML('beforeend', `<style id="b-stil">${STIL}</style>`);
  // Schreiben geht als POST mit dem Token aus Info. Lehnt webtrees das Token ab, wird es einmal neu geholt.
  const sende = async (aktion, p, rumpf) => {
    const adresse = F4W ? F4W.api(aktion, p) : API + aktion + '&' + new URLSearchParams(p);
    for (let versuch = 0; ; versuch++) {
      const r = await fetch(adresse, {method: 'POST', headers: {Accept: 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': CSRF}, body: JSON.stringify(rumpf)});
      const a = (r.headers.get('Content-Type') || '').includes('application/json') ? await f4wJson(r) : null;
      if (a && !(a.ok === false && a.error === 'not-found') || versuch >= 1) return a || {ok: false, error: 'HTTP ' + r.status};
      CSRF = (await api('Info')).csrf;
    }
  };
  const mb = document.getElementById('b-meldung');
  try { const m = sessionStorage.getItem('f4w-meldung'); if (m && mb) { mb.textContent = m; mb.hidden = false; sessionStorage.removeItem('f4w-meldung'); } } catch (e) { /* ohne Speicher keine Meldung */ }
  let dlg = document.getElementById('bearb');
  if (!dlg) {
    document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="bearb" aria-labelledby="b-titel"><form method="dialog" id="b-form">
      <h2 id="b-titel"></h2>
      <label>${t('Art')}<select id="b-art"></select></label>
      <label id="b-wertz">${t('Angabe')}<input id="b-wert" autocomplete="off"></label>
      <label id="b-datumz">${t('Datum')}<input id="b-datum" autocomplete="off"><small class="leise">${t('z. B. 12.3.1865, um 1865, vor 1870, zwischen 1860 und 1865')}</small></label>
      <label id="b-ortz">${t('Ort')}<input id="b-ort" list="b-orte" autocomplete="off"><datalist id="b-orte"></datalist></label>
      <label id="b-notizz">${t('Notiz')}<textarea id="b-notiz"></textarea></label>
      <div class="b-qu" id="b-quz" hidden><p>${t('Quellen')}</p><ul id="b-qliste"></ul><button type="button" class="neuknopf" id="b-qneu">${t('+ Quelle angeben')}</button></div>
      <p class="b-fehler" id="b-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="b-weg">${t('Löschen')}</button><button type="button" id="b-ab">${t('Abbrechen')}</button><button type="submit" id="b-ok">${t('Speichern')}</button></div>
    </form></dialog>`);
    dlg = document.getElementById('bearb');
  }
  const el = id => document.getElementById(id);
  const art = el('b-art'), wert = el('b-wert'), datum = el('b-datum'), ort = el('b-ort'), notiz = el('b-notiz'), fehler = el('b-fehler'), weg = el('b-weg'), ok = el('b-ok');
  // Ziel des Formulars: der Datensatz der Seite oder einer der weiteren (auf der Personenseite die Familien der Ehen).
  const ziele = [{xref, typ, fakten}, ...weitere], artenJe = {};
  let arten = null, fakt = null, notizAlt = '', ziel = ziele[0], eineNotiz = true;
  // Arten, die webtrees für eine Person kennt: die üblichen zuerst (Tags, mit all=1 ab Stufe 48).
  const ladeArten = () => artenJe[ziel.typ] ? Promise.resolve(arten = artenJe[ziel.typ]) : api('Tags/' + encodeURIComponent(BAUM), {type: ziel.typ, all: 1}).then(a => (arten = artenJe[ziel.typ] = a.data || []));
  const istAngabe = tag => { const a = (arten || []).find(x => x.tag === tag); return a ? !a.isEvent : !!(fakt && fakt.value && !/^(Y|ja|yes)$/i.test(fakt.value)); };
  // Eine Notiz (NOTE) besteht nur aus ihrem Text: kein Datum, kein Ort, der Text im großen Feld.
  const felder = () => { const n = art.value === 'NOTE'; el('b-wertz').hidden = n || !istAngabe(art.value); el('b-datumz').hidden = el('b-ortz').hidden = n; el('b-notizz').hidden = n ? false : !eineNotiz; };
  const oeffne = async (f, z) => {
    fakt = f; ziel = z || ziele[0]; fehler.textContent = ''; ok.disabled = weg.disabled = false; weg.hidden = !f; weg.textContent = t('Löschen'); weg.dataset.sicher = '';
    try { await ladeArten(); } catch (e) { arten = []; }
    if (f) {
      art.innerHTML = `<option value="${h(f.tag)}">${h(f.typeLabel || f.label)}</option>`; art.disabled = true;
    } else {
      const zeile = a => `<option value="${h(a.tag)}">${h(a.label)}</option>`, ueblich = arten.filter(a => a.common !== false), rest = arten.filter(a => a.common === false);
      art.innerHTML = ueblich.map(zeile).join('') + (rest.length ? `<optgroup label="${t('Weitere')}">${rest.map(zeile).join('')}</optgroup>` : ''); art.disabled = false;
    }
    el('b-titel').textContent = f ? t('{0} bearbeiten', f.typeLabel || f.label) : t('Ereignis hinzufügen');
    wert.value = f && !/^(Y|ja|yes)$/i.test(f.value || '') ? f.value || '' : '';
    datum.value = f && f.date ? f.date.gedcom || '' : ''; ort.value = f && f.place ? f.place.name || '' : '';
    // Die Notiz ist nur zu ändern, wenn das Ereignis höchstens eine eigene hat; mehrere und gemeinsame Notizen bleiben unberührt.
    const notizen = f ? f.notes || [] : [], eine = notizen.length <= 1 && !(f && (f.noteXrefs || []).some(Boolean));
    eineNotiz = eine; notizAlt = eine && notizen.length ? (typeof notizen[0] === 'string' ? notizen[0] : notizen[0].text || '') : ''; if (f && f.tag === 'NOTE') notizAlt = f.value || ''; notiz.value = notizAlt;
    // Quellenangaben gibt es an einem vorhandenen Ereignis (nicht an Notizen und nicht am allgemeinen Verweis).
    el('b-quz').hidden = !f || f.tag === 'NOTE' || f.tag === 'SOUR';
    el('b-qliste').innerHTML = (f && f.sources || []).map((q, i) => `<li><span>${h(q.title || q.xref || '')}${q.page ? `<small>${h(q.page)}</small>` : ''}</span><button type="button" data-qi="${q.index ?? i}" data-qn="${i}">${t('ändern')}</button></li>`).join('');
    felder(); dlg.showModal(); (f ? (f.tag === 'NOTE' ? notiz : el('b-wertz').hidden ? datum : wert) : art).focus();
  };
  const fertig = (a, text) => {
    if (!a || a.ok === false) { fehler.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); ok.disabled = weg.disabled = false; return; }
    try { sessionStorage.setItem('f4w-meldung', a.pending ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', text) : text); } catch (e) { /* dann ohne Meldung */ }
    location.reload();
  };
  if (!dlg.dataset.bereit) {
    dlg.dataset.bereit = '1';
    art.addEventListener('change', felder);
    el('b-ab').addEventListener('click', () => dlg.close());
    el('b-form').addEventListener('submit', e => {
      e.preventDefault(); fehler.textContent = '';
      const istNotiz = art.value === 'NOTE', rumpf = istNotiz ? {tag: 'NOTE', value: notiz.value.trim()} : {tag: art.value, date: datumGed(datum.value), place: ort.value.trim()};
      if (dlg.fakt) rumpf.factId = dlg.fakt.id;
      if (istNotiz && !rumpf.value) { fehler.textContent = t('Bitte etwas eintragen.'); return; }
      if (!istNotiz && !el('b-wertz').hidden) rumpf.value = wert.value.trim();
      if (!istNotiz && !el('b-notizz').hidden && notiz.value.trim() !== dlg.notizAlt.trim()) rumpf.note = notiz.value.trim();
      if (!dlg.fakt && !rumpf.date && !rumpf.place && !rumpf.value && !rumpf.note && !el('b-wertz').hidden) { fehler.textContent = t('Bitte etwas eintragen.'); return; }
      ok.disabled = weg.disabled = true;
      sende('Fact/' + encodeURIComponent(BAUM), {xref: dlg.ziel.xref}, rumpf).then(a => fertig(a, t('Gespeichert.')), err => fertig({ok: false, error: err.message}));
    });
    weg.addEventListener('click', () => {
      if (!weg.dataset.sicher) { weg.dataset.sicher = '1'; weg.textContent = t('Wirklich löschen?'); return; }
      ok.disabled = weg.disabled = true;
      sende('DeleteFact/' + encodeURIComponent(BAUM), {xref: dlg.ziel.xref}, {factId: dlg.fakt.id}).then(a => fertig(a, t('Gelöscht.')), err => fertig({ok: false, error: err.message}));
    });
    // Ortsvorschläge wie in webtrees, während des Tippens.
    let warten = 0;
    ort.addEventListener('input', () => {
      clearTimeout(warten); const q = ort.value.trim(); if (q.length < 2) return;
      warten = setTimeout(() => api('Places/' + encodeURIComponent(BAUM), {q}).then(a => { el('b-orte').innerHTML = (a.data || a.places || []).slice(0, 20).map(o => `<option value="${h(typeof o === 'string' ? o : o.name || '')}">`).join(''); }, () => {}), 250);
    });
  }
  // Quellenangabe an einem Ereignis (Citation): Quelle aus der Liste des Baums, Fundstelle, Qualität, Text. Ein Titel,
  // den es noch nicht gibt, legt die Quelle an (Source). Nur geänderte Teile werden geschickt, alles andere bleibt.
  if (!el('qbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="qbearb" aria-labelledby="q-titel"><form method="dialog" id="q-form">
    <h2 id="q-titel">${t('Quellenangabe')}</h2>
    <label>${t('Quelle')}<input id="q-quelle" list="q-liste" autocomplete="off"><datalist id="q-liste"></datalist><small class="leise" id="q-neuh" hidden>${t('Diese Quelle gibt es noch nicht; sie wird mit diesem Titel angelegt.')}</small></label>
    <label>${t('Fundstelle')}<input id="q-seite" autocomplete="off"><small class="leise">${t('z. B. Seite, Nummer des Eintrags')}</small></label>
    <label>${t('Qualität')}<select id="q-qual"><option value="">${t('keine Angabe')}</option><option value="3">${t('Primärquelle')}</option><option value="2">${t('Sekundärquelle')}</option><option value="1">${t('fragwürdig')}</option><option value="0">${t('unzuverlässig')}</option></select></label>
    <label>${t('Wortlaut')}<textarea id="q-text"></textarea></label>
    <p class="b-fehler" id="q-fehler" role="alert"></p>
    <div class="b-knoepfe"><button type="button" id="q-weg">${t('Entfernen')}</button><button type="button" id="q-ab">${t('Abbrechen')}</button><button type="submit" id="q-ok">${t('Speichern')}</button></div>
  </form></dialog>`);
  const qd = el('qbearb'), qq = el('q-quelle'), qs = el('q-seite'), qu = el('q-qual'), qt = el('q-text'), qf = el('q-fehler'), qok = el('q-ok'), qweg = el('q-weg');
  let qListe = null, qAlt = null, qIndex = null, qFakt = null, qZiel = null;
  const schlicht = x => x.trim().replace(/\s+/g, ' ').toLowerCase();
  const qFinde = () => (qListe || []).find(x => schlicht(x.title || '') === schlicht(qq.value));
  const qHinweis = () => { el('q-neuh').hidden = !qq.value.trim() || !qListe || !!qFinde() || !!(qAlt && schlicht(qAlt.title || '') === schlicht(qq.value)); };
  const qAuf = async n => {
    qFakt = dlg.fakt; qZiel = dlg.ziel; qAlt = n === null ? null : qFakt.sources[n]; qIndex = n === null ? null : (qAlt.index ?? n);
    qq.value = qAlt ? qAlt.title || '' : ''; qs.value = qAlt ? qAlt.page || '' : ''; qu.value = qAlt && qAlt.quality !== null && qAlt.quality !== undefined ? String(qAlt.quality) : ''; qt.value = qAlt ? qAlt.text || '' : '';
    qf.textContent = ''; qok.disabled = qweg.disabled = false; qweg.hidden = !qAlt; qweg.textContent = t('Entfernen'); qweg.dataset.sicher = '';
    el('q-titel').textContent = t('Quellenangabe: {0}', qFakt.typeLabel || qFakt.label);
    dlg.close(); qd.showModal(); qq.focus();
    if (!qListe) { try { qListe = ((await api('Sources/' + encodeURIComponent(BAUM))).sources || []).filter(x => x.title); } catch (e) { qListe = []; }
      el('q-liste').innerHTML = qListe.map(x => `<option value="${h(x.title)}">`).join(''); }
    qHinweis();
  };
  const qFertig = (a, text) => {
    if (!a || a.ok === false) { qf.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); qok.disabled = qweg.disabled = false; return; }
    try { sessionStorage.setItem('f4w-meldung', a.pending ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', text) : text); } catch (e) { /* dann ohne Meldung */ }
    location.reload();
  };
  if (!qd.dataset.bereit) {
    qd.dataset.bereit = '1';
    el('b-qneu').addEventListener('click', () => qAuf(null));
    el('b-qliste').addEventListener('click', e => { const k = e.target.closest('button[data-qn]'); if (k) qAuf(+k.dataset.qn); });
    el('q-ab').addEventListener('click', () => qd.close());
    qq.addEventListener('input', qHinweis);
    el('q-form').addEventListener('submit', async e => {
      e.preventDefault(); qf.textContent = '';
      const titel = qq.value.trim().replace(/\s+/g, ' '), rumpf = {factId: qFakt.id};
      if (!titel) { qf.textContent = t(FEHLERTEXT['source-missing']); return; }
      qok.disabled = qweg.disabled = true;
      try {
        if (qIndex !== null) rumpf.index = qIndex;
        if (!qAlt || schlicht(qAlt.title || '') !== schlicht(titel)) {
          const da = qFinde();
          if (da) rumpf.source = da.xref;
          else { const n = await sende('Source/' + encodeURIComponent(BAUM), {}, {title: titel}); if (!n || n.ok === false || !n.xref) return qFertig(n || {ok: false}); rumpf.source = n.xref; }
        }
        if (!qAlt || qs.value.trim() !== (qAlt.page || '')) rumpf.page = qs.value.trim();
        if (!qAlt ? qu.value !== '' : qu.value !== (qAlt.quality !== null && qAlt.quality !== undefined ? String(qAlt.quality) : '')) rumpf.quality = qu.value;
        if (!qAlt ? qt.value.trim() !== '' : qt.value.trim() !== (qAlt.text || '').trim()) rumpf.text = qt.value.trim();
        qFertig(await sende('Citation/' + encodeURIComponent(BAUM), {xref: qZiel.xref}, rumpf), t('Gespeichert.'));
      } catch (err) { qFertig({ok: false, error: err.message}); }
    });
    qweg.addEventListener('click', () => {
      if (!qweg.dataset.sicher) { qweg.dataset.sicher = '1'; qweg.textContent = t('Wirklich entfernen?'); return; }
      qok.disabled = qweg.disabled = true;
      sende('Citation/' + encodeURIComponent(BAUM), {xref: qZiel.xref}, {factId: qFakt.id, index: qIndex, delete: true}).then(a => qFertig(a, t('Entfernt.')), err => qFertig({ok: false, error: err.message}));
    });
  }
  const auf = (f, z) => oeffne(f, z).then(() => { dlg.fakt = fakt; dlg.notizAlt = notizAlt; dlg.ziel = ziel; });
  document.querySelectorAll('.stift[data-id]').forEach(k => k.addEventListener('click', () => { for (const z of ziele) { const f = (z.fakten || []).find(f => f.id === k.dataset.id); if (f) return auf(f, z); } }));
  const neu = document.getElementById('neuknopf'); if (neu) neu.addEventListener('click', () => auf(null));

  // Angehörige: Knöpfe [data-ang] (child|spouse|father|mother oder leer = wählbar) mit data-zu (Bezugsperson) und
  // data-familie. Neue Person (AddIndividual) oder vorhandene Person (Link); die Person wird Kind/Partner/Vater/Mutter
  // der Bezugsperson. Knöpfe [data-loesen] lösen eine Person aus einer Familie (Unlink); die Person bleibt.
  const angKn = [...document.querySelectorAll('[data-ang]')];
  if (angKn.length) {
    if (!el('abearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="abearb" aria-labelledby="a-titel"><form method="dialog" id="a-form">
      <h2 id="a-titel">${t('Angehörigen hinzufügen')}</h2>
      <label>${t('Beziehung')}<select id="a-rel"><option value="child">${t('Kind')}</option><option value="spouse">${t('Ehepartner')}</option><option value="father">${t('Vater')}</option><option value="mother">${t('Mutter')}</option></select></label>
      <label id="a-famz">${t('Familie')}<select id="a-fam"></select></label>
      <label>${t('Person')}<select id="a-wie"><option value="neu">${t('neue Person anlegen')}</option><option value="da">${t('vorhandene Person verknüpfen')}</option></select></label>
      <div id="a-neu">
        <label>${t('Vornamen')}<input id="a-vor" autocomplete="off"></label>
        <label>${t('Nachname')}<input id="a-nach" autocomplete="off"></label>
        <label>${t('Geschlecht')}<select id="a-sex"><option value="M">${t('männlich')}</option><option value="F">${t('weiblich')}</option><option value="X">${t('anderes')}</option><option value="U">${t('unbekannt')}</option></select></label>
        <label>${t('Geburtsdatum')}<input id="a-geb" autocomplete="off"><small class="leise">${t('z. B. 12.3.1865, um 1865, vor 1870, zwischen 1860 und 1865')}</small></label>
        <label>${t('Geburtsort')}<input id="a-gebort" list="b-orte" autocomplete="off"></label>
        <label>${t('Sterbedatum')}<input id="a-tod" autocomplete="off"></label>
        <label>${t('Sterbeort')}<input id="a-todort" list="b-orte" autocomplete="off"></label>
      </div>
      <div id="a-da" hidden>
        <label>${t('Person suchen')}<input id="a-such" autocomplete="off"></label>
        <label>${t('Treffer')}<select id="a-treffer" size="5"></select></label>
      </div>
      <p class="b-fehler" id="a-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="a-ab">${t('Abbrechen')}</button><button type="submit" id="a-ok">${t('Speichern')}</button></div>
    </form></dialog>`);
    const ad = el('abearb'), rel = el('a-rel'), fam = el('a-fam'), wie = el('a-wie'), asex = el('a-sex'), afehler = el('a-fehler'), aok = el('a-ok'), treffer = el('a-treffer');
    let kn = null;
    const stelle = () => {
      const r = rel.value, fams = kn.familien || [];
      // Kind: in welche Ehe (ohne Ehe legt die Schnittstelle eine Familie an, bei genau einer nimmt sie diese);
      // Ehepartner: immer eine neue Ehe; Eltern: die eigene Elternfamilie.
      const wahl = r === 'child' ? fams : [];
      fam.innerHTML = wahl.map(f => `<option value="${h(f.xref)}">${h(f.label)}</option>`).join('');
      el('a-famz').hidden = r !== 'child' || !!kn.dataset.familie || wahl.length < 2;
      el('a-neu').hidden = wie.value !== 'neu'; el('a-da').hidden = wie.value !== 'da';
      if (!ad.dataset.sexGewaehlt) asex.value = r === 'father' ? 'M' : r === 'mother' ? 'F' : r === 'spouse' ? (kn.sexZu === 'M' ? 'F' : kn.sexZu === 'F' ? 'M' : 'U') : 'U';
      if (!ad.dataset.nachGewaehlt) el('a-nach').value = r === 'child' || r === 'father' ? kn.nachname || '' : '';
    };
    angKn.forEach(k => k.addEventListener('click', () => {
      kn = k; kn.familien = JSON.parse(k.dataset.familien || '[]'); kn.sexZu = k.dataset.sex || sexSelbst; kn.nachname = k.dataset.nachname || nachname;
      el('a-form').reset(); ad.dataset.sexGewaehlt = ad.dataset.nachGewaehlt = ''; treffer.innerHTML = ''; afehler.textContent = ''; aok.disabled = false;
      if (k.dataset.ang) { rel.value = k.dataset.ang; rel.disabled = true; } else rel.disabled = false;
      el('a-titel').textContent = k.dataset.titel || t('Angehörigen hinzufügen');
      stelle(); ad.showModal(); (rel.disabled ? el('a-vor') : rel).focus();
    }));
    if (!ad.dataset.bereit) {
      ad.dataset.bereit = '1';
      rel.addEventListener('change', stelle); wie.addEventListener('change', stelle);
      asex.addEventListener('change', () => { ad.dataset.sexGewaehlt = '1'; }); el('a-nach').addEventListener('input', () => { ad.dataset.nachGewaehlt = '1'; });
      el('a-ab').addEventListener('click', () => ad.close());
      let warte2 = 0, nr = 0;
      el('a-such').addEventListener('input', () => {
        clearTimeout(warte2); const q = el('a-such').value.trim(), meine = ++nr; if (q.length < 2) { treffer.innerHTML = ''; return; }
        warte2 = setTimeout(() => api('Individuals/' + encodeURIComponent(BAUM), {q}).then(a => { if (meine !== nr) return;
          treffer.innerHTML = (a.data || []).filter(x => !x.private && x.xref !== kn.dataset.zu).slice(0, 30).map(x => `<option value="${h(x.xref)}">${h(x.name)}${x.lifespan ? ' (' + h(x.lifespan) + ')' : ''}</option>`).join(''); }, () => {}), 250);
      });
      el('a-form').addEventListener('submit', e => {
        e.preventDefault(); afehler.textContent = '';
        const r = rel.value, rumpf = {relation: r, relativeTo: kn.dataset.zu}, familie = kn.dataset.familie || (r === 'child' ? fam.value : '');
        if (familie) rumpf.family = familie;
        let aktion = 'AddIndividual/';
        if (wie.value === 'da') {
          if (!treffer.value) { afehler.textContent = t('Bitte eine Person auswählen.'); return; }
          aktion = 'Link/'; rumpf.individual = treffer.value;
        } else {
          const g = el('a-vor').value.trim().replace(/\s+/g, ' '), n = el('a-nach').value.trim().replace(/\s+/g, ' ');
          if (!g && !n) { afehler.textContent = t('Bitte einen Namen eintragen.'); return; }
          if (/[\/@]/.test(g + n)) { afehler.textContent = t(FEHLERTEXT['invalid-name']); return; }
          const tod = datumGed(el('a-tod').value), todort = el('a-todort').value.trim();
          Object.assign(rumpf, {given: g, surname: n, sex: asex.value, birthDate: datumGed(el('a-geb').value), birthPlace: el('a-gebort').value.trim(), deathDate: tod, deathPlace: todort, dead: !!(tod || todort)});
        }
        aok.disabled = true;
        sende(aktion + encodeURIComponent(BAUM), {}, rumpf).then(a => {
          if (!a || a.ok === false) { afehler.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); aok.disabled = false; return; }
          try { sessionStorage.setItem('f4w-meldung', a.pending ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', t('Gespeichert.')) : t('Gespeichert.')); } catch (err) { /* dann ohne Meldung */ }
          location.reload();
        }, err => { afehler.textContent = t('Das hat nicht geklappt ({0}).', err.message); aok.disabled = false; });
      });
      [el('a-gebort'), el('a-todort')].forEach(feld => { let w = 0; feld.addEventListener('input', () => { clearTimeout(w); const q = feld.value.trim(); if (q.length < 2) return;
        w = setTimeout(() => api('Places/' + encodeURIComponent(BAUM), {q}).then(a => { el('b-orte').innerHTML = (a.data || a.places || []).slice(0, 20).map(o => `<option value="${h(typeof o === 'string' ? o : o.name || '')}">`).join(''); }, () => {}), 250); }); });
    }
  }
  document.querySelectorAll('[data-loesen]').forEach(k => k.addEventListener('click', () => {
    if (!k.dataset.sicher) { k.dataset.sicher = '1'; k.textContent = t('Wirklich aus der Familie lösen?'); return; }
    k.disabled = true;
    sende('Unlink/' + encodeURIComponent(BAUM), {}, {family: k.dataset.familie, individual: k.dataset.loesen}).then(a => {
      if (!a || a.ok === false) { k.disabled = false; k.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); return; }
      try { sessionStorage.setItem('f4w-meldung', a.pending ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', t('Gespeichert.')) : t('Gespeichert.')); } catch (err) { /* dann ohne Meldung */ }
      location.reload();
    }, () => { k.disabled = false; });
  }));

  // Bilder und Dateien des Datensatzes: hochladen und verknüpfen (Media, als Formulardaten), lösen (UnlinkMedia – Objekt
  // und Datei bleiben), bei Personen ein Bild zum Hauptbild machen (PrimaryMedia). Hochladen nur mit dem Recht dazu.
  const gemeldet = (a, text) => { try { sessionStorage.setItem('f4w-meldung', a.pending ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', text) : text); } catch (err) { /* dann ohne Meldung */ } location.reload(); };
  document.querySelectorAll('[data-bildlos],[data-bildhaupt]').forEach(k => k.addEventListener('click', () => {
    const los = k.dataset.bildlos;
    if (los && !k.dataset.sicher) { k.dataset.sicher = '1'; k.textContent = t('Wirklich lösen?'); return; }
    k.disabled = true;
    sende((los ? 'UnlinkMedia/' : 'PrimaryMedia/') + encodeURIComponent(BAUM), {xref: XREF}, {media: los || k.dataset.bildhaupt}).then(a => {
      if (!a || a.ok === false) { k.disabled = false; k.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); return; }
      gemeldet(a, t(los ? 'Gelöst.' : 'Gespeichert.'));
    }, () => { k.disabled = false; });
  }));
  const bn = document.querySelector('[data-bildneu]');
  if (bn) {
    if (!el('mbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="mbearb" aria-labelledby="m-titel"><form method="dialog" id="m-form">
      <h2 id="m-titel">${t('Bild hinzufügen')}</h2>
      <label>${t('Datei')}<input type="file" id="m-datei"><small class="leise" id="m-max"></small></label>
      <label>${t('Titel')}<input id="m-name" autocomplete="off"></label>
      <label>${t('Art')}<select id="m-art"><option value="photo">${t('Foto')}</option><option value="document">${t('Dokument')}</option><option value="certificate">${t('Urkunde')}</option><option value="tombstone">${t('Grabstein')}</option><option value="other">${t('Sonstiges')}</option></select></label>
      <p class="b-fehler" id="m-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="m-ab">${t('Abbrechen')}</button><button type="submit" id="m-ok">${t('Hochladen')}</button></div>
    </form></dialog>`);
    const md = el('mbearb'), mdatei = el('m-datei'), mf = el('m-fehler'), mok = el('m-ok'), mb2 = n => Math.floor(n / 1048576);
    bn.addEventListener('click', () => { el('m-form').reset(); mf.textContent = ''; mok.disabled = false; el('m-max').textContent = maxUpload ? t('höchstens {0} MB', mb2(maxUpload)) : ''; md.showModal(); mdatei.focus(); });
    if (!md.dataset.bereit) {
      md.dataset.bereit = '1';
      el('m-ab').addEventListener('click', () => md.close());
      el('m-form').addEventListener('submit', async e => {
        e.preventDefault(); mf.textContent = '';
        const datei = mdatei.files && mdatei.files[0];
        if (!datei) { mf.textContent = t('Bitte eine Datei auswählen.'); return; }
        if (maxUpload && datei.size > maxUpload) { mf.textContent = t('Die Datei ist zu groß (höchstens {0} MB).', mb2(maxUpload)); return; }
        mok.disabled = true;
        const adresse = F4W ? F4W.api('Media/' + encodeURIComponent(BAUM), {xref: XREF}) : API + 'Media/' + encodeURIComponent(BAUM) + '&' + new URLSearchParams({xref: XREF});
        let a = null;
        try {
          for (let versuch = 0; ; versuch++) {
            const daten = new FormData(); daten.append('file', datei); daten.append('title', el('m-name').value.trim()); daten.append('type', el('m-art').value);
            const r = await fetch(adresse, {method: 'POST', headers: {Accept: 'application/json', 'X-CSRF-TOKEN': CSRF}, body: daten});
            a = (r.headers.get('Content-Type') || '').includes('application/json') ? await f4wJson(r) : {ok: false, error: 'HTTP ' + r.status};
            if (!(a.ok === false && a.error === 'not-found') || versuch >= 1) break;
            CSRF = (await api('Info')).csrf;
          }
        } catch (err) { a = {ok: false, error: err.message}; }
        if (!a || a.ok === false) { mf.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); mok.disabled = false; return; }
        gemeldet(a, t('Hochgeladen.'));
      });
    }
  }

  // Name und Geschlecht (nur Person): Stift an der Überschrift. Geändert wird der erste Name; hat er Zusätze
  // (Titel, Namenszusatz, Spitzname …), bleibt er hier unberührt – dafür ist das Formular von webtrees da.
  const ns = document.getElementById('namestift');
  if (ns && typ === 'INDI') {
    const nf = fakten.find(f => f.tag === 'NAME'), sf = fakten.find(f => f.tag === 'SEX'), teile = nf && nf.nameParts || {};
    const zusatz = ['prefix', 'nickname', 'surnamePrefix', 'suffix', 'callName'].some(k => teile[k]);
    if (!document.getElementById('nbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="nbearb" aria-labelledby="n-titel"><form method="dialog" id="n-form">
      <h2 id="n-titel">${t('Name und Geschlecht')}</h2>
      <label>${t('Vornamen')}<input id="n-vor" autocomplete="off"></label>
      <label>${t('Nachname')}<input id="n-nach" autocomplete="off"></label>
      <p class="leise" id="n-hinweis" hidden>${t('Dieser Name hat Zusätze (Titel, Namenszusatz oder Spitzname) und wird in webtrees geändert.')}</p>
      <label>${t('Geschlecht')}<select id="n-sex"><option value="M">${t('männlich')}</option><option value="F">${t('weiblich')}</option><option value="X">${t('anderes')}</option><option value="U">${t('unbekannt')}</option></select></label>
      <p class="b-fehler" id="n-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="n-ab">${t('Abbrechen')}</button><button type="submit" id="n-ok">${t('Speichern')}</button></div>
    </form></dialog>`);
    const nd = el('nbearb'), vor = el('n-vor'), nach = el('n-nach'), sex = el('n-sex'), nfehler = el('n-fehler'), nok = el('n-ok');
    const sexAlt = sf && sf.gedcomValue || 'U';
    ns.addEventListener('click', () => {
      vor.value = teile.given || ''; nach.value = teile.surname || ''; vor.disabled = nach.disabled = zusatz || !nf; el('n-hinweis').hidden = !zusatz;
      sex.value = sexAlt; nfehler.textContent = ''; nok.disabled = false; nd.showModal(); (zusatz ? sex : vor).focus();
    });
    el('n-ab').addEventListener('click', () => nd.close());
    el('n-form').addEventListener('submit', async e => {
      e.preventDefault(); nfehler.textContent = ''; nok.disabled = true;
      const g = vor.value.trim().replace(/\s+/g, ' '), n = nach.value.trim().replace(/\s+/g, ' '), ziel = 'Fact/' + encodeURIComponent(BAUM);
      let a = {ok: true}, wartet = false;
      try {
        if (nf && !zusatz && (g !== (teile.given || '') || n !== (teile.surname || ''))) {
          if (/[\/@]/.test(g + n)) a = {ok: false, error: 'invalid-name'};
          else { a = await sende(ziel, {xref: XREF}, {factId: nf.id, tag: 'NAME', value: (g + ' /' + n + '/').trim(), nameParts: {given: g, surname: n}}); wartet = wartet || !!(a && a.pending); }
        }
        if (a && a.ok !== false && sex.value !== sexAlt) {
          a = await sende(ziel, {xref: XREF}, sf ? {factId: sf.id, tag: 'SEX', value: sex.value} : {tag: 'SEX', value: sex.value}); wartet = wartet || !!(a && a.pending);
        }
      } catch (err) { a = {ok: false, error: err.message}; }
      if (!a || a.ok === false) { nfehler.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); nok.disabled = false; return; }
      try { sessionStorage.setItem('f4w-meldung', wartet ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', t('Gespeichert.')) : t('Gespeichert.')); } catch (err) { /* dann ohne Meldung */ }
      location.reload();
    });
  }
};
})();
