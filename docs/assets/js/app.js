// Builds the playlists pages from assets/js/playlists.js and the songs files
// in library/. No need to edit this file: update those instead.
//
//   raiwet.ca/playlists/                     the artwork grid (first category)
//   raiwet.ca/playlists/?c=activities        the artwork grid for one category
//   raiwet.ca/playlists/?p=2026              one playlist (complete list)
//   raiwet.ca/playlists/?p=2026&favourites   one playlist (favourites)

(function () {
	const icons = {
		'calendar-days': '<svg class="fa fa-calendar-days" viewBox="0 0 448 512" aria-hidden="true"><path d="M128 0Q142 0 151 9Q160 18 160 32V64H288V32Q288 18 297 9Q306 0 320 0Q334 0 343 9Q352 18 352 32V64H400Q420 65 434 78Q447 92 448 112V160H0V112Q1 92 14 78Q28 65 48 64H96V32Q96 18 105 9Q114 0 128 0ZM0 192H448V464Q447 484 434 498Q420 511 400 512H48Q28 511 14 498Q1 484 0 464V192ZM64 272V304Q65 319 80 320H112Q127 319 128 304V272Q127 257 112 256H80Q65 257 64 272ZM192 272V304Q193 319 208 320H240Q255 319 256 304V272Q255 257 240 256H208Q193 257 192 272ZM336 256Q321 257 320 272V304Q321 319 336 320H368Q383 319 384 304V272Q383 257 368 256H336ZM64 400V432Q65 447 80 448H112Q127 447 128 432V400Q127 385 112 384H80Q65 385 64 400ZM208 384Q193 385 192 400V432Q193 447 208 448H240Q255 447 256 432V400Q255 385 240 384H208ZM320 400V432Q321 447 336 448H368Q383 447 384 432V400Q383 385 368 384H336Q321 385 320 400Z"/></svg>',
		'person-hiking': '<svg class="fa fa-person-hiking" viewBox="0 0 384 512" aria-hidden="true"><path d="M192 48Q193 21 216 6Q240 -6 264 6Q287 21 288 48Q287 75 264 90Q240 102 216 90Q193 75 192 48ZM243 231 224 307 274 357Q288 371 288 391V480Q288 494 279 503Q270 512 256 512Q242 512 233 503Q224 494 224 480V397L150 323Q126 298 133 263L154 179Q161 153 182 140Q204 127 230 133Q260 140 277 165L305 208H336V184Q338 162 360 160Q382 162 384 184V240Q384 240 384 240Q384 240 384 240Q384 240 384 240Q384 240 384 240V488Q382 510 360 512Q338 510 336 488V272H297Q271 271 257 251L243 231ZM81 472 117 334Q122 340 127 346L169 388L143 488Q139 501 128 508Q117 514 104 511Q91 507 84 496Q78 485 81 472ZM137 126 101 267Q95 286 74 284L26 276Q16 274 10 266Q5 257 7 246L32 155Q40 128 61 112Q81 96 109 96H113Q125 96 132 105Q139 114 137 126Z"/></svg>',
		'sparkles': '<svg class="fa fa-sparkles" viewBox="0 0 512 512" aria-hidden="true"><path d="M328 85Q320 88 320 96Q320 104 328 107L384 128L405 185Q408 192 416 192Q424 192 427 185L448 128L505 107Q512 104 512 96Q512 88 505 85L448 64L427 8Q424 0 416 0Q408 0 405 8L384 64L328 85ZM205 73Q201 64 191 64Q181 64 176 73L123 187L9 240Q0 245 0 255Q0 265 9 269L123 322L176 436Q181 445 191 445Q200 445 205 436L258 322L372 269Q381 264 381 254Q381 245 372 240L258 187L205 73ZM384 384 328 405Q320 408 320 416Q320 424 328 427L384 448L405 505Q408 512 416 512Q424 512 427 505L448 448L505 427Q512 424 512 416Q512 408 505 405L448 384L427 328Q424 320 416 320Q408 320 405 328L384 384Z"/></svg>',
		'shapes': '<svg class="fa fa-shapes" viewBox="0 0 512 512" aria-hidden="true"><path d="M315 16Q306 1 288 0Q270 1 261 16L165 176Q156 192 164 208Q174 223 192 224H384Q402 223 412 208Q420 192 411 176L315 16ZM288 312V456Q288 473 300 484Q311 496 328 496H472Q489 496 500 484Q512 473 512 456V312Q512 295 500 284Q489 272 472 272H328Q311 272 300 284Q288 295 288 312ZM128 512Q163 512 192 495Q221 478 239 448Q256 418 256 384Q256 350 239 320Q221 290 192 273Q163 256 128 256Q93 256 64 273Q35 290 17 320Q0 350 0 384Q0 418 17 448Q35 478 64 495Q93 512 128 512Z"/></svg>',
		'guitar': '<svg class="fa fa-guitar" viewBox="0 0 512 512" aria-hidden="true"><path d="M465 7Q448 -7 431 7L383 55Q379 59 378 64L362 105L285 182Q250 160 214 160Q178 160 154 184Q137 201 132 223Q129 236 119 245Q109 254 96 255Q57 257 29 284Q-5 319 1 370Q6 421 48 465Q91 506 142 511Q193 517 228 483Q255 455 257 416Q258 403 267 393Q276 383 289 380Q311 375 328 358Q352 334 352 298Q352 262 330 227L407 150L448 134Q453 133 457 129L505 81Q519 64 505 47L465 7ZM208 256Q235 257 250 280Q262 304 250 328Q235 351 208 352Q181 351 166 328Q154 304 166 280Q181 257 208 256Z"/></svg>',
		// YouTube Music logo from Simple Icons (simpleicons.org, CC0)
		'youtube-music': '<svg class="fa fa-youtube-music" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/></svg>',
		"chevron-left": '<svg class="fa fa-chevron-left" viewBox="0 0 320 512" aria-hidden="true"><path d="M9 233Q0 243 0 256Q0 269 9 279L201 471Q211 480 224 480Q237 480 247 471Q256 461 256 448Q256 435 247 425L77 256L247 87Q256 77 256 64Q256 51 247 41Q237 32 224 32Q211 32 201 41L9 233Z"/></svg>',
		"share": '<svg class="fa fa-share" viewBox="0 0 512 512" aria-hidden="true"><path d="M307 35Q289 44 288 64V128H176Q101 130 52 180Q2 229 0 304Q1 360 22 397Q42 434 66 454Q90 473 100 478Q104 480 108 480Q126 478 128 460Q127 449 118 441Q111 434 104 420Q97 407 96 384Q97 343 124 316Q151 289 192 288H288V352Q289 372 307 381Q326 389 341 376L501 232Q512 222 512 208Q512 194 501 184L341 40Q326 27 307 35Z"/></svg>',
		"check": '<svg class="fa fa-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
		"heart": '<svg class="fa fa-heart" viewBox="0 0 512 512" aria-hidden="true"><path d="M48 300 228 469Q240 480 256 480Q272 480 284 469L464 300Q511 256 512 191V185Q511 131 478 93Q445 54 393 44Q358 39 325 49Q293 59 268 84L256 96L244 84Q219 59 187 49Q154 39 119 44Q67 54 34 93Q1 131 0 185V191Q1 256 48 300Z"/></svg>',
		"spotify": '<svg class="fa fa-spotify" viewBox="0 0 496 512" aria-hidden="true"><path d="M248 8Q179 9 123 42Q67 75 34 131Q1 187 0 256Q1 325 34 381Q67 437 123 470Q179 503 248 504Q317 503 373 470Q429 437 462 381Q495 325 496 256Q495 187 462 131Q429 75 373 42Q317 9 248 8ZM349 373Q343 373 338 369Q291 342 238 337Q185 333 131 345Q130 345 129 346Q123 347 119 347Q104 346 104 332Q105 317 117 315Q179 301 240 305Q300 310 354 341Q364 345 364 358Q362 372 349 373ZM376 307Q369 307 365 304Q364 303 363 303Q315 275 252 266Q188 257 125 274Q123 274 121 275Q117 276 113 276Q95 275 93 257Q93 241 109 236Q129 230 153 226Q176 223 207 223Q307 223 384 268Q395 275 395 288Q393 306 376 307ZM407 231Q400 231 394 227Q337 195 257 188Q178 180 113 198Q112 198 111 198Q106 200 100 200Q78 198 77 177Q79 156 94 153Q147 137 212 137Q267 137 321 149Q374 161 417 185Q429 191 430 208Q427 230 407 231Z"/></svg>',
		"itunes-note": '<svg class="fa fa-itunes-note" viewBox="0 0 384 512" aria-hidden="true"><path d="M382 388Q370 429 327 436Q309 440 293 439Q277 437 262 426Q244 410 244 389Q243 368 260 352Q271 341 289 336Q306 331 330 327Q333 326 336 326Q345 325 352 318Q352 318 352 318Q355 316 356 308Q357 300 357 266Q356 233 356 155Q357 139 339 143Q332 144 288 152Q245 161 202 169Q159 177 154 177Q154 178 154 178Q139 179 140 194Q140 276 140 323Q141 373 140 394Q140 416 140 422Q139 429 138 434Q131 461 108 473Q94 480 76 483Q57 486 44 484Q11 476 2 448Q-6 420 15 397Q27 386 44 381Q61 376 85 372Q89 372 92 371Q101 370 107 364Q111 359 112 330Q113 301 113 260Q113 220 112 180Q112 146 112 122Q112 98 113 94Q114 86 120 81Q128 75 133 75Q211 61 258 52Q324 39 345 36Q366 32 366 32Q383 32 384 50Q384 173 384 241Q384 312 384 342Q384 372 383 378Q383 385 382 388Z"/></svg>',
	};

	const services = [
		{ key: 'apple',   name: 'Apple Music',   icon: 'itunes-note' },     // hover colours: .service-apple etc. in main.css
		{ key: 'spotify', name: 'Spotify',       icon: 'spotify' },
		{ key: 'youtube', name: 'YouTube Music', icon: 'youtube-music' },
	];

	const app = document.getElementById('app');
	const params = new URLSearchParams(location.search);

	const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

	const longDate = iso => {
		const [y, m, d] = String(iso).split('-').map(Number);
		if (!y) return '';
		return new Date(y, (m || 1) - 1, d || 1).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
	};

	// Each playlist's files: library/CATEGORY/ID.js (songs) and ID.jpg (cover)
	const folder = p => `library/${encodeURIComponent(p.category)}/`;
	const cover = p => folder(p) + encodeURIComponent(p.artwork || p.id + '.jpg');

	// A songs file calls songs("ID", [...]) when it loads
	const loaded = {};
	window.songs = (id, list) => { loaded[id] = list; };
	const loadSongs = p => new Promise(resolve => {
		const script = document.createElement('script');
		script.src = folder(p) + encodeURIComponent(p.id) + '.js';
		script.onload = () => resolve(loaded[p.id] || null);
		script.onerror = () => resolve(null);
		document.head.appendChild(script);
	});

	// Sorting within a category, by title: "newest" (2026, 2025…), "a-z" or "list"
	const byTitle = (a, b) => String(a.title).localeCompare(String(b.title), 'en-CA', { numeric: true, sensitivity: 'base' });
	const sorted = (list, category) => {
		const how = ((typeof categories !== 'undefined' ? categories : []).find(c => c.id === category) || {}).sort;
		if (how === 'newest') return [...list].sort((a, b) => byTitle(b, a));
		if (how === 'a-z') return [...list].sort(byTitle);
		return list;
	};

	// Categories that have at least one playlist, in order. The first is the default.
	const usedCategories = (typeof categories !== 'undefined' ? categories : [])
		.filter(c => playlists.some(p => p.category === c.id));
	const firstCategory = usedCategories.length ? usedCategories[0].id : '';

	const playlist = playlists.find(p => p.id === params.get('p'));
	if (playlist) showPlaylist(playlist, params.has('favourites') && !!playlist.favourites);
	else showGrid();

	// ── The artwork grid, one category at a time ──
	function showGrid() {
		// Only categories that have at least one playlist get a pill
		const cats = usedCategories.length ? usedCategories : [{ id: '', name: '' }];
		const first = firstCategory;
		let current = cats.some(c => c.id === params.get('c')) ? params.get('c') : first;

		app.innerHTML = `
			<h1 class="page-title">Playlists</h1>
			${cats.length > 1 ? `<div class="toggle categories" role="group" aria-label="Category">
				${cats.map(c => `<button type="button" class="pill" data-category="${esc(c.id)}">${icons[c.icon] || ''}${esc(c.name)}</button>`).join('')}
			</div>` : ''}
			<div class="grid" id="grid"></div>`;

		const render = id => {
			current = id;
			const list = sorted(playlists.filter(p => !first || (p.category || first) === id), id);
			document.getElementById('grid').innerHTML = list.length ? list.map(p => `
				<a class="tile" href="?p=${encodeURIComponent(p.id)}">
					<span class="tile-art"><img src="${esc(cover(p))}" alt="" width="800" height="800" loading="lazy"></span>
					<span class="tile-name">${esc(p.title)}</span>
				</a>`).join('') : '<p class="empty">No playlists here yet.</p>';

			app.querySelectorAll('.categories .pill').forEach(b => {
				const on = b.dataset.category === id;
				b.classList.toggle('active', on);
				b.setAttribute('aria-pressed', on);
			});

			// Keep the choice in the address (the first category needs no ?c=)
			const url = new URL(location.href);
			id === first ? url.searchParams.delete('c') : url.searchParams.set('c', id);
			history.replaceState(null, '', url);
		};

		app.querySelectorAll('.categories .pill').forEach(b =>
			b.addEventListener('click', () => render(b.dataset.category)));
		render(current);
	}

	// ── One playlist ──
	async function showPlaylist(p, favourites) {
		document.body.classList.add('single-playlist');  // narrower, no footer
		document.title = `${p.title} • Playlists • Michael Raiwet`;

		const all = await loadSongs(p);
		const back = `<a class="pill back" href="./${p.category && p.category !== firstCategory ? '?c=' + encodeURIComponent(p.category) : ''}">${icons['chevron-left']}All playlists</a>`;
		if (!all) {
			app.innerHTML = `${back}<p class="empty">Sorry, the songs for this playlist couldn't be loaded.</p>`;
			return;
		}

		const about = String(p.about || '').trim();
		app.innerHTML = `
			${back}
			<section class="playlist-header">
				<div class="artwork-wrap" id="artwork-wrap">
					<img class="artwork" src="${esc(cover(p))}" alt="${esc(p.title)} playlist artwork" width="800" height="800">
					<button class="artwork-share" type="button" id="share" aria-label="Share this playlist" title="Share this playlist">${icons.share}</button>
				</div>
				<div class="playlist-info">
					<h1>${esc(p.title)}</h1>
					<ul class="dots meta" id="meta"></ul>
					<div class="services" id="services"></div>
					${p.favourites ? `
					<label class="switch">
						<input type="checkbox" role="switch" id="fav-switch">
						<span class="switch-track" aria-hidden="true"></span>
						<span class="switch-label">${icons.heart}Favourites</span>
					</label>` : ''}
				</div>
			</section>
			${about ? `<section class="about">${about.split(/\n\s*\n/).map(par => `<p>${esc(par.trim())}</p>`).join('')}</section>` : ''}
			<ol class="tracks" id="tracks"></ol>`;

		const render = fav => {
			const tracks = fav ? all.filter(t => t[2]) : all;
			const links = (fav ? p.favourites : p.links) || {};

			document.getElementById('meta').innerHTML =
				(p.updated ? `<li>Updated ${longDate(p.updated)}</li>` : '') +
				`<li>${tracks.length} ${tracks.length === 1 ? 'song' : 'songs'}</li>`;

			document.getElementById('services').innerHTML = services
				.filter(s => links[s.key])
				.map(s => `<a class="pill service-${s.key}" href="${esc(links[s.key])}" target="_blank" rel="noopener">${icons[s.icon]}${s.name}</a>`)
				.join('');

			document.getElementById('tracks').innerHTML = tracks.map(([title, artist, mark]) => `
				<li>
					<span class="track-title">${esc(title)}${mark && !fav && p.favourites ? `<span class="track-fav" title="On the favourites list">${icons.heart}</span>` : ''}</span>
					<span class="track-artist">${esc(artist)}</span>
				</li>`).join('');

			const sw = document.getElementById('fav-switch');
			if (sw) sw.checked = fav;

			const url = new URL(location.href);
			fav ? url.searchParams.set('favourites', '') : url.searchParams.delete('favourites');
			history.replaceState(null, '', url.toString().replace('favourites=', 'favourites'));
		};

		const sw = document.getElementById('fav-switch');
		if (sw) sw.addEventListener('change', () => render(sw.checked));
		render(favourites);

		// Share button over the cover: appears on hover (or the first tap on a
		// phone), then opens the share sheet, or copies the link where there isn't one.
		// It shares the page as it is, so with Favourites on, it shares the favourites.
		const wrap = document.getElementById('artwork-wrap');
		const shareButton = document.getElementById('share');
		wrap.addEventListener('click', e => {
			if (e.target.closest('.artwork-share')) return;
			wrap.classList.toggle('show-share');
		});
		document.addEventListener('click', e => {
			if (!wrap.contains(e.target)) wrap.classList.remove('show-share');
		});
		shareButton.addEventListener('click', async () => {
			const data = { title: `${p.title} · Playlists · Michael Raiwet`, url: location.href };
			try {
				if (navigator.share) await navigator.share(data);
				else {
					await navigator.clipboard.writeText(data.url);
					shareButton.innerHTML = icons.check;
					shareButton.setAttribute('aria-label', 'Link copied');
					shareButton.title = 'Link copied';
					setTimeout(() => {
						shareButton.innerHTML = icons.share;
						shareButton.setAttribute('aria-label', 'Share this playlist');
						shareButton.title = 'Share this playlist';
					}, 1800);
				}
			} catch (err) {}  // closing the share sheet isn't an error worth showing
		});
	}
})();
