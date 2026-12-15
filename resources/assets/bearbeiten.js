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
.neuknopf.weg{color:#A32020}
.neuknopf.weg:hover{border-color:#A32020;color:#A32020}
.datensatzknoepfe{display:flex;flex-wrap:wrap;gap:.6rem;margin:0 0 1.4rem}
.datensatzknoepfe .neuknopf{margin:0}
.datensatzknoepfe.satzende{margin:2.2rem 0 0}
.stil-b .auftakt .neuknopf{color:#D5DCE1;border-color:#5A6772}
.stil-b .auftakt .neuknopf:hover{color:#fff;border-color:#fff}
.auftakt .b-meldung{max-width:32rem}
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
.bearb.roh{width:min(46rem,calc(100vw - 2rem))}
.bearb.roh textarea{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.9rem;line-height:1.45;white-space:pre;overflow:auto}
.v-liste{max-height:22rem;overflow:auto;border:1px solid var(--linie);border-radius:8px;margin:.2rem 0 .6rem}
.v-liste:empty{display:none}
.bearb .v-liste label{display:flex;gap:.7rem;align-items:center;margin:0;padding:.45rem .6rem;border-bottom:1px solid var(--linie);cursor:pointer;color:var(--text)}
.bearb .v-liste label:last-child{border-bottom:0}
.bearb .v-liste input{display:inline-block;width:auto;margin:0;flex:none}
.v-liste img,.v-liste .v-ohne{width:48px;height:48px;object-fit:cover;border-radius:6px;flex:none;background:var(--akzent-hell,#eee)}
.v-liste span{min-width:0;overflow-wrap:anywhere}.v-liste b{display:block;font-weight:600}.v-liste small{display:block;color:var(--text2)}
.b-rohz{margin:.9rem 0 0}
.b-rohz .neuknopf{margin:0}
.bearb small{display:block;margin-top:.2rem;font-size:.82rem}
.bearb [hidden]{display:none}
.held .stift{color:inherit;opacity:.7;font-size:1.3rem;vertical-align:middle}
.held .stift:hover,.held .stift:focus-visible{opacity:1;color:inherit;border-color:currentColor}
.bearb .b-fehler{color:#A32020;margin:0 0 .8rem}
.bearb .b-fehler:empty{display:none}
.bearb .b-knoepfe{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:flex-end}
.bearb .b-knoepfe button{font:inherit;border:1px solid var(--linie);border-radius:999px;padding:.4rem 1.1rem;background:none;color:var(--text);cursor:pointer}
.bearb .b-knoepfe button[type=submit]{background:var(--akzent);border-color:var(--akzent);color:#fff}
.bearb .b-knoepfe #b-weg,.bearb .b-knoepfe #t-weg{margin-right:auto;color:#A32020}
.bearb .b-knoepfe button:disabled{opacity:.5;cursor:default}
.ereig .stift{font-family:var(--sans,inherit)}
.loesen .bk{display:flex;flex-wrap:wrap;gap:.3rem 1rem}
.loesen button.ruhig{color:var(--akzent)}
.bildverw{margin:1.2rem 0 0}
.bildverw:empty{display:none}
.angzeile:has(+.abschn){margin-bottom:2.2rem}
.bearb input[type=file]{padding:.35rem;background:none}
.b-qu{margin:0 0 1rem;padding:.7rem 0 0;border-top:1px solid var(--linie)}
.b-qu>p{margin:0 0 .3rem;font-size:.9rem;color:var(--text2)}
.b-qu ul{list-style:none;margin:0;padding:0}
.b-qu li{display:flex;gap:.3rem 1rem;justify-content:space-between;align-items:baseline;padding:.3rem 0;border-bottom:1px solid var(--linie)}
.b-qu li span{overflow-wrap:anywhere}
.b-qu li small{display:inline;margin-left:.5rem;color:var(--text2)}
.b-qu li button{font:inherit;font-size:.9rem;background:none;border:none;color:var(--akzent);cursor:pointer;padding:0;text-decoration:underline;white-space:nowrap}
.b-qu .neuknopf{margin:.6rem 0 0}
.b-ord{list-style:none;margin:0 0 1rem;padding:0}
.b-ord li{display:flex;gap:.3rem 1rem;justify-content:space-between;align-items:center;padding:.35rem 0;border-bottom:1px solid var(--linie)}
.b-ord li span:first-child{overflow-wrap:anywhere}
.b-pfeile{display:flex;gap:.3rem;flex-shrink:0}
.b-pfeile button{font:inherit;width:2.1rem;height:2.1rem;border:1px solid var(--linie);border-radius:8px;background:none;color:var(--text);cursor:pointer}
.b-pfeile button:hover:not(:disabled),.b-pfeile button:focus-visible{border-color:var(--akzent);color:var(--akzent)}
.b-pfeile button:disabled{opacity:.3;cursor:default}
.b-cropd{width:min(46rem,calc(100vw - 2rem))}
.b-crop{position:relative;display:block;width:fit-content;max-width:100%;margin:0 auto 1rem;line-height:0;user-select:none;touch-action:none}
.b-crop img{display:block;max-width:100%;max-height:60vh;width:auto;height:auto}
.b-rahmen{position:absolute;box-sizing:border-box;border:2px solid #fff;outline:1px solid rgba(0,0,0,.6);box-shadow:0 0 0 9999px rgba(0,0,0,.45);cursor:move}
.b-rahmen:focus-visible{border-color:var(--akzent)}
.b-crop{overflow:hidden}
.b-griff{position:absolute;right:-1px;bottom:-1px;width:14px;height:14px;background:#fff;border:1px solid rgba(0,0,0,.6);border-radius:3px;cursor:nwse-resize}
.bearb .b-knoepfe #c-weg{margin-right:auto;color:#A32020}
.b-zwei{display:grid;grid-template-columns:1fr 1fr;gap:0 .8rem}
.b-karte{height:220px;border:1px solid var(--linie);border-radius:8px;margin:0 0 .2rem;z-index:0;cursor:crosshair}
.b-kartenh{margin:0 0 .85rem}
.b-vorschau{margin:0 0 1rem;padding:.6rem .8rem;border-radius:8px;background:var(--akzent-hell,#F4E6DF)}
.b-vorschau p{margin:0 0 .3rem}.b-vorschau p:last-child{margin:0}`;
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
const FEHLERTEXT = {'invalid-gedcom': 'Das ist kein gültiger GEDCOM-Text für ein Ereignis: eine Zeile mit 1, darunter nur Zeilen mit 2 bis 9 und einem Kennwort.', 'link-tag-not-allowed': 'Verknüpfungen (Familie, Bild) lassen sich so nicht ändern.', 'gedcom-hidden': 'webtrees zeigt Ihnen den GEDCOM-Text in diesem Stammbaum nicht.', 'not-editable': 'Sie dürfen diesen Datensatz nicht bearbeiten.', 'invalid-date': 'Dieses Datum versteht webtrees nicht.', 'invalid-value': 'Diese Angabe ist nicht zulässig.', 'last-name': 'Der letzte Name kann nicht gelöscht werden.', 'invalid-name': 'Dieser Name ist so nicht zulässig.', 'link-exists': 'Diese Verknüpfung gibt es schon.', 'parent-exists': 'Diese Person hat schon einen solchen Elternteil.', 'family-locked': 'Diese Familie ist gesperrt.', 'fact-locked': 'Dieses Ereignis ist gesperrt.', 'not-editor': 'Sie dürfen diesen Datensatz nicht bearbeiten.', 'name-required': 'Bitte einen Namen eintragen.', 'not-found': 'Das Ereignis gibt es nicht mehr. Bitte die Seite neu laden.', 'source-missing': 'Bitte eine Quelle angeben.', 'source-not-found': 'Diese Quelle gibt es nicht.', 'citation-not-found': 'Diese Quellenangabe gibt es nicht mehr. Bitte die Seite neu laden.', 'title-missing': 'Bitte eine Quelle angeben.', 'upload-not-allowed': 'Sie dürfen keine Dateien hochladen.', 'upload-failed': 'Die Datei konnte nicht hochgeladen werden.', 'media-not-found': 'Diese Datei gibt es nicht.', 'link-not-found': 'Diese Verknüpfung gibt es nicht mehr. Bitte die Seite neu laden.', 'invalid-tag': 'In diese Art lässt sich das Ereignis nicht ändern.', 'text-missing': 'Bitte einen Text eintragen.', 'not-a-task': 'Das ist keine Forschungsaufgabe.'};
// MD5 eines Textes (UTF-8), als Hex: so bildet webtrees die Kennung eines Ereignisses aus dessen GEDCOM-Text.
const md5 = text => {
  const b = new TextEncoder().encode(text), n = b.length, w = new Uint32Array((((n + 8) >> 6) + 1) * 16);
  for (let i = 0; i < n; i++) w[i >> 2] |= b[i] << (i % 4 * 8);
  w[n >> 2] |= 0x80 << (n % 4 * 8); w[w.length - 2] = (n * 8) >>> 0; w[w.length - 1] = Math.floor(n / 536870912);
  const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  for (let o = 0; o < w.length; o += 16) {
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      const r = i >> 4; let F, g;
      if (r === 0) { F = (B & C) | (~B & D); g = i; } else if (r === 1) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (r === 2) { F = B ^ C ^ D; g = (3 * i + 5) % 16; } else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      F = (F + A + Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) + w[o + g]) >>> 0;
      const s = S[r * 4 + i % 4]; A = D; D = C; C = B; B = (B + ((F << s) | (F >>> (32 - s)))) >>> 0;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  return [a0, b0, c0, d0].map(x => [0, 8, 16, 24].map(v => ((x >>> v) & 255).toString(16).padStart(2, '0')).join('')).join('');
};
window.f4wMd5 = md5;
window.f4wBearbeiten = ({api, h, t, baum, xref, typ, fakten, csrf, apiOhne, weitere = [], nachname = '', sexSelbst = '', maxUpload = 0, stufe = 0, roh = false, ort: ortDaten = null, ortSeite = n => n}) => {
  const STUFE = stufe, ROH = roh;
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
      <div class="b-qu" id="b-asz" hidden><p>${t('Paten und Zeugen')}</p><ul id="b-asliste"></ul><p class="leise" id="b-ashin" hidden></p><button type="button" class="neuknopf" id="b-asneu">${t('+ Pate oder Zeuge')}</button></div>
      <p class="b-fehler" id="b-fehler" role="alert"></p>
      <p class="b-rohz" id="b-rohz" hidden><button type="button" class="neuknopf" id="b-roh">${t('GEDCOM-Rohdaten bearbeiten')}</button></p>
      <div class="b-knoepfe"><button type="button" id="b-weg">${t('Löschen')}</button><button type="button" id="b-ab">${t('Abbrechen')}</button><button type="submit" id="b-ok">${t('Speichern')}</button></div>
    </form></dialog>`);
    dlg = document.getElementById('bearb');
  }
  const el = id => document.getElementById(id);
  const art = el('b-art'), wert = el('b-wert'), datum = el('b-datum'), ort = el('b-ort'), notiz = el('b-notiz'), fehler = el('b-fehler'), weg = el('b-weg'), ok = el('b-ok');
  // Ziel des Formulars: der Datensatz der Seite oder einer der weiteren (auf der Personenseite die Familien der Ehen).
  const ziele = [{xref, typ, fakten}, ...weitere], artenJe = {};
  // Ereignisse, deren Art sich gegeneinander tauschen lässt (POST Fact mit tag, api4webtrees ab Stufe 65).
  const TAUSCH = [['BIRT', 'CHR', 'BAPM'], ['DEAT', 'BURI', 'CREM'], ['MARR', 'ENGA', 'MARB']];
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
      // Die Art lässt sich nur innerhalb verwandter Ereignisse ändern (api4webtrees ab Stufe 65): eine Taufe, die eigentlich
      // die Geburt ist, muss nicht neu eingegeben werden. Datum, Ort, Quellen und alles andere bleiben.
      const gruppe = TAUSCH.find(g => g.includes(f.tag) && !f.typeLabel);
      const name = tag => tag === f.tag ? f.label : ((arten || []).find(a => a.tag === tag) || {}).label;
      const wahl = gruppe && STUFE >= 65 ? gruppe.filter(tag => name(tag)) : [f.tag];
      art.innerHTML = wahl.map(tag => `<option value="${h(tag)}"${tag === f.tag ? ' selected' : ''}>${h(tag === f.tag ? f.typeLabel || f.label : name(tag))}</option>`).join(''); art.disabled = wahl.length < 2;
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
    zeugenListe(f);
    el('b-rohz').hidden = !(ROH && f);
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
  // GEDCOM roh bearbeiten, nur wenn die Seite es erlaubt (roh: Verwalter, und webtrees gibt ihm den GEDCOM-Text).
  // Der Text des Ereignisses kommt aus GET Gedcom: webtrees bildet die Kennung eines Ereignisses als MD5 seines Textes
  // (GedcomRecord::parseFacts), daran wird der Abschnitt wiedergefunden. Geschrieben wird mit POST Fact {factId, gedcom}.
  if (!el('rbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb roh" id="rbearb" aria-labelledby="r-titel"><form method="dialog" id="r-form">
    <h2 id="r-titel"></h2>
    <label>${t('GEDCOM-Text')}<textarea id="r-text" spellcheck="false" autocomplete="off" wrap="off"></textarea><small class="leise">${t('Die erste Zeile beginnt mit 1, Unterzeilen mit 2 bis 9. Verknüpfungen zu Familien und Bildern lassen sich hier nicht ändern.')}</small></label>
    <p class="b-fehler" id="r-fehler" role="alert"></p>
    <div class="b-knoepfe"><button type="button" id="r-ab">${t('Abbrechen')}</button><button type="submit" id="r-ok">${t('Speichern')}</button></div>
  </form></dialog>`);
  const rd = el('rbearb'), rt = el('r-text'), rf = el('r-fehler'), rok = el('r-ok');
  const rohAuf = async () => {
    const f = dlg.fakt, z = dlg.ziel; rd._fakt = f; rd._ziel = z; rd._alt = null;
    el('r-titel').textContent = t('{0}: GEDCOM-Rohdaten', f.typeLabel || f.label); rf.textContent = ''; rt.value = ''; rt.disabled = rok.disabled = true;
    dlg.close(); rd.showModal();
    try {
      const a = await api('Gedcom/' + encodeURIComponent(BAUM), {xref: z.xref});
      if (!a || a.ok === false) throw new Error(t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'));
      const block = String(a.gedcom || '').replace(/\r/g, '').split(/\n(?=1)/).slice(1).find(x => md5(x) === f.id);
      if (block === undefined) throw new Error(t('Der GEDCOM-Text dieses Ereignisses ließ sich nicht finden.'));
      rd._alt = block; rt.value = block; rt.rows = Math.min(18, Math.max(5, block.split('\n').length + 1)); rt.disabled = rok.disabled = false; rt.focus();
    } catch (e) { rf.textContent = e.message; }
  };
  if (!rd.dataset.bereit) {
    rd.dataset.bereit = '1';
    el('b-roh').addEventListener('click', rohAuf);
    el('r-ab').addEventListener('click', () => rd.close());
    el('r-form').addEventListener('submit', e => {
      e.preventDefault(); rf.textContent = '';
      const neu = rt.value.replace(/\r/g, '').replace(/\s+$/, '');
      if (rd._alt === null) return;
      if (neu === rd._alt) { rd.close(); return; }
      if (!neu.trim()) { rf.textContent = t('Bitte etwas eintragen.'); return; }
      rok.disabled = true;
      const ende = a => { if (!a || a.ok === false) { rf.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); rok.disabled = false; return; }
        try { sessionStorage.setItem('f4w-meldung', a.pending ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', t('Gespeichert.')) : t('Gespeichert.')); } catch (e2) { /* dann ohne Meldung */ }
        location.reload(); };
      sende('Fact/' + encodeURIComponent(BAUM), {xref: rd._ziel.xref}, {factId: rd._fakt.id, gedcom: neu}).then(ende, err => ende({ok: false, error: err.message}));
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
  // Paten, Zeugen und andere Beteiligte eines Ereignisses (Association): verknüpfte Personen (2 _ASSO mit 3 RELA) und
  // Personen ohne eigenen Datensatz (2 _GODP / 2 _WITN). Die Schnittstelle ersetzt die genannte Liste ganz; geschickt wird
  // nur die geänderte. Verknüpfungen am Datensatz der Person (1 ASSO) bleiben hier unberührt. Ist ein Beteiligter für den
  // Bearbeiter nicht vollständig sichtbar, bleibt der Abschnitt nur zum Lesen – sonst ginge er beim Ersetzen verloren.
  const ROLLE = {godparent: 'Pate', witness: 'Zeuge', other: 'andere Beziehung'};
  const OHNE = new Set(['NOTE', 'SOUR', 'NAME', 'SEX', '_TODO', 'OBJE', 'ASSO']);
  let asFakt = null, asZiel = null, asLinked = [], asFree = [], asFrei = true;
  function zeugenListe(f) {
    const zeigen = !!f && !OHNE.has(f.tag) && STUFE >= 20;
    el('b-asz').hidden = !zeigen; if (!zeigen) return;
    const verkn = (f.associates || []).filter(a => !a.level1), frei = f.freeAssociates || [];
    asLinked = verkn.map(a => ({xref: a.xref, role: a.role, ...(a.role === 'other' ? {rela: a.rela} : {}), _name: a.private ? t('verborgene Person') : a.name || a.xref, _label: a.label || ROLLE[a.role] || a.rela}));
    asFree = frei.map(x => ({text: x.text, role: x.role, _name: x.name || x.text}));
    asFrei = verkn.every(a => a.xref) && frei.every(x => x.role === 'godparent' || x.role === 'witness');
    const fest = (f.associates || []).filter(a => a.level1);
    el('b-asliste').innerHTML = [...asLinked.map((a, i) => `<li><span>${h(a._name)}<small>${h(a._label)}</small></span>${asFrei ? `<button type="button" data-asweg="l${i}">${t('entfernen')}</button>` : ''}</li>`),
      ...asFree.map((x, i) => `<li><span>${h(x._name)}<small>${h(t(ROLLE[x.role] || x.role))} · ${t('ohne Datensatz')}</small></span>${asFrei ? `<button type="button" data-asweg="f${i}">${t('entfernen')}</button>` : ''}</li>`),
      ...fest.map(a => `<li><span>${h(a.private ? t('verborgene Person') : a.name || '')}<small>${h(a.label || '')} · ${t('an der Person verknüpft')}</small></span></li>`)].join('');
    el('b-ashin').hidden = asFrei; el('b-ashin').textContent = asFrei ? '' : t('Diese Angaben werden in webtrees geändert.');
    el('b-asneu').hidden = !asFrei;
  }
  const ohneIntern = l => l.map(x => Object.fromEntries(Object.entries(x).filter(([k]) => !k.startsWith('_'))));
  const zeugenSende = (rumpf, k, fehlerEl) => sende('Association/' + encodeURIComponent(BAUM), {xref: asZiel.xref}, {factId: asFakt.id, ...rumpf}).then(a => {
    if (!a || a.ok === false) { fehlerEl.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); if (k) k.disabled = false; return; }
    gemeldet(a, t('Gespeichert.'));
  }, err => { fehlerEl.textContent = t('Das hat nicht geklappt ({0}).', err.message); if (k) k.disabled = false; });
  if (!el('zbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="zbearb" aria-labelledby="z-titel"><form method="dialog" id="z-form">
    <h2 id="z-titel">${t('Pate oder Zeuge')}</h2>
    <label>${t('Rolle')}<select id="z-rolle"><option value="godparent">${t('Pate')}</option><option value="witness">${t('Zeuge')}</option><option value="other">${t('andere Beziehung')}</option></select></label>
    <label id="z-relaz" hidden>${t('Beziehung')}<input id="z-rela" autocomplete="off"><small class="leise">${t('z. B. Hebamme, Pfarrer, Informant')}</small></label>
    <label>${t('Person')}<select id="z-wie"><option value="da">${t('vorhandene Person verknüpfen')}</option><option value="frei">${t('nur den Namen eintragen')}</option></select></label>
    <div id="z-da"><label>${t('Person suchen')}<input id="z-such" autocomplete="off"></label><label>${t('Treffer')}<select id="z-treffer" size="5"></select></label></div>
    <label id="z-freiz" hidden>${t('Name')}<input id="z-frei" autocomplete="off"><small class="leise">${t('z. B. Johann Meyer, Hofbesitzer in Ebstorf')}</small></label>
    <p class="b-fehler" id="z-fehler" role="alert"></p>
    <div class="b-knoepfe"><button type="button" id="z-ab">${t('Abbrechen')}</button><button type="submit" id="z-ok">${t('Speichern')}</button></div>
  </form></dialog>`);
  const zd = el('zbearb'), zr = el('z-rolle'), zw = el('z-wie'), zf = el('z-fehler'), zok = el('z-ok'), ztr = el('z-treffer');
  const zStelle = () => { el('z-relaz').hidden = zr.value !== 'other'; if (zr.value === 'other') zw.value = 'da';
    zw.querySelector('[value=frei]').disabled = zr.value === 'other'; el('z-da').hidden = zw.value !== 'da'; el('z-freiz').hidden = zw.value !== 'frei'; };
  if (!zd.dataset.bereit) {
    zd.dataset.bereit = '1';
    el('b-asneu').addEventListener('click', () => { asFakt = dlg.fakt; asZiel = dlg.ziel; el('z-form').reset(); ztr.innerHTML = ''; zf.textContent = ''; zok.disabled = false;
      el('z-titel').textContent = t('Pate oder Zeuge: {0}', asFakt.typeLabel || asFakt.label); zStelle(); dlg.close(); zd.showModal(); zr.focus(); });
    el('b-asliste').addEventListener('click', e => {
      const k = e.target.closest('button[data-asweg]'); if (!k) return;
      if (!k.dataset.sicher) { k.dataset.sicher = '1'; k.textContent = t('Wirklich entfernen?'); return; }
      asFakt = dlg.fakt; asZiel = dlg.ziel; k.disabled = true;
      const art = k.dataset.asweg[0], i = +k.dataset.asweg.slice(1);
      zeugenSende(art === 'l' ? {linked: ohneIntern(asLinked.filter((x, j) => j !== i))} : {free: ohneIntern(asFree.filter((x, j) => j !== i))}, k, el('b-fehler'));
    });
    zr.addEventListener('change', zStelle); zw.addEventListener('change', zStelle);
    el('z-ab').addEventListener('click', () => zd.close());
    let zw2 = 0, znr = 0;
    el('z-such').addEventListener('input', () => {
      clearTimeout(zw2); const q = el('z-such').value.trim(), meine = ++znr; if (q.length < 2) { ztr.innerHTML = ''; return; }
      zw2 = setTimeout(() => api('Individuals/' + encodeURIComponent(BAUM), {q}).then(a => { if (meine !== znr) return;
        ztr.innerHTML = (a.data || []).filter(x => !x.private).slice(0, 30).map(x => `<option value="${h(x.xref)}">${h(x.name)}${x.lifespan ? ' (' + h(x.lifespan) + ')' : ''}</option>`).join(''); }, () => {}), 250);
    });
    el('z-form').addEventListener('submit', e => {
      e.preventDefault(); zf.textContent = '';
      const rolle = zr.value;
      if (zw.value === 'frei') {
        const name = el('z-frei').value.trim().replace(/\s+/g, ' ');
        if (!name) { zf.textContent = t('Bitte einen Namen eintragen.'); return; }
        zok.disabled = true; zeugenSende({free: [...ohneIntern(asFree), {text: name, role: rolle}]}, zok, zf);
      } else {
        if (!ztr.value) { zf.textContent = t('Bitte eine Person auswählen.'); return; }
        const rela = el('z-rela').value.trim();
        if (rolle === 'other' && !rela) { zf.textContent = t('Bitte die Beziehung angeben.'); return; }
        if (asLinked.some(x => x.xref === ztr.value && x.role === rolle)) { zf.textContent = t(FEHLERTEXT['link-exists']); return; }
        zok.disabled = true; zeugenSende({linked: [...ohneIntern(asLinked), {xref: ztr.value, role: rolle, ...(rolle === 'other' ? {rela} : {})}]}, zok, zf);
      }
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

  // Ausschnitt eines Bildes für diese Person (MediaCrop, GEDCOM 7 CROP in Pixeln der Datei): der Teil, der sie zeigt –
  // daraus macht webtrees bzw. die Schnittstelle das Porträt. Knöpfe [data-bildcrop] mit data-datei und data-crop.
  // Rahmen mit der Maus verschieben, an der Ecke unten rechts die Größe ändern; mit der Tastatur Pfeile bzw. Umschalt+Pfeile.
  const cropKn = [...document.querySelectorAll('[data-bildcrop]')];
  if (cropKn.length) {
    if (!el('cbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb b-cropd" id="cbearb" aria-labelledby="c-titel"><form method="dialog" id="c-form">
      <h2 id="c-titel">${t('Ausschnitt für das Porträt')}</h2>
      <div class="b-crop" id="c-feld"><img id="c-bild" alt=""><div class="b-rahmen" id="c-rahmen" tabindex="0" role="group" aria-label="${t('Ausschnitt')}"><span class="b-griff" id="c-griff"></span></div></div>
      <p class="leise" id="c-hinweis">${t('Rahmen verschieben; an der Ecke unten rechts die Größe ändern. Tastatur: Pfeiltasten verschieben, mit Umschalt die Größe.')}</p>
      <p class="b-fehler" id="c-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="c-weg">${t('Ausschnitt entfernen')}</button><button type="button" id="c-ab">${t('Abbrechen')}</button><button type="submit" id="c-ok">${t('Speichern')}</button></div>
    </form></dialog>`);
    const cd = el('cbearb'), bild = el('c-bild'), rahmen = el('c-rahmen'), cfehler = el('c-fehler'), cok = el('c-ok'), cweg = el('c-weg');
    let ckn = null, W = 0, H = 0, r = null;   // r: Ausschnitt in Pixeln der Datei {x, y, w, h}
    const k = () => bild.clientWidth / W;
    const halte = () => { const min = Math.max(8, Math.round(Math.min(W, H) / 40));
      r.w = Math.min(Math.max(min, r.w), W); r.h = Math.min(Math.max(min, r.h), H); r.x = Math.min(Math.max(0, r.x), W - r.w); r.y = Math.min(Math.max(0, r.y), H - r.h); };
    const zeige = () => { if (!W) return; const f = k(); Object.assign(rahmen.style, {left: r.x * f + 'px', top: r.y * f + 'px', width: r.w * f + 'px', height: r.h * f + 'px'}); };
    cropKn.forEach(kn => kn.addEventListener('click', () => {
      ckn = kn; W = H = 0; cfehler.textContent = ''; cok.disabled = true; cweg.disabled = false; cweg.hidden = !kn.dataset.crop; cweg.textContent = t('Ausschnitt entfernen'); cweg.dataset.sicher = '';
      rahmen.hidden = true; bild.onload = () => {
        W = bild.naturalWidth; H = bild.naturalHeight;
        const alt = kn.dataset.crop ? JSON.parse(kn.dataset.crop) : null, s = Math.round(Math.min(W, H) * .6);
        r = alt ? {x: alt.left, y: alt.top, w: alt.width, h: alt.height} : {x: Math.round((W - s) / 2), y: Math.round((H - s) / 3), w: s, h: s};
        halte(); rahmen.hidden = false; zeige(); cok.disabled = false; rahmen.focus();
      };
      bild.onerror = () => { cfehler.textContent = t('Das Bild kann nicht geladen werden.'); };
      bild.src = kn.dataset.datei; bild.alt = kn.dataset.titel || '';
      cd.showModal();
    }));
    if (!cd.dataset.bereit) {
      cd.dataset.bereit = '1';
      el('c-ab').addEventListener('click', () => cd.close());
      window.addEventListener('resize', zeige);
      let zug = null;
      rahmen.addEventListener('pointerdown', e => { e.preventDefault(); try { rahmen.setPointerCapture(e.pointerId); } catch (err) { /* ohne Zeiger-Bindung geht es auch */ }
        zug = {groesse: e.target === el('c-griff'), px: e.clientX, py: e.clientY, r0: {...r}}; });
      rahmen.addEventListener('pointermove', e => { if (!zug) return; const f = k(), dx = (e.clientX - zug.px) / f, dy = (e.clientY - zug.py) / f;
        r = zug.groesse ? {...zug.r0, w: Math.round(zug.r0.w + dx), h: Math.round(zug.r0.h + dy)} : {...zug.r0, x: Math.round(zug.r0.x + dx), y: Math.round(zug.r0.y + dy)};
        if (zug.groesse) { r.w = Math.min(r.w, W - r.x); r.h = Math.min(r.h, H - r.y); }
        halte(); zeige(); });
      const los = () => { zug = null; };
      rahmen.addEventListener('pointerup', los); rahmen.addEventListener('pointercancel', los);
      rahmen.addEventListener('keydown', e => {
        const schritt = Math.max(1, Math.round(Math.min(W, H) / 50)), d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key];
        if (!d || !W) return; e.preventDefault();
        if (e.shiftKey) { r.w += d[0] * schritt; r.h += d[1] * schritt; r.w = Math.min(r.w, W - r.x); r.h = Math.min(r.h, H - r.y); } else { r.x += d[0] * schritt; r.y += d[1] * schritt; }
        halte(); zeige(); });
      const schicke = crop => sende('MediaCrop/' + encodeURIComponent(BAUM), {xref: XREF}, {media: ckn.dataset.bildcrop, crop}).then(a => {
        if (!a || a.ok === false) { cfehler.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); cok.disabled = cweg.disabled = false; return; }
        gemeldet(a, t(crop ? 'Gespeichert.' : 'Entfernt.'));
      }, err => { cfehler.textContent = t('Das hat nicht geklappt ({0}).', err.message); cok.disabled = cweg.disabled = false; });
      el('c-form').addEventListener('submit', e => { e.preventDefault(); if (!W) return; cfehler.textContent = ''; cok.disabled = cweg.disabled = true;
        schicke({top: Math.round(r.y), left: Math.round(r.x), height: Math.round(r.h), width: Math.round(r.w)}); });
      cweg.addEventListener('click', () => {
        if (!cweg.dataset.sicher) { cweg.dataset.sicher = '1'; cweg.textContent = t('Wirklich entfernen?'); return; }
        cok.disabled = cweg.disabled = true; schicke(null);
      });
    }
  }

  // Ort (Ortsseite): Art, GOV-Kennung, Koordinaten und Notiz im GEDCOM-L-Ortsdatensatz _LOC (Place – wird bei Bedarf
  // angelegt; nur geänderte Teile werden geschickt). Koordinaten auch per Klick in die kleine Karte. Umbenennen bzw.
  // Zusammenführen mit einem vorhandenen Ort (PlaceRename): erst die Vorschau, dann auf Bestätigung.
  const ostift = el('ortstift');
  if (ostift && ortDaten) {
    const ort = ortDaten, loc = ort.location || {}, notizen = loc.notes || [], eineNot = notizen.length <= 1;
    if (!el('pbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="pbearb" aria-labelledby="p-titel"><form method="dialog" id="p-form">
      <h2 id="p-titel">${t('Ort bearbeiten')}</h2>
      <label>${t('Art des Ortes')}<input id="p-typ" autocomplete="off"><small class="leise">${t('z. B. Dorf, Stadt, Hof, Kirchspiel')}</small></label>
      <label>${t('GOV-Kennung')}<input id="p-gov" autocomplete="off"><small class="leise">${t('aus dem Geschichtlichen Ortsverzeichnis, z. B. UELZENJO42AX')}</small></label>
      <div class="b-zwei"><label>${t('Breite')}<input id="p-lat" inputmode="decimal" autocomplete="off"></label><label>${t('Länge')}<input id="p-lng" inputmode="decimal" autocomplete="off"></label></div>
      ${window.L ? `<div class="b-karte" id="p-karte"></div><small class="leise b-kartenh">${t('Klick in die Karte setzt die Koordinaten.')}</small>` : ''}
      <label id="p-notizz">${t('Notiz')}<textarea id="p-notiz"></textarea></label>
      <p class="b-fehler" id="p-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="p-ab">${t('Abbrechen')}</button><button type="submit" id="p-ok">${t('Speichern')}</button></div>
    </form></dialog>`);
    const pd = el('pbearb'), pf = el('p-fehler'), pok = el('p-ok'), plat = el('p-lat'), plng = el('p-lng');
    const zahl = v => { const s = String(v).trim().replace(',', '.'); return s === '' ? null : Number(s); };
    const alt = {typ: loc.type || '', gov: loc.gov || '', lat: loc.lat ?? '', lng: loc.lng ?? '', notiz: eineNot && notizen.length ? notizen[0] : ''};
    let pkarte = null, punkt = null;
    const setzePunkt = () => { if (!pkarte) return; const la = zahl(plat.value), ln = zahl(plng.value);
      if (la === null || ln === null || isNaN(la) || isNaN(ln)) { if (punkt) { punkt.remove(); punkt = null; } return; }
      if (!punkt) punkt = L.circleMarker([la, ln], {radius: 9, color: '#fff', weight: 3, fillColor: getComputedStyle(document.body).getPropertyValue('--akzent').trim() || '#A4452C', fillOpacity: 1}).addTo(pkarte); else punkt.setLatLng([la, ln]); };
    ostift.addEventListener('click', () => {
      el('p-typ').value = alt.typ; el('p-gov').value = alt.gov; plat.value = alt.lat; plng.value = alt.lng; el('p-notiz').value = alt.notiz;
      el('p-notizz').hidden = !eineNot; pf.textContent = ''; pok.disabled = false; pd.showModal(); el('p-typ').focus();
      if (window.L && el('p-karte')) {
        const mitte = alt.lat !== '' ? [alt.lat, alt.lng] : ort.lat != null ? [ort.lat, ort.lng] : null;
        if (!pkarte) { pkarte = L.map('p-karte', {scrollWheelZoom: false}); f4wKachel(L, 18).addTo(pkarte);
          pkarte.on('click', e => { plat.value = e.latlng.lat.toFixed(6); plng.value = e.latlng.lng.toFixed(6); setzePunkt(); }); }
        pkarte.invalidateSize(); pkarte.setView(mitte || [51, 10], mitte ? 13 : 5); punkt && (punkt.remove(), punkt = null); setzePunkt();
      }
    });
    if (!pd.dataset.bereit) {
      pd.dataset.bereit = '1';
      el('p-ab').addEventListener('click', () => pd.close());
      [plat, plng].forEach(f => f.addEventListener('input', setzePunkt));
      el('p-form').addEventListener('submit', e => {
        e.preventDefault(); pf.textContent = '';
        const rumpf = {name: ort.name}, typ = el('p-typ').value.trim(), gov = el('p-gov').value.trim(), la = zahl(plat.value), ln = zahl(plng.value), notiz = el('p-notiz').value.trim();
        if ((la === null) !== (ln === null) || (la !== null && (isNaN(la) || isNaN(ln) || Math.abs(la) > 90 || Math.abs(ln) > 180))) { pf.textContent = t('Bitte Breite und Länge als Zahlen angeben (Breite −90 bis 90, Länge −180 bis 180).'); return; }
        if (typ !== alt.typ) rumpf.type = typ;
        if (gov !== alt.gov) rumpf.gov = gov;
        if (la === null ? alt.lat !== '' : la !== Number(alt.lat) || ln !== Number(alt.lng)) { rumpf.lat = la; rumpf.lng = ln; }
        if (eineNot && notiz !== alt.notiz.trim()) rumpf.note = notiz;
        if (Object.keys(rumpf).length === 1) { pd.close(); return; }
        pok.disabled = true;
        sende('Place/' + encodeURIComponent(BAUM), {}, rumpf).then(a => {
          if (!a || a.ok === false) { pf.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); pok.disabled = false; return; }
          gemeldet(a, t('Gespeichert.'));
        }, err => { pf.textContent = t('Das hat nicht geklappt ({0}).', err.message); pok.disabled = false; });
      });
    }
    const oum = el('ortumbenennen');
    if (oum) {
      if (!el('ubearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="ubearb" aria-labelledby="u-titel"><form method="dialog" id="u-form">
        <h2 id="u-titel">${t('Ort umbenennen')}</h2>
        <label>${t('Neuer Name')}<input id="u-name" list="u-orte" autocomplete="off"><datalist id="u-orte"></datalist><small class="leise">${t('Mit allen übergeordneten Orten, durch Komma getrennt. Gibt es den Ort schon, werden beide zusammengeführt.')}</small></label>
        <div class="b-vorschau" id="u-vorschau" hidden></div>
        <p class="b-fehler" id="u-fehler" role="alert"></p>
        <div class="b-knoepfe"><button type="button" id="u-ab">${t('Abbrechen')}</button><button type="submit" id="u-ok">${t('Prüfen')}</button></div>
      </form></dialog>`);
      const ud = el('ubearb'), un = el('u-name'), uv = el('u-vorschau'), uf = el('u-fehler'), uok = el('u-ok');
      let geprueft = '';
      const zurueck = () => { geprueft = ''; uv.hidden = true; uok.textContent = t('Prüfen'); };
      oum.addEventListener('click', () => { un.value = ort.name; uf.textContent = ''; uok.disabled = false; zurueck(); ud.showModal(); un.focus(); un.select(); });
      if (!ud.dataset.bereit) {
        ud.dataset.bereit = '1';
        el('u-ab').addEventListener('click', () => ud.close());
        let w = 0;
        un.addEventListener('input', () => { zurueck(); clearTimeout(w); const q = un.value.trim(); if (q.length < 2) return;
          w = setTimeout(() => api('Places/' + encodeURIComponent(BAUM), {q}).then(a => { el('u-orte').innerHTML = (a.data || a.places || []).slice(0, 20).map(o => `<option value="${h(typeof o === 'string' ? o : o.name || '')}">`).join(''); }, () => {}), 250); });
        el('u-form').addEventListener('submit', async e => {
          e.preventDefault(); uf.textContent = '';
          const to = un.value.trim().replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ');
          if (!to) { uf.textContent = t('Bitte einen Namen eintragen.'); return; }
          if (to === ort.name) { ud.close(); return; }
          uok.disabled = true;
          try {
            if (geprueft !== to) {
              const v = await sende('PlaceRename/' + encodeURIComponent(BAUM), {}, {from: ort.name, to, preview: true});
              if (!v || v.ok === false) { uf.textContent = t(FEHLERTEXT[v && v.error] || 'Das hat nicht geklappt ({0}).', v && v.error || '?'); return; }
              uv.innerHTML = [v.merge ? t('Den Ort „{0}“ gibt es schon – beide werden zusammengeführt.', h(to)) : '',
                t(v.events === 1 ? 'Ein Ereignis {1} bekommt den neuen Namen.' : '{0} Ereignisse {1} bekommen den neuen Namen.', v.events, v.records === 1 ? t('in einem Datensatz') : t('in {0} Datensätzen', v.records)),
                v.subPlaces ? t(v.subPlaces === 1 ? 'Ein untergeordneter Ort zieht mit.' : '{0} untergeordnete Orte ziehen mit.', v.subPlaces) : '',
                v.skipped ? t(v.skipped === 1 ? 'Ein Ereignis bleibt, weil Sie es nicht ändern dürfen (gesperrt oder vertraulich).' : '{0} Ereignisse bleiben, weil Sie sie nicht ändern dürfen (gesperrt oder vertraulich).', v.skipped) : '',
                v.location && (v.location.conflicts || []).length ? t('Die beiden Ortsdatensätze weichen voneinander ab (GOV-Kennung oder Koordinaten); bitte danach prüfen.') : ''].filter(Boolean).map(x => `<p>${x}</p>`).join('');
              uv.hidden = false; geprueft = to; uok.textContent = v.merge ? t('Zusammenführen') : t('Umbenennen'); return;
            }
            const a = await sende('PlaceRename/' + encodeURIComponent(BAUM), {}, {from: ort.name, to});
            if (!a || a.ok === false) { uf.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); return; }
            try { sessionStorage.setItem('f4w-meldung', a.pending ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', t('Umbenannt.')) : t('Umbenannt.')); } catch (err) { /* dann ohne Meldung */ }
            location.href = a.pending ? location.href : ortSeite(to);
          } catch (err) { uf.textContent = t('Das hat nicht geklappt ({0}).', err.message); } finally { uok.disabled = false; }
        });
      }
    }
  }

  // Reihenfolge von Kindern, Ehen, Namen oder Bildern (Reorder), wie die Seiten „Reihenfolge ändern“ von webtrees:
  // Knöpfe [data-ordnen] (Art) mit data-xref (Datensatz) und data-liste (JSON [{id, label}] in der jetzigen Reihenfolge).
  // Verschoben wird mit ↑/↓; was die Liste nicht nennt (etwa verborgene Kinder), stellt webtrees ans Ende.
  const ordKn = [...document.querySelectorAll('[data-ordnen]')];
  if (ordKn.length) {
    if (!el('obearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="obearb" aria-labelledby="o-titel"><form method="dialog" id="o-form">
      <h2 id="o-titel"></h2><ol class="b-ord" id="o-liste"></ol>
      <p class="b-fehler" id="o-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="o-ab">${t('Abbrechen')}</button><button type="submit" id="o-ok">${t('Speichern')}</button></div>
    </form></dialog>`);
    const od = el('obearb'), oliste = el('o-liste'), ofehler = el('o-fehler'), ook = el('o-ok');
    let okn = null, oAlt = [];
    const zeichne = (fokus = null) => {
      const n = oliste.children.length;
      [...oliste.children].forEach((li, i) => { li.querySelector('[data-hoch]').disabled = i === 0; li.querySelector('[data-runter]').disabled = i === n - 1; });
      if (fokus) fokus.focus();
    };
    ordKn.forEach(k => k.addEventListener('click', () => {
      okn = k; const liste = JSON.parse(k.dataset.liste || '[]'); oAlt = liste.map(x => x.id);
      el('o-titel').textContent = k.dataset.titel || t('Reihenfolge ändern'); ofehler.textContent = ''; ook.disabled = false;
      oliste.innerHTML = liste.map(x => `<li data-id="${h(x.id)}"><span>${h(x.label)}</span><span class="b-pfeile"><button type="button" data-hoch="1" title="${t('{0} nach oben', h(x.label))}" aria-label="${t('{0} nach oben', h(x.label))}">↑</button><button type="button" data-runter="1" title="${t('{0} nach unten', h(x.label))}" aria-label="${t('{0} nach unten', h(x.label))}">↓</button></span></li>`).join('');
      zeichne(); od.showModal(); ook.focus();
    }));
    if (!od.dataset.bereit) {
      od.dataset.bereit = '1';
      el('o-ab').addEventListener('click', () => od.close());
      oliste.addEventListener('click', e => {
        const k = e.target.closest('button'); if (!k || k.disabled) return;
        const li = k.closest('li');
        if (k.dataset.hoch && li.previousElementSibling) { oliste.insertBefore(li, li.previousElementSibling); zeichne(li.querySelector(li.previousElementSibling ? '[data-hoch]' : '[data-runter]')); }
        else if (k.dataset.runter && li.nextElementSibling) { oliste.insertBefore(li.nextElementSibling, li); zeichne(li.querySelector(li.nextElementSibling ? '[data-runter]' : '[data-hoch]')); }
      });
      el('o-form').addEventListener('submit', e => {
        e.preventDefault(); ofehler.textContent = '';
        const neu = [...oliste.children].map(li => li.dataset.id);
        if (neu.join('|') === oAlt.join('|')) { od.close(); return; }
        ook.disabled = true;
        sende('Reorder/' + encodeURIComponent(BAUM), {xref: okn.dataset.xref}, {type: okn.dataset.ordnen, order: neu}).then(a => {
          if (!a || a.ok === false) { ofehler.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); ook.disabled = false; return; }
          gemeldet(a, t('Gespeichert.'));
        }, err => { ofehler.textContent = t('Das hat nicht geklappt ({0}).', err.message); ook.disabled = false; });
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
  // Forschungsaufgaben (_TODO): anlegen und ändern (api4webtrees Task), erledigt = löschen (DeleteFact).
  // Knöpfe [data-aufgabe] mit data-xref, beim Ändern zusätzlich data-fact, data-text, data-datum, data-notiz.
  const aufKn = [...document.querySelectorAll('[data-aufgabe]')];
  if (aufKn.length) {
    if (!el('tbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="tbearb" aria-labelledby="t-titel"><form method="dialog" id="t-form">
      <h2 id="t-titel"></h2>
      <label>${t('Aufgabe')}<textarea id="t-text" rows="3"></textarea></label>
      <label>${t('Fällig ab (leer: heute)')}<input id="t-datum" autocomplete="off" placeholder="${t('z. B. 1 JAN 2027')}"></label>
      <label>${t('Notiz')}<textarea id="t-notiz" rows="2"></textarea></label>
      <p class="b-fehler" id="t-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="t-weg" class="b-weg">${t('Erledigt')}</button><button type="button" id="t-ab">${t('Abbrechen')}</button><button type="submit" id="t-ok">${t('Speichern')}</button></div>
    </form></dialog>`);
    const td = el('tbearb'), tfehler = el('t-fehler'), tok = el('t-ok'), tweg = el('t-weg');
    let tkn = null;
    aufKn.forEach(k => k.addEventListener('click', () => {
      tkn = k; const neu = !k.dataset.fact;
      el('t-titel').textContent = t(neu ? 'Forschungsaufgabe hinzufügen' : 'Forschungsaufgabe bearbeiten');
      el('t-text').value = k.dataset.text || ''; el('t-datum').value = k.dataset.datum || ''; el('t-notiz').value = k.dataset.notiz || '';
      tfehler.textContent = ''; tok.disabled = false; tweg.disabled = false; tweg.hidden = neu; delete tweg.dataset.sicher; tweg.textContent = t('Erledigt');
      td.showModal(); el('t-text').focus();
    }));
    if (!td.dataset.bereit) {
      td.dataset.bereit = '1';
      el('t-ab').addEventListener('click', () => td.close());
      const fehler = a => { tfehler.textContent = t(FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?'); tok.disabled = false; tweg.disabled = false; };
      tweg.addEventListener('click', () => {
        if (!tweg.dataset.sicher) { tweg.dataset.sicher = '1'; tweg.textContent = t('Wirklich als erledigt löschen?'); return; }
        tweg.disabled = true; tok.disabled = true;
        sende('DeleteFact/' + encodeURIComponent(BAUM), {xref: tkn.dataset.xref}, {factId: tkn.dataset.fact}).then(a => {
          if (!a || a.ok === false) return fehler(a);
          gemeldet(a, t('Als erledigt abgehakt.'));
        }, err => fehler({error: err.message}));
      });
      el('t-form').addEventListener('submit', e => {
        e.preventDefault(); tfehler.textContent = '';
        const rumpf = {text: el('t-text').value.trim(), note: el('t-notiz').value.trim()}, datum = el('t-datum').value.trim();
        if (!rumpf.text) { tfehler.textContent = t('Bitte einen Text eintragen.'); return; }
        if (datum) rumpf.date = datum;
        if (tkn.dataset.fact) rumpf.factId = tkn.dataset.fact;
        tok.disabled = true;
        sende('Task/' + encodeURIComponent(BAUM), {xref: tkn.dataset.xref}, rumpf).then(a => {
          if (!a || a.ok === false) return fehler(a);
          gemeldet(a, t('Gespeichert.'));
        }, err => fehler({error: err.message}));
      });
    }
  }

};
// Formular für ganze Datensätze (Quelle, Archiv, Bild …) und das Löschen eines Datensatzes (api4webtrees DeleteRecord).
// f4wFormular({api, h, t, baum, csrf, apiOhne}) liefert {oeffne, loesche, sende, melde}:
//   oeffne({titel, felder: [{id, label, art: 'text'|'area'|'select', wert, optionen: [[wert, text]], pflicht}],
//           speichern: werte => ({aktion, p, rumpf}) oder null (nichts geändert), nach: antwort => Adresse oder null})
//   loesche(knopf, xref, nachAdresse) – der Knopf braucht einen zweiten Klick.
window.f4wFormular = ({api, h, t, baum, csrf, apiOhne}) => {
  const F4W = window.F4W || null; let CSRF = csrf;
  if (!document.getElementById('b-stil')) document.head.insertAdjacentHTML('beforeend', `<style id="b-stil">${STIL}</style>`);
  const sende = async (aktion, p, rumpf) => {
    const adresse = F4W ? F4W.api(aktion, p) : apiOhne + aktion + '&' + new URLSearchParams(p);
    for (let versuch = 0; ; versuch++) {
      const r = await fetch(adresse, {method: 'POST', headers: {Accept: 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': CSRF}, body: JSON.stringify(rumpf)});
      const a = (r.headers.get('Content-Type') || '').includes('application/json') ? await f4wJson(r) : null;
      if (a && !(a.ok === false && a.error === 'not-found') || versuch >= 1) return a || {ok: false, error: 'HTTP ' + r.status};
      CSRF = (await api('Info')).csrf;
    }
  };
  const fehlerText = (a, eigene) => t((eigene || {})[a && a.error] || FEHLERTEXT[a && a.error] || 'Das hat nicht geklappt ({0}).', a && a.error || '?');
  const mb = document.getElementById('b-meldung');
  try { const m = sessionStorage.getItem('f4w-meldung'); if (m && mb) { mb.textContent = m; mb.hidden = false; sessionStorage.removeItem('f4w-meldung'); } } catch (e) { /* ohne Speicher keine Meldung */ }
  const melde = (a, text, ziel) => { try { sessionStorage.setItem('f4w-meldung', a && a.pending ? t('{0} Die Änderung wartet auf Prüfung durch einen Moderator.', text) : text); } catch (e) { /* dann ohne Meldung */ }
    if (ziel) location.href = ziel; else location.reload(); };
  const el = id => document.getElementById(id);
  if (!el('fbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="fbearb" aria-labelledby="f-titel"><form method="dialog" id="f-form">
    <h2 id="f-titel"></h2><div id="f-felder"></div><p class="b-fehler" id="f-fehler" role="alert"></p>
    <div class="b-knoepfe"><button type="button" id="f-ab">${t('Abbrechen')}</button><button type="submit" id="f-ok">${t('Speichern')}</button></div></form></dialog>`);
  const fd = el('fbearb'), ff = el('f-fehler'), fok = el('f-ok'); let jetzt = null;
  if (!fd.dataset.bereit) {
    fd.dataset.bereit = '1';
    el('f-ab').addEventListener('click', () => fd.close());
    el('f-form').addEventListener('submit', e => {
      e.preventDefault(); ff.textContent = '';
      const werte = {}; for (const f of fd._felder) werte[f.id] = el('f-' + f.id).value.trim();
      const fehlt = fd._felder.find(f => f.pflicht && !werte[f.id]);
      if (fehlt) { ff.textContent = t('Bitte „{0}“ ausfüllen.', fehlt.label); el('f-' + fehlt.id).focus(); return; }
      const auftrag = fd._o.speichern(werte);
      if (!auftrag) { fd.close(); return; }
      fok.disabled = true;
      sende(auftrag.aktion + '/' + encodeURIComponent(baum), auftrag.p || {}, auftrag.rumpf).then(a => {
        if (!a || a.ok === false) { ff.textContent = fehlerText(a, fd._o.fehler); fok.disabled = false; return; }
        melde(a, t('Gespeichert.'), fd._o.nach ? fd._o.nach(a) : null);
      }, err => { ff.textContent = t('Das hat nicht geklappt ({0}).', err.message); fok.disabled = false; });
    });
  }
  const oeffne = o => {
    fd._o = o; fd._felder = o.felder; el('f-titel').textContent = o.titel; ff.textContent = ''; fok.disabled = false; fd.classList.toggle('roh', !!o.breit);
    el('f-felder').innerHTML = o.felder.map(f => `<label>${h(f.label)}${f.art === 'area' ? `<textarea id="f-${f.id}" rows="${f.zeilen || 3}"${f.roh ? ' spellcheck="false" wrap="off"' : ''}></textarea>${f.hinweis ? `<small class="leise">${h(f.hinweis)}</small>` : ''}`
      : f.art === 'select' ? `<select id="f-${f.id}">${f.optionen.map(([w, x]) => `<option value="${h(w)}">${h(x)}</option>`).join('')}</select>` : `<input id="f-${f.id}" autocomplete="off">`}</label>`).join('');
    for (const f of o.felder) el('f-' + f.id).value = f.wert || '';
    fd.showModal(); el('f-' + o.felder[0].id).focus();
  };
  const loesche = (knopf, xref, ziel) => knopf.addEventListener('click', () => {
    if (!knopf.dataset.sicher) { knopf.dataset.sicher = '1'; knopf.dataset.alt = knopf.textContent; knopf.textContent = t('Wirklich löschen? Das entfernt auch alle Verknüpfungen.'); return; }
    knopf.disabled = true;
    sende('DeleteRecord/' + encodeURIComponent(baum), {xref}, {}).then(a => {
      if (!a || a.ok === false) { knopf.disabled = false; knopf.textContent = fehlerText(a); delete knopf.dataset.sicher; return; }
      melde(a, t('Gelöscht.'), a.pending ? null : ziel);
    }, err => { knopf.disabled = false; knopf.textContent = t('Das hat nicht geklappt ({0}).', err.message); });
  });
  const enc = encodeURIComponent, zeige = text => { if (mb) { mb.textContent = text; mb.hidden = false; mb.scrollIntoView({block: 'nearest'}); } };
  // GEDCOM-Rohdaten des ganzen Datensatzes (api4webtrees GET/POST Gedcom, ab Stufe 66). Die Seite zeigt den Knopf nur Verwaltern.
  const ROHFEHLER = {'invalid-gedcom': 'Das ist kein gültiger GEDCOM-Text: Die erste Zeile muss bleiben, jede weitere Zeile braucht Ebene und Kennwort, und die Ebene darf höchstens um eins steigen.',
    'hidden-links': 'Im Text fehlt ein Verweis auf einen Datensatz, den Sie nicht sehen dürfen. Es wurde nichts geändert.'};
  const roh = (knopf, xref) => knopf.addEventListener('click', async () => {
    knopf.disabled = true;
    try {
      const a = await api('Gedcom/' + enc(baum), {xref});
      if (!a || a.ok === false) throw new Error(fehlerText(a));
      const alt = String(a.gedcom || '').replace(/\r/g, '').trim();
      oeffne({titel: t('GEDCOM-Rohdaten bearbeiten'), breit: true, fehler: ROHFEHLER, felder: [{id: 'gedcom', label: t('GEDCOM-Text'), art: 'area', roh: true, pflicht: true, wert: alt, zeilen: Math.min(24, Math.max(8, alt.split('\n').length + 1)),
        hinweis: t('Der ganze Datensatz, wie webtrees ihn speichert. Die erste Zeile muss bleiben. Was die Zeilen bedeuten, wird nicht geprüft.')}],
        speichern: w => w.gedcom.replace(/\r/g, '') === alt ? null : {aktion: 'Gedcom', p: {xref}, rumpf: {gedcom: w.gedcom.replace(/\r/g, '')}}});
    } catch (e) { zeige(e.message); }
    knopf.disabled = false;
  });
  // Notizen eines Datensatzes ohne Ereignis-Formular (Quelle, Archiv; gemeinsame Notiz auch an Person und Familie):
  // Knöpfe [data-nstift] und [data-nweg] mit der Fakt-Kennung, #notizneu, #notizgem. Geschrieben wird mit Fact und gedcom.
  const notizGed = text => text.replace(/\r/g, '').split('\n').map((z, i) => (i ? '2 CONT' : '1 NOTE') + (z ? ' ' + z : '')).join('\n');
  const notizen = (xref, fakten = []) => {
    const NF = {'invalid-value': 'Eine Notiz darf nicht nur aus einem Verweis (@…@) bestehen.', 'invalid-gedcom': 'Diese Notiz lässt sich so nicht speichern.'};
    document.querySelectorAll('[data-nstift]').forEach(k => k.addEventListener('click', () => { const f = fakten.find(x => x.factId === k.dataset.nstift); if (!f) return;
      oeffne({titel: t('Notiz ändern'), fehler: NF, felder: [{id: 'text', label: t('Notiz'), art: 'area', zeilen: 7, wert: f.text || '', pflicht: true}],
        speichern: w => w.text === String(f.text || '').trim() ? null : {aktion: 'Fact', p: {xref}, rumpf: {factId: f.factId, gedcom: notizGed(w.text)}}}); }));
    document.querySelectorAll('[data-nweg]').forEach(k => k.addEventListener('click', () => {
      if (!k.dataset.sicher) { k.dataset.sicher = '1'; k.textContent = t('Wirklich entfernen?'); return; }
      k.disabled = true;
      sende('DeleteFact/' + enc(baum), {xref}, {factId: k.dataset.nweg}).then(a => { if (!a || a.ok === false) { k.disabled = false; k.textContent = fehlerText(a); delete k.dataset.sicher; return; } melde(a, t('Gelöscht.')); },
        err => { k.disabled = false; k.textContent = t('Das hat nicht geklappt ({0}).', err.message); });
    }));
    const neu = el('notizneu'), gem = el('notizgem');
    if (neu) neu.addEventListener('click', () => oeffne({titel: t('Notiz hinzufügen'), fehler: NF, felder: [{id: 'text', label: t('Notiz'), art: 'area', zeilen: 7, pflicht: true}],
      speichern: w => ({aktion: 'Fact', p: {xref}, rumpf: {gedcom: notizGed(w.text)}})}));
    if (gem) gem.addEventListener('click', async () => {
      gem.disabled = true;
      try {
        const a = await api('Notes/' + enc(baum)); if (!a || a.ok === false) throw new Error(fehlerText(a));
        const da = new Set(fakten.map(f => f.xref).filter(Boolean)), liste = (a.notes || []).filter(n => !da.has(n.xref));
        if (!liste.length) throw new Error(t('Es gibt keine gemeinsame Notiz, die hier noch nicht steht. Auf der Seite „Notizen“ lässt sich eine anlegen.'));
        oeffne({titel: t('Gemeinsame Notiz anhängen'), felder: [{id: 'note', label: t('Gemeinsame Notiz'), art: 'select', pflicht: true, optionen: liste.map(n => [n.xref, n.title || n.xref])}],
          speichern: w => ({aktion: 'Fact', p: {xref}, rumpf: {gedcom: '1 NOTE @' + w.note + '@'}})});
      } catch (e) { zeige(e.message); }
      gem.disabled = false;
    });
  };
  // Ein Bild, das es im Stammbaum schon gibt, an diesen Datensatz hängen (POST Media mit {media}, Suche MediaList?q= ab Stufe 66).
  const bildDa = (knopf, xref) => {
    if (!el('vbearb')) document.body.insertAdjacentHTML('beforeend', `<dialog class="bearb" id="vbearb" aria-labelledby="v-titel"><form method="dialog" id="v-form">
      <h2 id="v-titel">${t('Vorhandenes Bild verknüpfen')}</h2>
      <label>${t('Suche nach Titel oder Dateiname')}<input id="v-such" type="search" autocomplete="off"></label>
      <div class="v-liste" id="v-treffer" role="radiogroup" aria-label="${t('Bild')}"></div>
      <p class="leise" id="v-zahl"></p><p class="b-fehler" id="v-fehler" role="alert"></p>
      <div class="b-knoepfe"><button type="button" id="v-ab">${t('Abbrechen')}</button><button type="submit" id="v-ok">${t('Verknüpfen')}</button></div></form></dialog>`);
    const vd = el('vbearb'), such = el('v-such'), treffer = el('v-treffer'), vf = el('v-fehler'), vok = el('v-ok'); let nr = 0, warte = 0;
    const suche = () => { const meine = ++nr, q = such.value.trim();
      api('MediaList/' + enc(baum), q ? {q} : {}).then(a => { if (meine !== nr) return; const l = a && a.data || [];
        treffer.innerHTML = l.map(m => `<label><input type="radio" name="v-bild" value="${h(m.xref)}">${m.isImage && m.thumb ? `<img src="${h(m.thumb)}" alt="" loading="lazy">` : '<span class="v-ohne" aria-hidden="true"></span>'}<span><b>${h(m.title || m.path || m.xref)}</b><small>${h([m.title && m.path ? m.path : '', (m.people || []).map(x => x.name || '').filter(Boolean).join(', ')].filter(Boolean).join(' · '))}</small></span></label>`).join('');
        el('v-zahl').textContent = l.length ? (a.nextPage ? t('Die ersten {0} Treffer; die Suche grenzt weiter ein.', l.length) : '') : t('Kein Bild gefunden.'); }, () => {}); };
    knopf.addEventListener('click', () => { vd._xref = xref; el('v-form').reset(); treffer.innerHTML = ''; vf.textContent = ''; vok.disabled = false; vd.showModal(); such.focus(); suche(); });
    if (vd.dataset.bereit) return;
    vd.dataset.bereit = '1';
    el('v-ab').addEventListener('click', () => vd.close());
    such.addEventListener('input', () => { clearTimeout(warte); warte = setTimeout(suche, 250); });
    such.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(warte); suche(); } });
    el('v-form').addEventListener('submit', e => {
      e.preventDefault(); vf.textContent = '';
      const wahl = treffer.querySelector('input:checked');
      if (!wahl) { vf.textContent = t('Bitte ein Bild auswählen.'); return; }
      vok.disabled = true;
      sende('Media/' + enc(baum), {xref: vd._xref}, {media: wahl.value}).then(a => {
        if (!a || a.ok === false) { vf.textContent = fehlerText(a); vok.disabled = false; return; }
        if (a.alreadyLinked) { vf.textContent = t('Dieses Bild ist hier schon verknüpft.'); vok.disabled = false; return; }
        melde(a, t('Gespeichert.'));
      }, err => { vf.textContent = t('Das hat nicht geklappt ({0}).', err.message); vok.disabled = false; });
    });
  };
  return {oeffne, loesche, sende, melde, fehlerText, roh, notizen, bildDa};
};
})();
