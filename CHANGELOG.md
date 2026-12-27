# Changelog

## 0.12.1 – 2026-12-27
- Fix: family trees that are not enabled in api4webtrees no longer appear in “Change family tree”, in the menu and
  footer of webtrees, or as a target of the start page.

## 0.12.0 – 2026-12-27
Living in the modern view.
- Change family tree: next to the title, as soon as webtrees shows the user more than one tree.
- Setting “Start page” in three levels: off, visitors only, everyone. With “everyone”, signed-in users are taken to
  the modern view from the start page, the page of a tree and “My page” of webtrees, so also after signing in.
  “Classic view” still keeps the session in webtrees; the control panel is never redirected.
- Sites where every tree requires signing in: the start page leads to a sign-in page of this view instead of the one
  of webtrees.
- “Control panel” in the header for administrators and managers; “Modern view” in the menu of webtrees.
- Tested with webtrees 2.2.7 and 2.2.8.
- Known limit: an address of the modern view for a tree that webtrees does not show the visitor is turned away by
  webtrees itself and leads to the start page, as with its own pages.

## 0.11.0 – 2026-12-15
What api4webtrees 1.47.0 added. With an older api4webtrees these parts stay hidden.
- Notes of a source and of a repository: add, change and remove each note on its page.
- Shared notes: add one on the list of notes; on its page change the text or delete it. “+ Shared note” attaches an
  existing shared note to an individual, a family, a source or a repository.
- “+ Link existing media object” at individuals, families and sources: search the media objects of the tree by title
  or file name and link one, instead of uploading the file again.
- Merge: also two sources or two repositories, with the same preview and undo as for individuals.
- Raw GEDCOM of a whole record for managers: “Edit the raw GEDCOM” on the pages of an individual, family, source,
  repository and shared note. Offered only where webtrees shows the manager the GEDCOM text.
- The portrait in the header of an individual is loaded in 400 instead of 200 pixels.

## 0.10.1 – 2026-12-15
- Raw GEDCOM of an event: managers of a tree get “Edit the raw GEDCOM” in the form of an event, on the pages of an
  individual and of a family. Offered only where webtrees shows the manager the GEDCOM text (administrators, or the
  tree preference that allows it). One event at a time; links to families and media objects cannot be changed there.
- Clippings cart on “My page”: “+ ancestors” (up to 12 generations) and “+ descendants” (with spouses, up to 10
  generations) next to each individual. A long cart scrolls.

## 0.10.0 – 2026-12-15
Whole records, and more for members.
- Sources: add a source on the list of sources; on the page of a source change title, author, publication,
  abbreviation, repository, call number and text, or delete the source.
- Repositories: add one on the list; on its page change name, address, phone, e-mail and web address, or delete it.
- Media objects: change title and type on the page of a picture, or delete the media object.
- Individuals and families: add an individual without relatives on the list of individuals; delete an individual or a
  family at the bottom of its page. Deleting asks twice and removes the links to the record, as webtrees does.
- Research tasks also at families.
- For members, on the page of an individual: make it the own start person; add it to the clippings cart. Managers can
  also add it to the favourites of the tree and remove one there on “My page”.
- Clippings cart on “My page”: the individuals and families collected, downloaded as a GEDCOM file or, with media
  files, as GEDZIP, with the privacy level chosen. The families that link the individuals and their sources, notes and
  media objects are added, as in webtrees. The cart is kept in the browser.
- The buttons for members in the header of an individual were hard to read on the dark background.
- Known limits: the notes of a source or repository are changed in webtrees; the cart has no “add ancestors” or “add
  descendants”; a media object for a file that already lies in the media folder is created in webtrees.

## 0.9.0 – 2026-12-15
Tools and a page of one's own.
- “My page” for signed-in members, reached through the name in the header: the inbox of webtrees (read, write to
  another member, reply, delete), the open research tasks of the tree, the own favourites and those of the tree, and the
  display name of the account. Password, e-mail and language stay with “My account” in webtrees; the page links there.
- Favourites: a star on the page of an individual adds it to “My page” or removes it. They are webtrees' own
  favourites, the same as in the block “My favourites”.
- Research tasks: on the page of an individual, editors add a task, change it, or tick it off as done. As in webtrees,
  a task that is done is deleted.
- Merge individuals, for managers of the tree as in webtrees: choose two individuals by name or identifier, a preview
  shows the facts of both and which ones are kept, what will point to the remaining individual, and relatives that are
  probably duplicates as well. A list shows the merges so far; a merge can be undone as long as none of its records
  was changed since.
- Known limits: a message goes out the way its recipient chose in webtrees (internally, by e-mail or both), so members
  who switched contact off cannot be written to; research tasks can be added at individuals here, at families in
  webtrees.
- Edit forms in English: “Title” was shown in German.

## 0.8.0 – 2026-12-14
Editing, third part: working on the record.
- Godparents, witnesses and others at an event: the form of an event lists them; link an existing individual (as
  godparent, witness or another relationship) or enter only a name, and remove one. People the editor may not fully
  see stay untouched; then the list is only shown, and changed in webtrees.
- Order: children of a family, marriages, names and pictures of an individual, pictures of a family – moved up and
  down in a small window, like the “Re-order” pages of webtrees.
- Crop of a picture: the part of a photo that shows an individual, chosen with a frame (mouse or keyboard). The page of
  the individual shows this portrait at the top when the main picture has a crop.
- Kind of an event: birth, christening and baptism; death, burial and cremation; marriage, engagement and marriage
  banns can be changed into each other – date, place, sources and everything else stay. Needs api4webtrees 1.46.0 or
  later; events with a type of their own (for example a church wedding) keep their kind.
- Places: on the page of a place, its kind, GOV identifier, coordinates (also by a click on a map) and note, kept in
  the place record of the tree (GEDCOM-L `_LOC`, created when missing); rename a place or merge it into another one,
  with a preview of how many events and records change.
- Known limits: the order lists only what the editor sees, and webtrees puts hidden entries at the end; the note of a
  place can be changed here only when it has at most one; the portrait at the top of an individual is the 200-pixel
  image of api4webtrees.
- Pages of families and individuals: the next heading no longer sticks to the buttons below the pictures.

## 0.7.2 – 2026-12-14
- Faster on slow servers: the start page, the individual page, the list of individuals and the list of places now
  request their data at the same time instead of one after the other. The start page waited for up to seven requests
  in a row before, the individual page for four.

## 0.7.1 – 2026-12-13
- Individual and family pages: a picture with a long note (for example who stands where in a group photo) now uses
  the full width, picture on the left and note on the right, instead of a narrow column.
- Ancestor chart: a generation in which nobody is known no longer shows an empty column with a heading.
- README: the introduction describes the editing of 0.7.0.

## 0.7.0 – 2026-12-13
Editing, second part: source citations, pictures and the review of pending changes.
- Source citations at an event: the form of an event lists its citations; add, change or remove one (source, citation
  details, quality, text). Sources are suggested from the tree while typing; a title that does not exist yet creates
  the source. Citations at the record itself, and notes or pictures of a citation, are still edited in webtrees.
- Pictures and files of an individual or a family: upload a file with title and type, unlink one (the media object and
  its file stay), and make a picture the main image of an individual. Uploading is offered only to those who may
  upload in webtrees. The crop of a portrait is still set in webtrees.
- Pending changes: moderators get a page “Pending changes” with the records that wait for review – accept or reject
  per record, or accept all – and a pointer to it on the start page. What exactly has changed is shown by webtrees;
  the page links there.
- Known limit: if an event has a citation of a source that the editor may not see, changing or removing a later
  citation of the same event can hit the wrong one. Such trees should keep editing citations in webtrees for now.

## 0.6.1 – 2026-12-13
- Timeline of events and events of a family: a period (“from 1991 to 2000”) is now labelled with the year it begins
  in, not with the middle of the period – the list was already ordered by the beginning, so the years seemed to jump
  back. An imprecise entry from the year of birth no longer stands before the birth of the same individual.

## 0.6.0 – 2026-12-12
Editing, first part. Whoever may edit a family tree in webtrees now finds pencils on the individual and family
pages; visitors and members see the pages as before. Everything is written through api4webtrees, so the rights,
the moderation of changes and the change log of webtrees apply; a change that waits for a moderator is marked
“awaiting review”.
- Events and facts of an individual and of a family: add, change, delete (type, value, date, place, note). Dates may
  be typed the usual way (`12.3.1865`, `um 1865`, `zwischen 1860 und 1865`) or in GEDCOM form; webtrees checks them.
  Places are suggested while typing. Editors also see occupation, religion and nationality in the timeline, where they
  can be changed.
- Name and sex of an individual. A name with further parts (title, prefix, nickname) is left to the form of webtrees.
- Notes on an individual and on a family (shared notes are left alone).
- Relatives: add a child, a spouse, a father or a mother, as a new individual or by linking an existing one; on the
  family page remove an individual from the family (the individual stays) and add a child.
Not yet in this version: source citations, pictures, accepting or rejecting pending changes, re-ordering, and adding
a missing spouse to an existing family – these stay with webtrees for now.

Reading, with api4webtrees 1.43.0 or later:
- Start page: the block “Recent changes”, if the administrator has put it on the tree's home page in webtrees – with
  the period, the order and the columns set there.
- Frequently asked questions: a page with the entries of the FAQ module of webtrees, linked from the start page.

## 0.5.0 – 2026-12-11
Family book: for an individual and each of their descendants one sheet “Family of …” with descendants on the left and
ancestors on the right, two to five generations per sheet (follows the family book of webtrees). The sheets load
their ancestors as they come into view. Linked from the other charts.
Interactive tree: descendants on the left, ancestors on the right, also the parents of the spouses of the root
individual (follows the interactive tree of webtrees). At the edges a click fetches the next generation, branches can
be collapsed; the chart can be dragged, shown compact and in full screen.
Statistics, second part (with api4webtrees 1.42.0 or later): first and last events, lifespan on average and by century,
the oldest individuals, the most common given names, age at marriage, age of parents, children per family by century,
the largest families, age gaps between siblings, media by type, individuals and families with sources and the most
common places of birth, death and marriage (follows the statistics of webtrees).
Search (with api4webtrees 1.42.0 or later): the general search also finds families, repositories, shared notes and
location records; new phonetic search by given name, surname and place (Russell or Daitch-Mokotoff) and advanced
search by single fields, also those of the parents, with the comparisons of webtrees (follows the search pages of
webtrees).
Individual page (with api4webtrees 1.42.0 or later): historical events of webtrees appear in the life story between
the own events and can be hidden; new section "Stories" with the stories written for the individual in webtrees
(text only). Both appear only when the corresponding modules are enabled in webtrees.
Reports (with api4webtrees 1.42.0 or later): new page with the reports webtrees offers to the user and a form for
their options; the report itself is generated by webtrees, as a page or as a PDF. Links on the start page and on the
individual page.
Branches (with api4webtrees 1.42.0 or later): everyone with a surname, arranged by their earliest ancestors and
their descendants, with spouses and year of marriage; optionally including surnames that sound alike (follows the
branches list of webtrees). Link on the individuals page.
Start page (with api4webtrees 1.42.0 or later): news and HTML blocks written by the administrator in webtrees
(text only).
Submitters (with api4webtrees 1.42.0 or later): list and page of a submitter with contact details and the linked
individuals and families; visible to those who may see submitters in webtrees. Link on the repositories page.
Places: places with a location record show its type and GOV id (with api4webtrees 1.42.0 or later).
Map of the ancestors (with api4webtrees 1.42.0 or later): places of birth of the ancestors on a map, one colour per
generation, lines from child to parents, with a list beside it (follows the pedigree map of webtrees). Link in the
view bar of the pedigree.
Stories (with api4webtrees 1.42.0 or later): list of all stories with a link to the individual. Link on the start
page.
Individual page: a shared note attached to an event links to its page (with api4webtrees 1.42.0 or later).
Families: in large family trees the page first shows the surnames; the families of a surname are loaded on click.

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
