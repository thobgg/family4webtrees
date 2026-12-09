# family4webtrees

Eine zusätzliche Ansicht eines [webtrees](https://webtrees.net/)-Stammbaums für Besucher: Startseite, Namensregister,
Personen- und Familienseiten, Ahnentafel mit Zeitachse, Orte und Bilder – gestaltet zum Lesen am PC-Browser.
English: [README.md](README.md).

**Demo:** <https://family.bgg-home.de/> (erfundener Demo-Stammbaum „Familie Falkenrath“, CC0)

| Startseite | Personenseite | Ahnentafel | Nachkommentafel |
|---|---|---|---|
| <img src="docs/img/start.png" alt="Startseite" width="200"> | <img src="docs/img/person.png" alt="Personenseite" width="200"> | <img src="docs/img/chart.png" alt="Ahnentafel" width="200"> | <img src="docs/img/descendants.png" alt="Nachkommentafel" width="200"> |

family4webtrees ergänzt webtrees und ersetzt nichts. Daten, Datenschutz, Konten und Bearbeitung bleiben in webtrees;
jede Seite verweist auf denselben Datensatz in der Ansicht von webtrees („Klassische Ansicht“). Besucher sehen genau
das, was webtrees ihnen ohne Anmeldung zeigt – das Modul liest über
[api4webtrees](https://github.com/thobgg/api4webtrees) mit den Rechten des Besuchers.

## Voraussetzungen

- webtrees 2.2 (geprüft mit 2.2.6)
- das Modul [api4webtrees](https://github.com/thobgg/api4webtrees) ab Version 1.34.0, freigegeben für die
  Stammbäume, die gezeigt werden sollen

## Installation

1. Den Ordner `family4webtrees` nach `modules_v4` der webtrees-Installation kopieren (und `api4webtrees`, falls noch
   nicht vorhanden).
2. In webtrees: Verwaltung → Module → Alle Module – beide einschalten.
3. In der Fußzeile von webtrees steht jetzt der Link „Ansicht für Besucher“. Die Adresse hat die Form
   `…/module/_family4webtrees_/Start/<Stammbaum>`.

Es gibt nichts zu bauen und keinen eigenen Server, keine Datenbank, keine Konfigurationsdatei.

## Einstellungen

Verwaltung → Module → family4webtrees:

- **Startseite für Besucher** (ab Werk aus): Wer nicht angemeldet ist und die Startseite von webtrees aufruft, kommt
  auf diese Ansicht. Angemeldete und alle anderen Adressen von webtrees sind nicht betroffen; wer „Klassische
  Ansicht“ wählt, bleibt für die Sitzung in webtrees. Ist api4webtrees abgeschaltet, wird nichts umgeleitet.

## Was Besucher sehen

- **Start:** der Stammbaum im Überblick, Namenssuche, Bilder, Orte auf der Karte, Jahrestage.
- **Personen:** Register nach Familiennamen mit Filter für Name oder Jahr.
- **Person:** Lebenslauf als Zeitleiste, Familie, Orte auf der Karte, Quellen und Notizen.
- **Familie:** beide Ehepartner, Ereignisse, Kinder.
- **Tafeln:** Vorfahren über drei bis fünf Generationen, farbig nach Großeltern-Linie, oder als Zeitachse. Die Tafel
  passt sich dem Fenster an: Namen werden abgekürzt und Angaben verringert, bevor etwas abgeschnitten wird.
- **Nachkommen:** Nachkommentafel über drei bis fünf Generationen, Ehepartner im selben Kasten.
- **Orte** und **Bilder;** jedes Bild hat eine eigene Seite mit den Personen, zu denen es gehört.
- **Quellen:** Liste aller Quellen und je Quelle eine Seite mit Angaben, Wortlaut, Bildern und den Personen und
  Familien, die sie belegt.
- **Suche:** Personen über alle sichtbaren Angaben (Name, Ort, Jahr, Beruf), Quellen nach Titel, Verfasser und Archiv.

Die Bereiche folgen den Einstellungen von webtrees: Personen, Tafeln, Orte und Bilder erscheinen nur, wenn das
entsprechende Modul von webtrees (Personenliste, Ahnentafel, Ortshierarchie, Medienliste) eingeschaltet und für den
Besucher freigegeben ist; dasselbe gilt für Nachkommentafel, Quellenliste und Suche. Achtung: webtrees gibt die
Ortshierarchie und die Quellenliste ab Werk nur für Mitglieder frei; sollen Besucher sie sehen, die Zugriffsstufe auf
„sichtbar für Besucher“ stellen (Verwaltung → Module → Listen).

Die Texte sind deutsch und englisch und folgen der Sprache, die webtrees für den Besucher gewählt hat; in der
Kopfleiste steht ein Umschalter DE/EN. Datumsangaben und Ereignisnamen kommen in derselben Sprache aus webtrees.

## Datenschutz

Seiten, Skripte und die Kartenbibliothek liefert das eigene webtrees aus. Kartenkacheln kommen vom Kartenanbieter,
der in webtrees eingeschaltet ist (Verwaltung → Module → Kartenanbieter), wie bei den Karten von webtrees selbst;
ohne Anbieter zeigen die Karten nur die Markierungen auf leerem Grund. Das Modul setzt über die Sitzung von webtrees
hinaus keine eigenen Cookies und spricht keinen weiteren Server an.

## Suchmaschinen

Titel, Beschreibung und Vorschaubild jeder Seite stehen in der Antwort des Servers. Jede Seite nennt die
entsprechende Seite von webtrees als maßgebliche Adresse, für eine bereits erfasste Website ändert sich also nichts.

## Lizenz

GPL-3.0, wie api4webtrees. Enthält [Leaflet](https://leafletjs.com/) 1.9.4 (BSD-2-Clause) und [d3-hierarchy](https://github.com/d3/d3-hierarchy) 3.1.2 (ISC).
