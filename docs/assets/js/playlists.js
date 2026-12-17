// ─────────────────────────────────────────────
// PLAYLISTS: the list of playlists on raiwet.ca/playlists
// ─────────────────────────────────────────────
// The playlists home page shows one category at a time (picked with the
// pills at the top), in the order listed below. Each playlist also gets its
// own page at raiwet.ca/playlists/?p=ID
//
// Each playlist's songs and cover live in its category's library folder,
// named after its id:
//   library/annual/2025.js    the songs
//   library/annual/2025.jpg   the cover (square, about 800 × 800 px)
//
//   id          short name used in the page address and the file names, e.g. "2026"
//   category    which pill it appears under: an id from `categories` below.
//               (Changing it means moving the playlist's two files to the
//               new category's folder.)
//   title       name shown under the cover and on the playlist page
//   updated     date the playlist last changed, as "YYYY-MM-DD"
//   links       the full playlist on each service (leave "" to hide a button)
//   favourites  optional: links to the shorter favourites playlists. When this
//               is here, the page shows a "Favourites" switch.
//   about       optional: a short write-up shown above the songs, written
//               between `backticks` so it can span lines. A blank line starts
//               a new paragraph. Leave it as `` to hide it.
//   artwork     optional: only for a cover that isn't ID.jpg, e.g. "2025.png"
//
// The quickest way to add or update a playlist is the import tool:
// raiwet.ca/playlists/import/ (see guides/playlists.md).
//
// Text goes in "double quotes", so apostrophes are fine (Don't Stop).
// If it contains a double quote, type \" instead. Every entry ends
// with a comma.

// The pills on the playlists home page, in order. The first one is shown
// when someone opens raiwet.ca/playlists. Rename them freely; the id is what
// each playlist's `category` refers to. `icon` is one of the icons listed at
// the top of assets/js/app.js (guides/playlists.md explains adding another).
//
// `sort` sets the order of the covers in that category, by title:
//   "newest"  highest number first (2026, 2025, 2024…), for years
//   "a-z"     alphabetical (numbers inside titles count as numbers)
//   "list"    the order the playlists are listed below
// So the order of the list below only matters for "list" categories.
const categories = [
	{ id: "annual",     name: "Annual",     icon: "calendar-days", sort: "newest" },
	{ id: "activities", name: "Activities", icon: "person-hiking", sort: "a-z" },
	{ id: "genres",     name: "Genres",     icon: "guitar",        sort: "a-z" },
	{ id: "curated",    name: "Curated",    icon: "sparkles",      sort: "a-z" },
	{ id: "other",      name: "Other",      icon: "shapes",        sort: "a-z" },
];
// A category only shows up as a pill once it has at least one playlist.

const playlists = [
	{
		id: "2026",
		category: "annual",
		title: "2026",
		updated: "2026-12-01",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		favourites: {
			apple: "",
			spotify: "",
			youtube: "",
		},
		about: ``,
	},
	{
		id: "2025",
		category: "annual",
		title: "2025",
		updated: "2026-12-16",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		favourites: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		about: `This is an example of the optional write-up. Use it to say what the year sounded like, or leave it empty to hide this section.

A blank line starts a new paragraph.`,
	},
	{
		id: "2024",
		category: "annual",
		title: "2024",
		updated: "2024-12-01",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		favourites: {
			apple: "",
			spotify: "",
			youtube: "",
		},
		about: ``,
	},
	{
		id: "2023",
		category: "annual",
		title: "2023",
		updated: "2023-12-01",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		about: ``,
	},
	{
		id: "road-trip",
		category: "activities",
		title: "Road Trip",
		updated: "2026-11-15",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		about: ``,
	},
	{
		id: "focus",
		category: "activities",
		title: "Focus",
		updated: "2026-11-15",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		about: ``,
	},
	{
		id: "workout",
		category: "activities",
		title: "Workout",
		updated: "2026-11-15",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		about: ``,
	},
	{
		id: "indie-rock",
		category: "genres",
		title: "Indie Rock",
		updated: "2026-11-15",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		about: ``,
	},
	{
		id: "jazz",
		category: "genres",
		title: "Jazz",
		updated: "2026-11-15",
		links: {
			apple: "https://music.apple.com/",
			spotify: "https://open.spotify.com/",
			youtube: "https://music.youtube.com/",
		},
		about: ``,
	},
];
