// Texte der Oberfläche. Der Schlüssel ist der deutsche Satz; {0}, {1} … sind Platzhalter.
// Fehlt eine Übersetzung, bleibt der deutsche Text stehen. Einzahl und Mehrzahl sind eigene Schlüssel.
(() => {
  'use strict';
  const WORT = {en: {
    // Alle Seiten
    'Hauptmenü': 'Main menu',
    'Start': 'Home',
    'Personen': 'People',
    'Tafeln': 'Charts',
    'Orte': 'Places',
    'Bilder': 'Pictures',
    'Familie': 'Family',
    'Datum des Eintrags: {0}': 'Date of entry: {0}',
    'Datenqualität: {0}': 'Quality of data: {0}',
    'Ereignis: {0}': 'Event: {0}',
    '{0} alt': 'aged {0}',
    '{0} von {1}': '{0} of {1}',
    'Bild: {0}': 'Image: {0}',
    'Bilder: {0}': 'Images: {0}',
    'angenommen, geschätzt': 'unreliable evidence',
    'fragwürdig, fraglich': 'questionable evidence',
    'abgeleitet, Sekundärquelle': 'secondary evidence',
    'sicher, Primärquelle': 'primary evidence',
    'Zeuge': 'Witness',
    'Pate/Patin': 'Godparent',
    'Beteiligt': 'Associate',
    'nicht öffentlich': 'not public',
    'Todesursache': 'Cause of death',
    'Alter': 'Age',
    'Adresse': 'Address',
    'einen Monat alt': 'one month old',
    '{0} Monate alt': '{0} months old',
    'einen Tag alt': 'one day old',
    '{0} Tage alt': '{0} days old',
    'Weiterer Name': 'Other name',
    'Rufname': 'Call name',
    'Spitzname': 'Nickname',
    'Namenszusatz': 'Name affix',
    'Zum Namen': 'About the name',
    'Weitere Dateien:': 'Other files:',
    'Stiefmutter': 'Stepmother',
    'Stiefvater': 'Stepfather',
    'Stiefelternteil': 'Step-parent',
    'Halbschwester': 'Half-sister',
    'Halbbruder': 'Half-brother',
    'Halbgeschwister': 'Half-sibling',
    'Stief- und Halbverwandte': 'Step-parents and half-siblings',
    'Bei anderen Ereignissen genannt': 'Named at other events',
    'Forschungsaufgaben': 'Research tasks',
    'erledigt': 'completed',
    'Ergebnis: {0}': 'Result: {0}',
    'Archiv: {0}': 'Repository: {0}',
    'Diese Person ist nicht öffentlich.': 'This person is not public.',
    'Diese Familie ist nicht öffentlich.': 'This family is not public.',
    'Aus der Geschichte des Ortes': 'From the history of the place',
    'Die Familie an diesem Ort': 'The family at this place',
    'Geburten: {0}': 'Births: {0}',
    'Heiraten: {0}': 'Marriages: {0}',
    'Todesfälle: {0}': 'Deaths: {0}',
    'Weitere Ereignisse: {0}': 'Other events: {0}',
    'Orte in {0}': 'Places in {0}',
    'Lage': 'Location',
    'Lädt …': 'Loading …',
    'Stammbaum nicht gefunden': 'family tree not found',
    'keine Daten': 'no data',
    'Server antwortet nicht mit Daten (HTTP {0})': 'the server did not return data (HTTP {0})',
    'Name unbekannt': 'Name unknown',
    'Niemand gefunden.': 'Nobody found.',
    '{0} Person': '{0} person',
    '{0} Personen': '{0} people',
    '{0} und {1}': '{0} and {1}',
    'am {0}': 'on {0}',
    'im {0}': 'in {0}',
    'ohne Datum': 'undated',
    'Aus dem Familienalbum': 'From the family album',
    'Wo die Familie lebte': 'Where the family lived',
    'Ein weiterer Ort liegt außerhalb des Kartenausschnitts.': 'One more place lies outside the area shown on the map.',
    '{0} weitere Orte liegen außerhalb des Kartenausschnitts.': '{0} more places lie outside the area shown on the map.',

    // Startseite
    'Eine Familie aus {0}.': 'A family from {0}.',
    'Stand {0}.': 'Last updated {0}.',
    'Quellen': 'Sources',
    'Quelle': 'Source',
    'Person': 'Person',
    'Heute': 'Today',
    'Morgen': 'Tomorrow',
    'In {0} Tagen': 'In {0} days',
    'vor einem Jahr': 'one year ago',
    'vor {0} Jahren': '{0} years ago',
    'Name suchen': 'Search by name',
    'Name, Ort oder Jahr suchen': 'Search by name, place or year',
    'Person suchen': 'Search for a person',
    'In diesen Tagen': 'Anniversaries',
    'Die Suche ist gerade nicht erreichbar.': 'The search is not available at the moment.',
    'Die Startseite kann nicht angezeigt werden ({0}).': 'The home page cannot be shown ({0}).',

    // Personenliste
    'Namensregister': 'Index of names',
    '{0} Personen mit {1} Familiennamen.': '{0} people with {1} surnames.',
    'Weitere {0} sind aus Gründen des Datenschutzes nicht öffentlich.': '{0} more are not public for privacy reasons.',
    'Name oder Jahr eingeben': 'Enter a name or a year',
    'Liste filtern': 'Filter the list',
    'Anfangsbuchstaben': 'Initial letters',
    'Das Register kann nicht angezeigt werden ({0}).': 'The index cannot be shown ({0}).',

    // Person
    'Bild des Eintrags': 'Image of the record',
    'Quelle:': 'Source:',
    'Geboren {0}': 'Born {0}',
    'Geboren {0} in {1}': 'Born {0} in {1}',
    'Getauft {0}': 'Baptised {0}',
    'Getauft {0} in {1}': 'Baptised {0} in {1}',
    'gestorben {0}': 'died {0}',
    'gestorben {0} in {1}': 'died {0} in {1}',
    'gestorben {0} ebenda': 'died there {0}',
    '{0} Jahre alt': 'aged {0}',
    'mit {0} Jahren': 'aged {0}',
    'Ehe mit {0}:': 'Marriage to {0}:',
    'Heirat': 'Marriage',
    'Ehe': 'Marriage',
    'mit {0}': 'to {0}',
    'Tod der Tochter {0}': 'Death of daughter {0}',
    'Tod des Sohnes {0}': 'Death of son {0}',
    'Tod des Kindes {0}': 'Death of child {0}',
    'Geburt der Tochter {0}': 'Birth of daughter {0}',
    'Geburt des Sohnes {0}': 'Birth of son {0}',
    'Geburt eines Kindes {0}': 'Birth of a child {0}',
    'Tod der Ehefrau {0}': 'Death of wife {0}',
    'Tod des Ehemanns {0}': 'Death of husband {0}',
    'Kindheit und Jugend': 'Childhood and youth',
    'Ehe und Familie': 'Marriage and family',
    'Lebensende': 'End of life',
    'Porträt {0}': 'Portrait of {0}',
    'Vater': 'Father',
    'Mutter': 'Mother',
    'Schwester': 'Sister',
    'Bruder': 'Brother',
    'Tochter': 'Daughter',
    'Sohn': 'Son',
    'Heirat {0}': 'Married {0}',
    'Eltern': 'Parents',
    'Geschwister': 'Siblings',
    'Verheiratet mit': 'Married to',
    'verheiratet mit': 'married to',
    'Kinder': 'Children',
    'Vorfahren ansehen →': 'View ancestors →',
    'Zur Person': 'About',
    'Lebenslauf': 'Life',
    'Orte des Lebens': 'Places of a lifetime',
    'Karte der Lebensorte': 'Map of the places of this life',
    'Eine weitere Person ist aus Gründen des Datenschutzes nicht öffentlich.': 'One more person is not public for privacy reasons.',
    '{0} weitere Personen sind aus Gründen des Datenschutzes nicht öffentlich.': '{0} more people are not public for privacy reasons.',
    'Fragen, Ergänzungen und Korrekturen': 'Questions, additions and corrections',
    'zu {0}:': 'about {0}:',
    'In der Probe ohne Funktion': 'Not available in this preview',
    'Hinweis an die Familie schicken': 'Send a note to the family',
    'Diese Person kann nicht angezeigt werden ({0}).': 'This person cannot be shown ({0}).',

    // Familie
    'begraben': 'buried',
    'eingeäschert': 'cremated',
    'getauft': 'baptised',
    'Ehefrau': 'Wife',
    'Ehemann': 'Husband',
    'Verheiratet {0} in {1}.': 'Married {0} in {1}.',
    'Verheiratet {0}.': 'Married {0}.',
    'Verheiratet in {0}.': 'Married in {0}.',
    'Ein Kind.': 'One child.',
    '{0} Kinder.': '{0} children.',
    'Ein Ehepartner ist nicht öffentlich.': 'One spouse is not public.',
    'Ereignisse': 'Events',
    'Zur Familie': 'About the family',
    'Ein weiteres Kind ist nicht öffentlich.': 'One more child is not public.',
    '{0} weitere Kinder sind nicht öffentlich.': '{0} more children are not public.',
    'diese Familie ist nicht öffentlich': 'this family is not public',
    'Die Familie kann nicht angezeigt werden ({0}).': 'The family cannot be shown ({0}).',

    // Tafel
    'Großeltern': 'Grandparents',
    'Urgroßeltern': 'Great-grandparents',
    'Ururgroßeltern': '2nd great-grandparents',
    'geboren {0}': 'born {0}',
    'Mutter nicht bekannt': 'Mother unknown',
    'Vater nicht bekannt': 'Father unknown',
    'Tafel': 'Chart',
    'Zeitachse': 'Timeline',
    '{0} von {1}': '{0} of {1}',
    '{0} von {1} bekannt': '{0} of {1} known',
    '{0}: Geburt von {1}': '{0}: birth of {1}',
    'Geburt des Kindes, über das die Linie weiterführt': 'Birth of the child through whom the line continues',
    'Sterbejahr nicht bekannt': 'Year of death unknown',
    'Mit der Maus über die Achse fahren zeigt, wer in einem Jahr lebte. Ein Klick auf einen Namen öffnet den Steckbrief.': 'Move the mouse along the axis to see who was alive in a given year. Click a name to open the profile.',
    'Ahnentafel': 'Ancestor chart',
    'Vorfahren von {0}': 'Ancestors of {0}',
    '{0} von {1} möglichen Vorfahren in {2} Generationen sind bekannt.': '{0} of {1} possible ancestors in {2} generations are known.',
    '{0} von {1} möglichen Vorfahren in {2} Generationen sind bekannt, zurück bis {3}.': '{0} of {1} possible ancestors in {2} generations are known, going back to {3}.',
    'Ansicht:': 'View:',
    'Generationen:': 'Generations:',
    'Linie {0}': 'Line of {0}',
    'Mit der Maus über eine Person fahren zeigt die Linie zur Ausgangsperson. Ein Klick öffnet den Steckbrief.': 'Move the mouse over a person to see the line to the starting person. Click to open the profile.',
    'Ausgangsperson': 'Starting person',
    'Steckbrief schließen': 'Close profile',
    'Geboren': 'Born',
    'Gestorben': 'Died',
    'Beruf': 'Occupation',
    'Kind': 'Child',
    '{0} kam {1} zur Welt, {2} war {3} Jahre alt.': '{0} was born in {1}, when {2} was {3}.',
    'Zur Personenseite': 'Open the person page',
    'Vorfahren von {0} zeigen': 'Show ancestors of {0}',
    'Linie:': 'Line:',
    '{0}: {1} Person lebt': '{0}: {1} person alive',
    '{0}: {1} Personen leben': '{0}: {1} people alive',
    'Die Ahnentafel kann nicht angezeigt werden ({0}).': 'The ancestor chart cannot be shown ({0}).',

    // Ort
    'Ort': 'Place',
    '{0} in {1}': '{0} in {1}',
    'Besitzer': 'Owner',
    'Bewohner': 'Resident',
    '{0} wird Besitzer': '{0} becomes the owner',
    '{0} wird hier geboren': '{0} is born here',
    '{0} zieht ein': '{0} moves in',
    'Besitzer von {0} bis {1}': 'Owner from {0} to {1}',
    'Bewohner von {0} bis {1}': 'Resident from {0} to {1}',
    'damals {0} Jahre alt': 'aged {0} at the time',
    'Belegt von {0} bis {1}': 'Recorded from {0} to {1}',
    'Eine Person der Familie': 'One family member',
    '{0} Personen der Familie': '{0} family members',
    'Ein Ereignis am Haus': 'One event at the house',
    '{0} Ereignisse am Haus': '{0} events at the house',
    'Wer hier lebte': 'Who lived here',
    'Lebenszeit': 'Lifetime',
    'Ereignis am Haus': 'Event at the house',
    'Chronik': 'Chronicle',
    'Lage und Nachbarn in {0}': 'Location and neighbours in {0}',
    'Diese Seite kann nicht angezeigt werden ({0}).': 'This page cannot be shown ({0}).',

    // Orte
    'Ein Ort': 'One place',
    '{0} Orte': '{0} places',
    'Wo die Familie lebte – nach Gebiet geordnet, mit der Zahl der Personen je Ort.': 'Where the family lived – grouped by region, with the number of people at each place.',
    'Die Orte können nicht angezeigt werden ({0}).': 'The places cannot be shown ({0}).',

    // Bilder
    'Datei': 'File',
    'Bilder und Dokumente des Stammbaums, mit den Personen, zu denen sie gehören.': 'Pictures and documents from the family tree, with the people they belong to.',
    'Für Besucher sind keine Bilder freigegeben.': 'No pictures have been made available to visitors.',
    'Weitere Bilder zeigen': 'Show more pictures',
    'Die Bilder können nicht angezeigt werden ({0}).': 'The pictures cannot be shown ({0}).',

    // Bild (Arten von Medien: Wortlaut wie in webtrees)
    'Bild': 'Picture',
    'Alle Bilder': 'All pictures',
    'Auf dem Bild': 'In this picture',
    'Familien': 'Families',
    'Tonaufnahme': 'Audio', 'Buch': 'Book', 'Karte': 'Card', 'Urkunde': 'Certificate', 'Wappen': 'Coat of arms', 'Dokument': 'Document',
    'Elektronisch': 'Electronic', 'Mikrofiche': 'Microfiche', 'Mikrofilm': 'Microfilm', 'Zeitschrift': 'Magazine', 'Manuskript': 'Manuscript',
    'Landkarte': 'Map', 'Zeitung': 'Newspaper', 'Foto': 'Photo', 'Grabstein': 'Tombstone', 'Video': 'Video', 'Gemälde': 'Painting', 'Andere': 'Other',
    'Dieses Bild kann nicht angezeigt werden ({0}).': 'This picture cannot be shown ({0}).',

    // Quellen
    'Alle Quellen': 'All sources',
    'Woher die Angaben stammen': 'Where the information comes from',
    'Eine Quelle, mit der Zahl der Einträge, die sie belegt.': 'One source, with the number of records it supports.',
    '{0} Quellen, mit der Zahl der Einträge, die sie belegen.': '{0} sources, with the number of records they support.',
    'Für Besucher sind keine Quellen freigegeben.': 'No sources have been made available to visitors.',
    'Titel, Verfasser oder Archiv eingeben': 'Enter a title, author or repository',
    'ein Eintrag': 'one record',
    '{0} Einträge': '{0} records',
    'Die Quellen können nicht angezeigt werden ({0}).': 'The sources cannot be shown ({0}).',
    'Belegt einen Eintrag des Stammbaums.': 'Supports one record of the family tree.',
    'Belegt {0} Einträge des Stammbaums.': 'Supports {0} records of the family tree.',
    'Angaben zur Quelle': 'About this source',
    'Verfasser': 'Author',
    'Veröffentlichung': 'Publication',
    'Abkürzung': 'Abbreviation',
    'Archiv': 'Repository',
    'Wortlaut': 'Text',
    'Notizen': 'Notes',
    'Personen, die diese Quelle belegt': 'People this source supports',
    'Familien, die diese Quelle belegt': 'Families this source supports',
    'Es gibt weitere Personen; gezeigt werden die ersten {0}.': 'There are more people; the first {0} are shown.',
    'Es gibt weitere Familien; gezeigt werden die ersten {0}.': 'There are more families; the first {0} are shown.',
    'Diese Quelle kann nicht angezeigt werden ({0}).': 'This source cannot be shown ({0}).',

    // Suche
    'Suche': 'Search',
    'Suche nach „{0}“': 'Search for “{0}”',
    'Im Stammbaum suchen': 'Search the family tree',
    'Namen, Orte, Jahre, Berufe – alles, was an den Personen steht, und die Titel der Quellen.': 'Names, places, years, occupations – everything recorded for the people, and the titles of the sources.',
    'Suchwort eingeben': 'Enter a search term',
    'Suchwort': 'Search term',
    'Suchen': 'Search',
    'Bitte mindestens zwei Zeichen eingeben.': 'Please enter at least two characters.',
    'Nichts gefunden.': 'Nothing found.',
    'Personen ({0})': 'People ({0})',
    'Personen (die ersten {0})': 'People (the first {0})',
    'Quellen ({0})': 'Sources ({0})',
    'Weitere Personen zeigen': 'Show more people',
    'In allen Angaben suchen →': 'Search all data →',
    'Die Suche kann nicht angezeigt werden ({0}).': 'The search cannot be shown ({0}).',

    // Nachkommentafel
    'Nachkommen ansehen →': 'View descendants →',
    'Nachkommentafel': 'Descendant chart',
    'Nachkommen von {0}': 'Descendants of {0}',
    'Vorfahren': 'Ancestors',
    'Nachkommen': 'Descendants',
    'Enkel': 'Grandchildren',
    'Urenkel': 'Great-grandchildren',
    'Ururenkel': '2nd great-grandchildren',
    'Ein Nachkomme in {1} Generationen ist bekannt.': 'One descendant in {1} generations is known.',
    '{0} Nachkommen in {1} Generationen sind bekannt.': '{0} descendants in {1} generations are known.',
    'Keine Nachkommen bekannt.': 'No descendants known.',
    'Ein Klick auf eine Person öffnet den Steckbrief.': 'Click a person to open the profile.',
    'Kind von': 'Child of',
    'Verheiratet': 'Married',
    'Nachkommen von {0} zeigen': 'Show descendants of {0}',
    'Enkelkind': 'Grandchild', 'Urenkelkind': 'Great-grandchild', 'Ururenkelkind': '2nd great-grandchild',
    'Ehefrau von {0}': 'Wife of {0}', 'Ehemann von {0}': 'Husband of {0}', 'Verbunden mit {0}': 'Partner of {0}',
    'Die Nachkommentafel kann nicht angezeigt werden ({0}).': 'The descendant chart cannot be shown ({0}).',
  }};

  // f4wT('en') liefert t(schlüssel, werte …).
  window.f4wT = sprache => {
    const w = WORT[sprache] || {};
    return (s, ...a) => (w[s] ?? s).replace(/\{(\d)\}/g, (_, i) => a[i] ?? '');
  };
  window.f4wT.woerter = WORT;
  // Die festen Texte der Seite (Menü, „Lädt …“) stehen deutsch im HTML und werden hier übersetzt.
  window.f4wT.seite = (t, sprache) => {
    document.documentElement.lang = sprache;
    if (sprache === 'de') return;
    const nav = document.querySelector('.kopfleiste nav');
    if (nav) nav.setAttribute('aria-label', t(nav.getAttribute('aria-label') || ''));
    document.querySelectorAll('.kopfleiste nav a, main > .melde').forEach(e => { e.textContent = t(e.textContent.trim()); });
  };
})();

// Kartenkacheln: im Modul der Kartenanbieter, den der Verwalter in webtrees eingeschaltet hat (F4W.karte, null = keiner);
// in der Probe OpenStreetMap. Ohne Anbieter bleibt der Kartengrund leer, die Markierungen stehen trotzdem.
window.f4wKachel = (L, maxZoom) => {
  const k = window.F4W && 'karte' in window.F4W ? window.F4W.karte : {url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '© OpenStreetMap', maxZoom: 19};
  if (!k || !k.url) return L.layerGroup();
  return L.tileLayer(k.url, {...k, maxZoom: Math.min(maxZoom, k.maxZoom || maxZoom), referrerPolicy: 'strict-origin-when-cross-origin'});
};

// Antwort der Schnittstelle lesen. Die Schnittstelle schiebt einen Spitznamen in Anführungszeichen in den Namen
// (Friedrich "Fritz" Ilgner); webtrees zeigt den Namen ohne ihn und den Spitznamen für sich – hier ebenso.
window.f4wJson = async antwort => JSON.parse(await antwort.text(), function (k, v) {
  return k === 'name' && typeof v === 'string' && this && ('sex' in this || 'husband' in this || 'recordType' in this)
    ? v.replace(/(\S)\s+"[^"]*"(?=\s|$)/g, '$1') : v;
});

// Bausteine, die Personen- und Familienseite teilen: Notiz, Quellenangabe, Zusatzangaben und Beteiligte eines Ereignisses.
window.f4wTeile = (t, h, seite, zu) => {
  // Bild- und Quellenseite, wenn die Seite ihre Adressen mitgibt; sonst die Datei selbst und der Titel ohne Verweis.
  const zumBild = m => zu && m.xref ? zu('bild', {xref: m.xref}) : h(m.file);
  const text = n => typeof n === 'string' ? n : (n && n.text) || '';
  const notiz = n => text(n) ? `<p class="notiz">${h(text(n)).replace(/\n/g, '<br>')}</p>` : '';
  const QUAL = ['angenommen, geschätzt', 'fragwürdig, fraglich', 'abgeleitet, Sekundärquelle', 'sicher, Primärquelle'];   // Wortlaut wie in webtrees
  const ROLLE = {witness: 'Zeuge', godparent: 'Pate/Patin'};
  const namen = new Map();   // xref -> Name, damit bei zwei Verwandtschaften (Familienereignis) klar ist, zu wem
  // Quellenangabe: Wortlaut als Zitat, Bilder des Eintrags, Fundstelle, Datum des Eintrags, Datenqualität, Notizen.
  const quelle = q => {
    const medien = q.media || [], bilder = medien.filter(m => m.isImage);
    const bildHtml = bilder.map(m => `<a class="beleg" href="${zumBild(m)}" title="${h(m.title)}"><img src="${h(m.thumb)}" alt="${h(m.title)}" loading="lazy"></a>`).join('');
    const wortlaut = q.text ? `<blockquote>${bildHtml}<p>${h(q.text).replace(/\n/g, '<br>')}</p></blockquote>` : bildHtml ? `<div class="belege">${bildHtml}</div>` : '';
    const zusatz = [
      q.event && q.event.label ? t('Ereignis: {0}', h(q.event.label)) + (q.event.role ? ' (' + h(q.event.role) + ')' : '') : '',
      q.date && q.date.text ? t('Datum des Eintrags: {0}', h(q.date.text)) : '',
      q.quality != null && QUAL[q.quality] ? t('Datenqualität: {0}', t(QUAL[q.quality])) : '',
      medien.length ? t(medien.length === 1 ? 'Bild: {0}' : 'Bilder: {0}', medien.map(m => `<a href="${zumBild(m)}">${h(m.title)}</a>`).join(', ')) : '',
    ].filter(Boolean).join(' · ');
    return `<div class="quelle">${wortlaut}<p class="fund">${t('Quelle:')} ${zu && q.xref ? `<a href="${zu('quelle', {xref: q.xref})}">${h(q.title)}</a>` : h(q.title)}${q.page ? ', ' + h(q.page) : ''}${zusatz ? '<br>' + zusatz : ''}</p>${(q.notes || []).map(notiz).join('')}</div>`;
  };
  // Zusatzangaben eines Ereignisses: Todesursache, Alter, Behörde, Adresse …; Zeugen und Paten (verknüpft oder als Text).
  const zusatz = f => {
    const zeilen = [], notizen = [], quellen = [];
    const details = (f.details || []).filter(d => d.value && !/^(CONT|CONC)$/.test(d.tag));
    for (const d of details) zeilen.push(`${h(d.label && !d.label.includes(':') ? d.label : d.tag)}: ${h(d.value)}`);
    if (f.cause && !details.some(d => d.tag === 'CAUS')) zeilen.push(`${t('Todesursache')}: ${h(f.cause)}`);
    if (f.age && !details.some(d => d.tag === 'AGE')) zeilen.push(`${t('Alter')}: ${h(f.age)}`);
    if (f.address && !details.some(d => d.tag === 'ADDR')) zeilen.push(`${t('Adresse')}: ${h(typeof f.address === 'string' ? f.address : f.address.text || '')}`);
    for (const a of f.associates || []) {
      const dabei = a.private ? '' : (a.notes || []).map(text).filter(Boolean).map(n => ` (${h(n)})`).join('');   // Notiz zu genau diesem Beteiligten
      zeilen.push(`${h(a.label || a.role || t('Beteiligt'))}: ${a.private || !a.xref ? t('nicht öffentlich') : `<a href="${seite(a.xref)}">${h(a.name)}</a>`}${a.private ? '' : [a.age ? ' (' + t('{0} alt', h(a.age)) + ')' : '', ...(a.relationships || []).map(r => ' – ' + ((a.relationships || []).length > 1 && namen.get(r.xref) ? t('{0} von {1}', h(r.name), h(namen.get(r.xref))) : h(r.name)))].join('')}${dabei}`);
      if (!a.private) quellen.push(...(a.sources || []));
    }
    for (const a of f.freeAssociates || []) zeilen.push(`${h(ROLLE[a.role] ? t(ROLLE[a.role]) : a.role || t('Beteiligt'))}: ${h(a.text || a.name || '')}`);
    return {zeilen, notizen, quellen};
  };
  return {text, notiz, quelle, zusatz, kenne: (xref, name) => { if (xref && name) namen.set(xref, name); }};
};
