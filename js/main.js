/* Fruitables - navbar behaviour (all pages) + product search (home page only) */
(function () {
  'use strict';

  /* ---- Navbar: soft shadow once the page is scrolled ---- */
  var nav = document.querySelector('.site-nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* Phone menu: close it after tapping a link (dropdown toggles excluded) */
    nav.querySelectorAll('.navbar-collapse a:not(.dropdown-toggle)').forEach(function (link) {
      link.addEventListener('click', function () {
        var open = nav.querySelector('.navbar-collapse.show');
        if (open && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(open).hide();
      });
    });
  }

  /* ---- Product search (home page) ---- */
  var form = document.getElementById('searchForm');
  var input = document.getElementById('searchInput');
  var section = document.getElementById('four');
  var message = document.getElementById('noResults');
  if (!form || !input || !section || !message) return;

  var items = Array.prototype.slice.call(section.querySelectorAll('.product-item'));

  function textOf(item) {
    var parts = ['.four-fruit-name', '.four-para', '.product-tag'].map(function (sel) {
      var el = item.querySelector(sel);
      return el ? el.textContent : '';
    });
    return parts.join(' ').toLowerCase();
  }

  function filter(rawQuery) {
    var query = rawQuery.trim().toLowerCase();
    var shown = 0;

    items.forEach(function (item) {
      var match = !query || textOf(item).indexOf(query) !== -1;
      item.classList.toggle('d-none', !match);
      if (match) shown++;
    });

    if (query && shown === 0) {
      message.textContent = 'No products found for \u201C' + rawQuery.trim() + '\u201D. Try another word.';
      message.hidden = false;
    } else {
      message.hidden = true;
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    filter(input.value);
    if (input.value.trim()) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  input.addEventListener('input', function () {
    if (!input.value.trim()) filter('');
  });

  var allButton = document.getElementById('allProducts');
  if (allButton) {
    allButton.addEventListener('click', function () {
      input.value = '';
      filter('');
    });
  }
})();
