// Adressen des Moduls: F4W.zu(seite, parameter) und F4W.api(aktion, parameter).
(() => {
  const F = window.F4W;
  const an = (u, p) => { const s = String(p); return s ? u + (u.includes('?') ? '&' : '?') + s : u; };
  F.api = (aktion, p) => {
    const [a, b] = aktion.split('/');
    return an((b ? F.apiBaum.replace('BAUMX', b) : F.apiOhne).replace('AKTIONX', a), new URLSearchParams(p || {}));
  };
  // Ein Bereich, den webtrees diesem Besucher nicht zeigt (F.seiten[seite] === null), wird nicht verlinkt.
  F.zu = (seite, p) => F.seiten[seite] === null ? '#gesperrt' : an(F.seiten[seite] || F.seiten.start, new URLSearchParams(p || {}));
  if (Object.values(F.seiten).includes(null)) document.head.insertAdjacentHTML('beforeend', '<style>a[href="#gesperrt"]{pointer-events:none;color:inherit;text-decoration:none;cursor:default}</style>');
})();
