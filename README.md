# family4webtrees

An additional view of a [webtrees](https://webtrees.net/) family tree for visitors: start page, index of names,
individual and family pages, ancestor chart with timeline, places and pictures – laid out for reading on a desktop
browser. German: [README.de.md](README.de.md).

**Demo:** <https://family.bgg-home.de/> (invented demo tree “Familie Falkenrath”, CC0)

| Start page | Individual page | Ancestor chart | Descendant chart |
|---|---|---|---|
| <img src="docs/img/start.png" alt="Start page" width="200"> | <img src="docs/img/person.png" alt="Individual page" width="200"> | <img src="docs/img/chart.png" alt="Ancestor chart" width="200"> | <img src="docs/img/descendants.png" alt="Descendant chart" width="200"> |

family4webtrees adds to webtrees and replaces nothing. Data, privacy rules, accounts and editing stay in webtrees;
every page links to the same record in webtrees' own view (“Classic view”). Visitors see exactly what webtrees
shows them without signing in – the module reads through
[api4webtrees](https://github.com/thobgg/api4webtrees) with the visitor's rights.

## Requirements

- webtrees 2.2 (tested with 2.2.6)
- the module [api4webtrees](https://github.com/thobgg/api4webtrees), version 1.34.0 or later, enabled for the trees
  you want to show

## Installation

1. Copy the folder `family4webtrees` into `modules_v4` of your webtrees installation (and `api4webtrees`, if it is
   not there yet).
2. In webtrees: Control panel → Modules → All modules – enable both.
3. The footer of webtrees now has a link “View for visitors”. The address has the form
   `…/module/_family4webtrees_/Start/<tree>`.

There is nothing to build and no separate server, database or configuration file.

## Settings

Control panel → Modules → family4webtrees:

- **Start page for visitors** (off by default): visitors who are not signed in and open the start page of
  webtrees are taken to this view. Signed-in users and all other addresses of webtrees are not affected; a
  visitor who chooses “Classic view” stays in webtrees for that session. If api4webtrees is switched off, nothing is
  redirected.

## What visitors see

- **Start:** the tree at a glance, name search, pictures, places on a map, anniversaries.
- **People:** index by surname with a filter for name or year.
- **Individual:** life as a timeline, family, places on a map, sources and notes.
- **Family:** both partners, events, children.
- **Charts:** ancestors over three to five generations, coloured by grandparent line, or as a timeline. The chart
  adapts itself to the window: names are abbreviated and details reduced before anything is cut off.
- **Descendants:** descendant chart over three to five generations, with spouses in the same box.
- **Places** and **Pictures;** each picture has its own page with the people it belongs to.
- **Sources:** a list of all sources, and a page for each source with its details, text, pictures and the people and
  families it supports.
- **Search:** people by all visible data (name, place, year, occupation), sources by title, author and repository.

The areas follow the settings of webtrees: People, Charts, Places and Pictures appear only if the corresponding
webtrees module (individual list, pedigree chart, place hierarchy, media list) is enabled and released for the
visitor; the same applies to the descendant chart, the source list and the search. Note that webtrees releases the
place hierarchy and the source list only to members by default; to show them to visitors, set their access level to
“Show to visitors” (Control panel → Modules → Lists).

Texts are in German and English, following the language webtrees chose for the visitor; a switch DE/EN is in the
header. Dates and names of events come from webtrees in the same language.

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
