# raiwet.ca/playlists

A grid of playlist covers, plus a page for each playlist with links to each
music service, an optional "Favourites" switch and a numbered song list. It
uses raiwet.ca's daily colour scheme, so it always matches the homepage and
resume.

The website is the `docs/` folder (the only folder GitHub publishes), so file
paths below, like `assets/js/playlists.js`, are inside `docs/`. This guide is
in `guides/`, which isn't published.

It borrows shared files from the main site (colours, nav, footer and tab icon,
loaded from raiwet.ca/assets/). When a change touches both repos, upload the
main site first.

## Files

| File | What it is |
|---|---|
| `assets/js/playlists.js` | **The list of playlists**: categories, then each playlist's title, links, date and write-up |
| `library/<category>/<id>.js` | **Each playlist's songs**, e.g. `library/annual/2025.js` |
| `library/<category>/<id>.jpg` | Each playlist's cover, next to its songs (square, about 800 × 800 px) |
| `import/index.html` | The import tool (raiwet.ca/playlists/import/): builds or updates a playlist |
| `assets/js/app.js` | Builds the pages from the files above (no need to edit) |
| `assets/css/main.css` | The look |
| `index.html` | The page itself |

So a playlist is three things: its entry in `playlists.js`, and two files in
its category's `library` folder, named after its `id`. The grid only loads
`playlists.js` and the covers; a playlist's page also loads its songs file.

Addresses:
- raiwet.ca/playlists shows the grid, opening on the first category.
- raiwet.ca/playlists/?c=activities opens on Activities.
- raiwet.ca/playlists/?p=2026 shows the 2026 playlist.
- raiwet.ca/playlists/?p=2026&favourites opens straight to its favourites.

## Adding or updating a playlist: the import tool

raiwet.ca/playlists/import/ builds everything for you. A shortcut: click the
wrench in the footer of the playlists page.

1. **New or existing:** pick "A new playlist", or choose one of yours to
   update. An existing one comes in with its details, links, songs and
   favourites.
2. **Details:** name, category, date and an optional write-up. The short name
   (the `id`, used in the address and file names) is made from the name;
   change it if you like.
3. **Links:** paste each service's link. Tick "It has a favourites playlist"
   to add those links and show the "Favourites" switch.
4. **Songs:** export the playlist and load or drop the file on the left:
   - **Apple Music on a Mac:** File → Library → Export Playlist…
   - **Apple Music on Windows:** export with SongShift as JSON.
   - **Spotify:** export it as a CSV with a free tool like Exportify.
   - **YouTube Music:** export it as a CSV or JSON with a tool such as the
     free *YTM Playlist Exporter* browser add-on, PlaylistGo, Soundiiz or
     Free Your Music. Google Takeout's playlist files won't work: they only
     contain video IDs, not song names.
   - **Anything else:** any CSV or JSON with a title column and an artist
     column, or lines like `Song title - Artist`.

   Load the favourites playlist on the right if there is one, then click
   **Import songs**. In the list you can:
   - tap a heart to mark or unmark a favourite;
   - drag the ⋮⋮ handle to reorder (Shift-click or Ctrl-click to move
     several at once, or Alt + ↑/↓);
   - remove songs with × or Delete, with Undo for 8 seconds.

   When updating, favourites you'd already marked are kept, new songs are
   labelled "new" and removed ones are listed.
5. **Artwork:** choose any image. It's cropped to a square and resized to
   800 × 800. Click **Download artwork** and save it where the tool says,
   e.g. `library/activities/road-trip.jpg`. When updating, skip this to keep
   the current cover.
6. **Result:** two pieces.
   1. **The songs file:** click **Download** and save it in the folder the
      tool names (for an update, it replaces the old file).
   2. **The entry in playlists.js:** click **Copy**. For a new playlist, paste
      it anywhere inside `const playlists = [ … ];` (each category sorts
      itself; see Categories below). For an existing one, replace its whole block (from its `{` to
      its `},`). Do this even when only the songs changed: it holds the date.

Then upload the changed files to GitHub. The site updates in a minute or two.

If you change an existing playlist's category or short name, its files have
to move. The tool tells you exactly which to save where and which to delete.

Everything runs in your browser; nothing is uploaded anywhere.

## By hand

- **Songs:** each line in a songs file is `["Song title", "Artist"],`, or
  `["Song title", "Artist", "fav"],` for a song that's also on the favourites
  playlist. Songs show in the order listed.
- **Details:** each playlist's block in `playlists.js` explains its lines at
  the top of the file. Their order in the file doesn't matter (see below).
- **A .png cover:** add `artwork: "2025.png",` to the playlist's block.
  Without that line, the cover is `<id>.jpg`.

## Categories

Annual, Activities, Genres, Curated (✨) and Other (shapes) are the
`categories` list at the top of `playlists.js`, where you can rename, reorder
or add one. A category's pill only appears once at least one playlist uses it.

Each category sorts its own covers, by title, with its `sort` setting:
- `"newest"`: highest number first (2026, 2025, 2024…). Annual uses this, so
  older years can be added anywhere and still land in order.
- `"a-z"`: alphabetical, with numbers counted as numbers (so "90s Rock"
  comes before "Ambient", and "Mix 2" before "Mix 10"). The other categories
  use this.
- `"list"`: the order they're listed in `playlists.js`, for hand-picked order.

Each category has an icon from the `icons` list at the top of
`assets/js/app.js`. To use a different one, get its SVG as described in
raiwet.ca's `guides/icons.md`, add it to that list as `'name': '<svg …>…</svg>',`,
then put that name in the category's `icon`.

A new category's `library` folder is created when you upload its first
playlist's files into it.

## The optional write-up

Each playlist has an `about` line. Leave it as `` about: ``,`` `` (empty
backticks) to hide the section, or write between the backticks:

    about: `What this year sounded like…

    A blank line starts a new paragraph.`,

## Keeping Apple Music, Spotify and YouTube Music in sync

The simplest routine:

1. **Pick one home service**, probably Apple Music, and only ever edit your
   playlists there.
2. **Let a sync service mirror them to Spotify and YouTube Music**:
   Soundiiz, TuneMyMusic or SongShift. Each needs one sync per playlist per
   destination. Only the current year's two playlists (full and favourites)
   usually change, so that's four syncs. Older years can be copied once and
   left alone.
3. **Update the website** with the import tool whenever you've made changes,
   or once a month.

Check each playlist after its first sync. Matching isn't perfect, and the
odd song can end up as a different version or go missing.

## Notes
- Each playlist page has a share button in the middle of its cover. It
  appears when you hover over the cover (on a phone, tap the cover first)
  and shares the playlist as it is: with Favourites on, it shares those.
- The footer shows on the grid only, not on individual playlists. It's the
  main site's (`/assets/js/footer.js` and `/assets/css/footer.css`).
- The YouTube Music button uses the real YouTube Music logo, from Simple Icons
  (simpleicons.org, free to use, CC0).
- In light mode, the pills' text is a darker shade of the day's colour, matching
  the top navigation (set in `assets/css/main.css` under "Pill buttons").
