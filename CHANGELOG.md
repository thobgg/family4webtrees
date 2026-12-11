# Changelog

## 0.4.0 – 2026-12-11
Sign in: a sign-in page in the design of the module and “Sign in” / name and “Sign out” in the header of every page;
webtrees itself checks the credentials, and after signing in the visitor returns to the page they came from. Signed-in
members see on all pages what webtrees shows them. Forgotten password and registration link to webtrees.
More to read: with api4webtrees 1.41.0 or later a list of families with marriage, age at marriage and number of
children, filtered while typing (follows the family list of webtrees); with api4webtrees 1.41.0 or later statistics of the family tree – individuals, events with their distribution by
century, families and records (a first part of the statistics of webtrees); with api4webtrees 1.41.0 or later a calendar with the anniversaries of a day or a month and the events of a year,
filtered by event, living individuals or sex (follows the calendar of webtrees); with api4webtrees 1.41.0 or later a list of
shared notes and a page for each note with its text and the individuals, families, sources and pictures it belongs
to (follows the note list of webtrees); a list of repositories with the sources kept in each (follows the repository list of webtrees) and,
with api4webtrees 1.41.0 or later, a page for each repository with address, contact details, notes and its sources;
the ancestors as a list with ahnentafel numbers over up to ten generations and as a compact chart of five generations
(both are views of the ancestor chart); lifespans and a timeline of events for several individuals chosen by search
or “+ Family” (they follow the lifespans and timeline charts of webtrees); the ten most common surnames on the start
page. The module now describes itself as a modern interface for webtrees, currently read-only; the link in the footer
of webtrees is called “Modern view”.
The register of names stays fast in large family trees: from 1,500 individuals it shows the surnames first and loads
the individuals of a name on click. Individual and family pages link to a shared note attached to the record. Fixed: the family page failed for a
family with pictures or files of its own.

## 0.3.0 – not released separately, part of 0.4.0
More charts. Hourglass chart: descendants on the left, ancestors on the right, the individual in the middle, two to
four generations in each direction, spouses in the same box, profile on click. It follows the setting of the
hourglass chart of webtrees.
Relationships: choose two individuals (search while typing, swap) and see how they are related by blood or by
marriage – the name of the relationship and the path between them, parents above their children, spouses and siblings
side by side; optionally only via common ancestors. It shows the closest relationships and, with api4webtrees 1.41.0
or later, on request all possible ones (up to 20 paths) and “elder brother”, “younger sister”, “twin sister” at the
line between siblings; it follows the settings of the relationship chart of webtrees. The profiles in the charts and
the individual page link to it.
Fan chart: ancestors as a half, three-quarter or full circle over two to nine generations, coloured by grandparent
line, names shortened before anything is cut off, profile on click. It follows the setting of the fan chart of
webtrees.
The charts link to each other. Individuals without any date no longer show “…–…”.
Needs api4webtrees 1.34.0 or later, as before.

## 0.2.0 – 2026-12-09
More to read: descendant chart (three to five generations, spouses in the same box, profile on click), a page
for each source and a list of all sources, a page for each picture with the people, families and sources it belongs
to, and a search page that follows the typing and finds people by all visible data and sources by title, author and
repository. Individual, family and picture pages link to them.
Descendant chart, source list and search follow the settings of webtrees like the other areas. The layout of the
descendant chart uses d3-hierarchy 3.1.2 (ISC), included in the module. Needs api4webtrees 1.34.0 or later.

## 0.1.1 – 2026-12-08
First released version (0.1.0 was tagged but not released): an additional view of a webtrees family tree for visitors, read-only.
Start page, index of names, individual and family pages, ancestor chart with timeline, places and pictures, in
German and English. Needs webtrees 2.2 and api4webtrees 1.33.0 or later. The areas follow the settings of webtrees
(modules enabled and released for the visitor, map provider, contact person). An optional setting takes visitors who
are not signed in from the start page of webtrees to this view; it is off by default.
