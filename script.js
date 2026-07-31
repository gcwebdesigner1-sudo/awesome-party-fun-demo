// Astro Jump® Sonoma County — demo interactions

(function () {
  'use strict';

  /* ---- mobile nav ---- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---- catalog filtering ---- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var chips = document.getElementById('chips');
  var search = document.getElementById('search');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var activeCat = 'all';

  function apply() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (c) {
      var okCat = activeCat === 'all' || c.dataset.cat === activeCat;
      var okQ = !q || c.dataset.name.indexOf(q) !== -1;
      var show = okCat && okQ;
      c.classList.toggle('hide', !show);
      if (show) shown++;
    });
    count.textContent = shown === cards.length
      ? 'Showing all ' + shown + ' rentals'
      : 'Showing ' + shown + ' of ' + cards.length + ' rentals';
    empty.hidden = shown !== 0;
  }

  chips.addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    chips.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('active'); });
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    apply();
  });

  var t;
  search.addEventListener('input', function () {
    clearTimeout(t);
    t = setTimeout(apply, 120);
  });

  document.getElementById('reset').addEventListener('click', function () {
    search.value = '';
    activeCat = 'all';
    chips.querySelectorAll('.chip').forEach(function (c) {
      c.classList.toggle('active', c.dataset.cat === 'all');
    });
    apply();
  });

  apply();

  /* ---- "Add to quote" prefills the form ---- */
  var notes = document.getElementById('notes');
  document.getElementById('grid').addEventListener('click', function (e) {
    var cta = e.target.closest('.card-cta');
    if (!cta) return;
    var item = cta.dataset.item;
    var cur = notes.value.trim();
    if (cur.indexOf(item) === -1) {
      notes.value = cur ? cur + '\n' + item : "I'd like to rent: " + item;
    }
    setTimeout(function () { notes.focus({ preventScroll: true }); }, 500);
  });

  /* ---- quote form ---- */
  var form = document.getElementById('quoteForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nameEl = form.elements.namedItem('name');
    var phoneEl = form.elements.namedItem('phone');
    if (!nameEl.value.trim() || !phoneEl.value.trim()) {
      (nameEl.value.trim() ? phoneEl : nameEl).focus();
      return;
    }
    document.getElementById('ok').hidden = false;
    form.querySelector('button[type="submit"]').textContent = 'Request Sent ✓';
  });
})();
