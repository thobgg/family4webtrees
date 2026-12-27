# family4webtrees

Eine moderne Oberfläche für [webtrees](https://webtrees.net/): Startseite, Namensregister, Personen- und
Familienseiten, Tafeln, Orte, Bilder, Quellen und Suche – gestaltet für den PC-Browser. Bearbeiter können Ereignisse,
Namen, Notizen, Angehörige, Paten und Zeugen, Quellenangaben, Bilder und Orte ändern, Moderatoren vorgemerkte
Änderungen prüfen. English:
[README.md](README.md).

**Demo:** <https://family.bgg-home.de/> (erfundener Demo-Stammbaum „Familie Falkenrath“, CC0)

| Startseite | Personenseite | Ahnentafel | Nachkommentafel | Fächer |
|---|---|---|---|---|
| <img src="docs/img/start.png" alt="Startseite" width="200"> | <img src="docs/img/person.png" alt="Personenseite" width="200"> | <img src="docs/img/chart.png" alt="Ahnentafel" width="200"> | <img src="docs/img/descendants.png" alt="Nachkommentafel" width="200"> | <img src="docs/img/fan.png" alt="Fächer" width="200"> |

| Karte der Vorfahren | Interaktiver Baum | Bearbeiten |
|---|---|---|
| <img src="docs/img/map.png" alt="Karte der Vorfahren" width="320"> | <img src="docs/img/interactive.png" alt="Interaktiver Baum" width="320"> | <img src="docs/img/edit.png" alt="Bearbeiten" width="320"> |

family4webtrees ergänzt webtrees und ersetzt nichts. Daten, Datenschutz und Konten bleiben in webtrees, und jede
Änderung schreibt webtrees selbst; jede Seite verweist auf denselben Datensatz in der Ansicht von webtrees
(„Klassische Ansicht“). Jeder sieht genau das, was webtrees ihm zeigt – Besucher ohne Anmeldung, Mitglieder nach der
Anmeldung in der Kopfleiste. Das Modul liest über [api4webtrees](https://github.com/thobgg/api4webtrees) mit den
Rechten des jeweiligen Benutzers.

## Voraussetzungen

- webtrees 2.2 (geprüft mit 2.2.6, 2.2.7 und 2.2.8)
- das Modul [api4webtrees](https://github.com/thobgg/api4webtrees) ab Version 1.43.0, freigegeben für die
  Stammbäume, die gezeigt werden sollen (mindestens 1.34.0; die unten bezeichneten Bereiche bleiben dann verborgen)

## Installation

1. Den Ordner `family4webtrees` nach `modules_v4` der webtrees-Installation kopieren (und `api4webtrees`, falls noch
   nicht vorhanden).
2. In webtrees: Verwaltung → Module → Alle Module – beide einschalten.
3. Im Menü und in der Fußzeile von webtrees steht jetzt „Moderne Ansicht“. Die Adresse hat die Form
   `…/module/_family4webtrees_/Start/<Stammbaum>`.

Es gibt nichts zu bauen und keinen eigenen Server, keine Datenbank, keine Konfigurationsdatei.

## Einstellungen

Verwaltung → Module → family4webtrees:

- **Startseite** (ab Werk aus), in drei Stufen. *Nur Besucher:* Wer nicht angemeldet ist und die Startseite von
  webtrees aufruft, kommt auf diese Ansicht. *Alle:* Auch Angemeldete kommen von der Startseite, der Seite eines
  Stammbaums und „Meine Seite“ von webtrees auf diese Ansicht, also auch nach dem Anmelden. Die Verwaltung und alle
  anderen Adressen von webtrees sind nicht betroffen; wer „Klassische Ansicht“ wählt, bleibt für die Sitzung in
  webtrees. Ist api4webtrees abgeschaltet, wird nichts umgeleitet.

Zeigt webtrees dem Benutzer mehr als einen Stammbaum, steht neben dem Titel „Stammbaum wechseln“. Verlangen alle
Stammbäume eine Anmeldung, führt die Startseite (ab Stufe „Nur Besucher“) auf die Anmeldeseite dieser Ansicht.

## Was es zeigt

- **Start:** der Stammbaum im Überblick, Namenssuche, Bilder, Orte auf der Karte, Jahrestage;
  mit api4webtrees ab 1.42.0 auch die Neuigkeiten und HTML-Blöcke, die der Verwalter in webtrees geschrieben hat (als
  Text); ab 1.43.0 der Block „Letzte Änderungen“, wenn er in webtrees auf der Startseite des Baums steht, und ein
  Verweis auf die häufigen Fragen (FAQ).
- **Personen:** Register nach Familiennamen mit Filter für Name oder Jahr.
- **Person:** Lebenslauf als Zeitleiste, Familie, Orte auf der Karte, Quellen und Notizen;
  mit api4webtrees ab 1.42.0 auch die historischen Ereignisse und die Geschichten von webtrees, wenn diese Module
  dort eingeschaltet sind.
- **Familie:** beide Ehepartner, Ereignisse, Kinder.
- **Tafeln:** Vorfahren über drei bis fünf Generationen, farbig nach Großeltern-Linie, als kompakte Tafel, als
  Zeitachse oder als Liste mit Kekulé-Nummern (bis zehn Generationen). Die Tafel passt sich dem Fenster an: Namen
  werden abgekürzt und Angaben verringert, bevor etwas abgeschnitten wird.
- **Nachkommen:** Nachkommentafel über drei bis fünf Generationen, Ehepartner im selben Kasten.
- **Sanduhr:** Nachkommen links, Vorfahren rechts, die Person in der Mitte; zwei bis vier Generationen je Richtung.
- **Familienbuch:** ein Blatt für die Person und für jeden Nachkommen, mit Nachkommen links und Vorfahren rechts;
  zwei bis fünf Generationen je Blatt.
- **Interaktiver Baum:** Nachkommen und Vorfahren einer Person, auch die Eltern ihrer Ehepartner; die nächste
  Generation kommt per Klick dazu, die Tafel lässt sich verschieben und im Vollbild zeigen.
- **Beziehungen:** wie zwei Personen miteinander verwandt oder verschwägert sind – die Bezeichnung und der Weg von
  der einen zur anderen, auf Wunsch nur über gemeinsame Vorfahren. Mit api4webtrees ab 1.41.0 auch alle möglichen
  Beziehungen statt nur der nächsten.
- **Fächer:** Vorfahren als Halb-, Dreiviertel- oder Vollkreis über zwei bis neun Generationen, farbig nach
  Großeltern-Linie; als Vektorgrafik in jeder Größe scharf.
- **Lebensspannen** und **Zeitstrahl:** mehrere Personen wählen (Suche, „+ Familie“) und ihre Lebenszeiten als
  Balken oder ihre Ereignisse in zeitlicher Folge sehen.
- **Orte** und **Bilder;** jedes Bild hat eine eigene Seite mit den Personen, zu denen es gehört.
- **Quellen:** Liste aller Quellen und je Quelle eine Seite mit Angaben, Wortlaut, Bildern und den Personen und
  Familien, die sie belegt.
- **Familien:** Liste der Ehen und Familien mit Heirat, Alter bei der Heirat und Kinderzahl, mit Filter für Name,
  Ort oder Jahr (braucht api4webtrees ab 1.41.0).
- **Notizen:** Liste der gemeinsamen Notizen und je Notiz eine Seite mit Text und den Personen, Familien, Quellen und
  Bildern, bei denen sie steht (braucht api4webtrees ab 1.41.0).
- **Kalender:** die Jahrestage eines Tages oder eines Monats und die Ereignisse eines Jahres, mit Auswahl nach
  Ereignis, lebenden Personen oder Geschlecht (braucht api4webtrees ab 1.41.0).
- **Karte der Vorfahren:** Geburtsorte der Vorfahren auf einer Karte, je Generation eine Farbe (braucht api4webtrees ab 1.42.0).
- **Zweige:** alle Träger eines Familiennamens, geordnet nach Stammeltern und deren Nachkommen (braucht api4webtrees ab 1.42.0).
- **Berichte:** die Berichte von webtrees mit Formular für die Angaben; erzeugt werden sie von webtrees als Seite
  oder PDF (braucht api4webtrees ab 1.42.0).
- **Statistik:** der Stammbaum in Zahlen – Personen, Ereignisse mit Verteilung je Jahrhundert, Familien und
  Datensätze (braucht api4webtrees ab 1.41.0); ab 1.42.0 auch erste und letzte Ereignisse, Lebensalter, die
  Ältesten, häufige Namen, Heiratsalter, Kinder und häufige Orte.
- **Einsender** und **Geschichten:** Listen wie in webtrees, sichtbar für den, der sie dort sehen darf (braucht api4webtrees ab 1.42.0).
- **Archive:** Liste der Archive mit den Quellen, die dort liegen (in webtrees ab Werk nur für Mitglieder); mit
  api4webtrees ab 1.41.0 je Archiv eine Seite mit Anschrift, Kontakt, Notizen und seinen Quellen.
- **Anmelden:** Anmeldeseite im selben Aussehen; die Prüfung macht webtrees. Angemeldete sehen auf allen Seiten,
  was webtrees ihnen zeigt (zum Beispiel lebende Personen). Konto und Passwort werden weiter in webtrees verwaltet.
- **Suche:** Personen über alle sichtbaren Angaben (Name, Ort, Jahr, Beruf), Quellen nach Titel, Verfasser und Archiv;
  mit api4webtrees ab 1.42.0 auch Familien, Archive und gemeinsame Notizen, eine phonetische Suche und eine
  erweiterte Suche nach einzelnen Feldern.

Die Bereiche folgen den Einstellungen von webtrees: Personen, Tafeln, Orte und Bilder erscheinen nur, wenn das
entsprechende Modul von webtrees (Personenliste, Ahnentafel, Ortshierarchie, Medienliste) eingeschaltet und für den
Besucher freigegeben ist; dasselbe gilt für Nachkommentafel, Sanduhr, Beziehungen, Fächer, Quellenliste und Suche. Achtung: webtrees gibt die
Ortshierarchie und die Quellenliste ab Werk nur für Mitglieder frei; sollen Besucher sie sehen, die Zugriffsstufe auf
„sichtbar für Besucher“ stellen (Verwaltung → Module → Listen).

Die Texte sind deutsch und englisch und folgen der Sprache, die webtrees für den Besucher gewählt hat; in der
Kopfleiste steht ein Umschalter DE/EN. Datumsangaben und Ereignisnamen kommen in derselben Sprache aus webtrees.

## Bearbeiten

Wer einen Stammbaum in webtrees bearbeiten darf, findet auf den Personen- und Familienseiten Stifte: Ereignisse und
Merkmale (hinzufügen, ändern, löschen), Name und Geschlecht, Notizen und Angehörige (Kind, Ehepartner oder Elternteil
anlegen, eine vorhandene Person verknüpfen, jemanden aus einer Familie lösen). Besucher und Mitglieder sehen keinen
Unterschied. Geschrieben wird von webtrees selbst über api4webtrees: Rechte, Prüfung der Änderungen und
Änderungsprotokoll gelten wie dort, und eine Änderung, die auf einen Moderator wartet, trägt die Marke „wartet auf
Prüfung“.

Dazu kommen Quellenangaben an einem Ereignis (anlegen, ändern, entfernen; ein neuer Titel legt die Quelle an), Bilder
und Dateien (hochladen, lösen, Hauptbild einer Person wählen) und für Moderatoren die Seite „Offene Änderungen“, auf
der die Änderungen je Datensatz angenommen oder abgelehnt werden. Was sich an einem Datensatz im Einzelnen geändert
hat, zeigt webtrees; die Seite verweist dorthin.

Außerdem: Paten, Zeugen und andere Beteiligte an einem Ereignis (eine Person verknüpfen oder nur den Namen eintragen),
die Reihenfolge von Kindern, Ehen, Namen und Bildern, der Ausschnitt eines Bildes, der eine Person zeigt (er wird ihr
Porträt), und auf der Seite eines Ortes Art, GOV-Kennung, Koordinaten (auch per Klick in eine Karte) und Notiz sowie das
Umbenennen eines Ortes oder Zusammenführen mit einem anderen, mit Vorschau, was sich ändert. Die Art eines Ereignisses
ändern (eine Taufe, die eigentlich die Geburt ist, eine Bestattung statt Tod) braucht api4webtrees ab 1.46.0.

Angemeldete Mitglieder haben „Meine Seite“ (der Name in der Kopfleiste führt dorthin): Nachrichten, offene
Forschungsaufgaben, Favoriten – gesetzt mit dem Stern auf der Seite einer Person – und der Anzeigename. Bearbeiter
legen Forschungsaufgaben auf der Seite einer Person an und haken sie ab. Verwalter des Stammbaums können zwei Personen
zusammenführen, mit Vorschau, und ein Zusammenführen rückgängig machen.

Ganze Datensätze: Bearbeiter legen Quellen und Archive an, ändern und löschen sie, ändern Titel und Art eines Bildes,
legen eine Person ohne Angehörige an und löschen eine Person oder Familie. Mitglieder setzen ihre Startperson und
sammeln Personen und Familien in einer Sammelmappe, die „Meine Seite“ als GEDCOM-Datei herunterlädt; Vorfahren und
Nachkommen einer Person lassen sich dort dazunehmen. Verwalter können die GEDCOM-Rohdaten eines Ereignisses bearbeiten.
Mit api4webtrees ab 1.47.0: Notizen an Quellen und Archiven, gemeinsame Notizen, ein vorhandenes Bild verknüpfen,
Quellen und Archive zusammenführen und für Verwalter die GEDCOM-Rohdaten eines ganzen Datensatzes.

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
