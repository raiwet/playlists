# Change notes: raiwet.ca/playlists




## December 17, 2026: hidden link to the import tool
- The wrench in the footer of the playlists page quietly links to the import
  tool (`data-wrench-link="import/"` on the footer in `index.html`).
## December 17, 2026: share button on the cover
- Each playlist page has a share button: a large circle in the day's colour
  in the middle of the cover, shown on hover (or after a tap on a phone).
  It replaces the Share button that was in the top navigation.
## December 17, 2026: tinted grey text
- The grey text (dates, song counts, artists, the import tool's hints) now
  uses the main site's `--text-muted`: grey with a tint of the day's colour,
  and easier to read than before (at least 4.5:1 contrast in every scheme).
## December 17, 2026 cleanup
- Each playlist's songs moved out of `playlists.js` into their own file,
  next to its cover: `library/annual/2025.js` and `library/annual/2025.jpg`.
  The `artwork/` folder is gone. `playlists.js` keeps the list of playlists
  (titles, links, dates, write-ups) and no longer needs `artwork` or
  `tracks` lines. A playlist's page loads only its own songs.
- The import tool now gives you the songs file to download plus the shorter
  `playlists.js` entry, and says where each goes (including when a playlist
  changes category or short name).
- The footer now comes from the main site (`footer.js` and `footer.css`),
  like the nav. It sits a little higher on desktop, matching the homepage.
- Each category now sorts its own covers: Annual newest first, the others
  A–Z (the `sort` setting in `categories`). The order in `playlists.js` no
  longer matters.
- Tidied: removed two unused icons, an unused CSS variable and a duplicate
  dark-mode block; the import tool's `style=""` attributes are now classes.

## December 16, 2026
- New Curated and Other categories. Category pills only appear once a
  playlist uses them.
- Back in its own repo (it was briefly a folder in the main site's repo).
- "Favourites" switch below the streaming buttons; the buttons light up in
  each service's colour on hover (Apple black/white, Spotify green, YouTube red).
- The import tool (raiwet.ca/playlists/import/) builds or updates a whole
  playlist: details, links, songs with tappable favourites, 800 × 800 artwork.
  It reads Apple Music, Exportify and YouTube Music / any CSV or JSON exports.
- Artwork sorted into `artwork/annual/`, `artwork/activities/`, `artwork/genres/`.
