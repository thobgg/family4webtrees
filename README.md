# family4webtrees

A modern interface for [webtrees](https://webtrees.net/): start page, index of names, individual and family pages,
charts, places, pictures, sources and search – laid out for a desktop browser. Editors can change events, names,
notes, relatives, godparents and witnesses, source citations, pictures and places, and moderators can review pending
changes. German:
[README.de.md](README.de.md).

**Demo:** <https://family.bgg-home.de/> (invented demo tree “Familie Falkenrath”, CC0)

| Start page | Individual page | Ancestor chart | Descendant chart | Fan chart |
|---|---|---|---|---|
| <img src="docs/img/start.png" alt="Start page" width="200"> | <img src="docs/img/person.png" alt="Individual page" width="200"> | <img src="docs/img/chart.png" alt="Ancestor chart" width="200"> | <img src="docs/img/descendants.png" alt="Descendant chart" width="200"> | <img src="docs/img/fan.png" alt="Fan chart" width="200"> |

| Map of the ancestors | Interactive tree | Editing |
|---|---|---|
| <img src="docs/img/map.png" alt="Map of the ancestors" width="320"> | <img src="docs/img/interactive.png" alt="Interactive tree" width="320"> | <img src="docs/img/edit.png" alt="Editing" width="320"> |

family4webtrees adds to webtrees and replaces nothing. Data, privacy rules and accounts stay in webtrees, and every
change is written by webtrees itself; every page links to the same record in webtrees' own view (“Classic view”).
Everyone sees exactly what webtrees shows them – visitors without signing in, members after signing in from the
header. The module reads through [api4webtrees](https://github.com/thobgg/api4webtrees) with the rights of the current
user.

## Requirements

- webtrees 2.2 (tested with 2.2.6, 2.2.7 and 2.2.8)
- the module [api4webtrees](https://github.com/thobgg/api4webtrees), version 1.43.0 or later, enabled for the trees
  you want to show (1.34.0 is the minimum; the areas marked below then stay hidden)

## Installation

1. Copy the folder `family4webtrees` into `modules_v4` of your webtrees installation (and `api4webtrees`, if it is
   not there yet).
2. In webtrees: Control panel → Modules → All modules – enable both.
3. The menu and the footer of webtrees now have “Modern view”. The address has the form
   `…/module/_family4webtrees_/Start/<tree>`.

There is nothing to build and no separate server, database or configuration file.

## Settings

Control panel → Modules → family4webtrees:

- **Start page** (off by default), in three levels. *Visitors only:* visitors who are not signed in and open the
  start page of webtrees are taken to this view. *Everyone:* signed-in users, too, are taken to this view from the
  start page, the page of a family tree and “My page” of webtrees, so also after signing in. The control panel and
  all other addresses of webtrees are not affected; who chooses “Classic view” stays in webtrees for that session.
  If api4webtrees is switched off, nothing is redirected.

If webtrees shows the user more than one family tree, “Change family tree” appears next to the title. If all family
trees require signing in, the start page (from level “Visitors only”) leads to the sign-in page of this view.

## What it shows

- **Start:** the tree at a glance, name search, pictures, places on a map, anniversaries; with api4webtrees 1.42.0 or
  later also the news and HTML blocks the administrator wrote in webtrees (as text); with 1.43.0 or later the block
  “Recent changes”, if it is on the tree's home page in webtrees, and a link to the frequently asked questions.
- **People:** index by surname with a filter for name or year.
- **Individual:** life as a timeline, family, places on a map, sources and notes; with api4webtrees 1.42.0 or later
  also the historical events and the stories of webtrees, if these modules are enabled there.
- **Family:** both partners, events, children.
- **Charts:** ancestors over three to five generations, coloured by grandparent line, as a compact chart, as a timeline
  or as a list with ahnentafel numbers (up to ten generations). The chart
  adapts itself to the window: names are abbreviated and details reduced before anything is cut off.
- **Descendants:** descendant chart over three to five generations, with spouses in the same box.
- **Hourglass:** descendants on the left, ancestors on the right, the individual in the middle; two to four
  generations in each direction.
- **Family book:** one sheet for the individual and for each descendant, with descendants on the left and ancestors
  on the right; two to five generations per sheet.
- **Interactive tree:** descendants and ancestors of an individual, also the parents of their spouses; the next
  generation is fetched with a click, the chart can be dragged and shown in full screen.
- **Relationships:** how two individuals are related by blood or by marriage – the name of the relationship and the
  path from one to the other, optionally only via common ancestors. With api4webtrees 1.41.0 or later also all
  possible relationships instead of only the closest.
- **Fan chart:** ancestors as a half, three-quarter or full circle over two to nine generations, coloured by
  grandparent line; a vector graphic, sharp at any size.
- **Places** and **Pictures;** each picture has its own page with the people it belongs to.
- **Sources:** a list of all sources, and a page for each source with its details, text, pictures and the people and
  families it supports.
- **Lifespans** and **timeline of events:** choose several individuals (search, “+ Family”) and see their lifetimes
  as bars or their events in chronological order.
- **Families:** a list of marriages and families with marriage, age at marriage and number of children, with a filter
  for name, place or year (needs api4webtrees 1.41.0 or later).
- **Notes:** a list of shared notes and a page for each note with its text and the individuals, families, sources and
  pictures it belongs to (needs api4webtrees 1.41.0 or later).
- **Calendar:** the anniversaries of a day or of a month and the events of a year, filtered by event, living
  individuals or sex (needs api4webtrees 1.41.0 or later).
- **Map of the ancestors:** places of birth of the ancestors on a map, coloured by generation (needs api4webtrees 1.42.0 or later).
- **Branches:** everyone with a surname, arranged by earliest ancestors and their descendants (needs api4webtrees 1.42.0 or later).
- **Reports:** the reports of webtrees with a form for their options; webtrees generates them as a page or PDF
  (needs api4webtrees 1.42.0 or later).
- **Statistics:** the family tree in numbers – individuals, events with their distribution by century, families and
  records (needs api4webtrees 1.41.0 or later); with 1.42.0 or later also first and last events, lifespans, the
  oldest, common names, age at marriage, children and common places.
- **Submitters** and **Stories:** lists as in webtrees, shown to those who may see them there (needs api4webtrees 1.42.0 or later).
- **Repositories:** a list of the repositories with the sources kept there (members only by default in webtrees);
  with api4webtrees 1.41.0 or later a page for each repository with address, contact details, notes and its sources.
- **Sign in:** a sign-in page in the same design; webtrees itself checks the credentials. Signed-in users see on
  every page what webtrees shows them (living individuals, for example). Account and password are still managed in
  webtrees.
- **Search:** people by all visible data (name, place, year, occupation), sources by title, author and repository;
  with api4webtrees 1.42.0 or later also families, repositories and shared notes, a phonetic search and an advanced
  search by single fields.

The areas follow the settings of webtrees: People, Charts, Places and Pictures appear only if the corresponding
webtrees module (individual list, pedigree chart, place hierarchy, media list) is enabled and released for the
visitor; the same applies to the descendant chart, the hourglass chart, the relationship chart, the fan chart, the source list
and the search. Note that webtrees releases the
place hierarchy and the source list only to members by default; to show them to visitors, set their access level to
“Show to visitors” (Control panel → Modules → Lists).

Texts are in German and English, following the language webtrees chose for the visitor; a switch DE/EN is in the
header. Dates and names of events come from webtrees in the same language.

## Editing

Whoever may edit a family tree in webtrees finds pencils on the individual and family pages: events and facts (add,
change, delete), name and sex, notes, and relatives (add a child, a spouse or a parent, link an existing individual,
remove someone from a family). Visitors and members see no difference. Changes are written by webtrees itself through
api4webtrees: its rights, its moderation of changes and its change log apply, and a change that waits for a moderator
is marked “awaiting review”.

Also there: source citations at an event (add, change, remove; a new title creates the source), pictures and files
(upload, unlink, choose the main image of an individual), and for moderators a page “Pending changes” where the
changes of each record are accepted or rejected. What exactly has changed in a record is shown by webtrees, the page
links there.

Further: godparents, witnesses and others at an event (link an individual or enter only a name), the order of
children, marriages, names and pictures, the crop of a picture that shows an individual (used as the portrait), and
on the page of a place its kind, GOV identifier, coordinates (also by a click on a map) and note, and renaming a place
or merging it into another one, with a preview of what will change. Changing the kind of an event (a baptism that is
really the birth, a burial that is really the death) needs api4webtrees 1.46.0 or later.

Signed-in members have “My page” (the name in the header leads there): messages, open research tasks, favourites – set
with the star on the page of an individual – and the display name. Editors add research tasks on the page of an
individual and tick them off. Managers of the tree can merge two individuals, with a preview, and undo a merge.

Whole records: editors add, change and delete sources and repositories, change title and type of a media object, add an
individual without relatives and delete an individual or a family. Members set their start person and collect
individuals and families in a clippings cart, which “My page” downloads as a GEDCOM file; ancestors and descendants
of an individual can be added there. Managers can edit the raw GEDCOM of an event. With api4webtrees 1.47.0 or later:
notes of sources and repositories, shared notes, linking an existing media object, merging sources and repositories,
and the raw GEDCOM of a whole record for managers.

## Privacy

Pages, scripts and the map library are served by your own webtrees. Map tiles come from the map provider that
is enabled in webtrees (Control panel → Modules → Map providers), as on webtrees' own maps; without a provider the
maps show markers on an empty background. The module sets no cookies of its own beyond the webtrees session and
contacts no other server.

## Search engines

Title, description and preview image of each page are in the server's answer. Each page names the corresponding
webtrees page as its canonical address, so nothing changes for a site that is already indexed.

## Licence

GPL-3.0, like api4webtrees. Includes [Leaflet](https://leafletjs.com/) 1.9.4 (BSD-2-Clause) and [d3-hierarchy](https://github.com/d3/d3-hierarchy) 3.1.2 (ISC).
