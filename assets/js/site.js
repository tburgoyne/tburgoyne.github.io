// Burgoyne Lab website: menu, image viewer and publications list. No other libraries needed.
(function () {
	var $ = function (s, r) { return (r || document).querySelector(s); };
	var $$ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };

	// Links to the old section addresses still work
	var old = { '#two': 'people', '#three': 'images', '#four': 'software', '#five': 'publications', '#six': 'funding' };
	if (old[location.hash]) location.replace('#' + old[location.hash]);

	// Menu on small screens
	var menu = $('.menu'), nav = $('#nav');
	function setMenu(open) {
		nav.classList.toggle('show', open);
		menu.setAttribute('aria-expanded', open);
	}
	menu.addEventListener('click', function () { setMenu(!nav.classList.contains('show')); });
	nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

	// Highlight the section being read
	var links = $$('#nav a[href^="#"]');
	if (links.length && 'IntersectionObserver' in window) {
		var seen = new IntersectionObserver(function (entries) {
			entries.forEach(function (en) {
				var a = links.find(function (l) { return l.hash === '#' + en.target.id; });
				if (en.isIntersecting) a.setAttribute('aria-current', 'true');
				else a.removeAttribute('aria-current');
			});
		}, { rootMargin: '-30% 0px -69% 0px' });
		links.forEach(function (l) { seen.observe($(l.hash)); });
	}

	// Image viewer
	var dialog = $('dialog');
	if (dialog) {
		$$('.gallery .open').forEach(function (b) {
			b.addEventListener('click', function () {
				var img = $('img', dialog);
				img.src = b.dataset.large;
				img.alt = $('img', b).alt;
				$('#big-title').textContent = $('h3', b.parentNode).textContent;
				dialog.showModal();
			});
		});
		dialog.addEventListener('click', function (e) {
			if (e.target === dialog || e.target.closest('button')) dialog.close();
		});
	}

	// Publications
	var pubs = $('#pubs');
	if (!pubs) return;
	if (pubs.dataset.src) {
		fetch(pubs.dataset.src)
			.then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
			.then(function (html) { pubs.innerHTML = html; setUpPubs(); })
			.catch(function () { /* the link to the full list stays in place */ });
	} else setUpPubs();

	function setUpPubs() {
		var years = $$('.pub-year', pubs), items = $$('ol > li', pubs);
		var status = $('.pub-tools [role=status]'), search = $('#pub-search');

		$$('a[data-toggle="collapse"]', pubs).forEach(function (a) {
			a.setAttribute('role', 'button');
			a.setAttribute('aria-expanded', 'false');
		});
		function toggle(a) {
			var box = $('.collapse', a.closest('li'));
			if (box) a.setAttribute('aria-expanded', box.classList.toggle('show'));
		}
		pubs.addEventListener('click', function (e) {
			var a = e.target.closest('a[data-toggle="collapse"]');
			if (a) { e.preventDefault(); toggle(a); }
		});
		pubs.addEventListener('keydown', function (e) {
			if (e.key === ' ' && e.target.matches('a[data-toggle="collapse"]')) { e.preventDefault(); toggle(e.target); }
		});

		var plain = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
		var text = items.map(function (li) { return plain(li.firstElementChild.textContent); });
		var wasOpen = null;
		function filter() {
			var words = plain(search.value).split(/\s+/).filter(Boolean), n = 0;
			if (words.length && !wasOpen) wasOpen = years.map(function (y) { return y.open; });
			items.forEach(function (li, i) {
				li.hidden = !words.every(function (w) { return text[i].includes(w); });
				if (!li.hidden) n++;
			});
			years.forEach(function (y, i) {
				y.hidden = !$('li:not([hidden])', y);
				if (words.length) y.open = true;
				else if (wasOpen) y.open = wasOpen[i];
			});
			if (!words.length) wasOpen = null;
			status.textContent = !words.length ? items.length + ' publications'
				: n ? n + ' of ' + items.length + ' publications'
				: 'No publications match. Try fewer words.';
		}
		if (!items.length) return;
		$('.pub-tools').hidden = false;
		search.addEventListener('input', filter);
		filter();
	}
})();
