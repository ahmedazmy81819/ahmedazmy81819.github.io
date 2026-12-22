// FIN211 Study Hub interactions
(function () {
  var root = document.documentElement;

  function setTheme(t) {
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
  }

  function toggleTheme() {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  }

  ['themeBtn', 'themeBtnSide'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', toggleTheme);
  });

  // Mobile drawer
  var menuBtn = document.getElementById('menuBtn');
  var backdrop = document.getElementById('backdrop');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      document.body.classList.toggle('nav-open');
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', function () {
      document.body.classList.remove('nav-open');
    });
  }

  // Sidebar filter
  var filter = document.getElementById('navFilter');
  if (filter) {
    filter.addEventListener('input', function () {
      var q = filter.value.trim().toLowerCase();
      document.querySelectorAll('.nav-root .nav-group').forEach(function (group) {
        var any = false;
        group.querySelectorAll('.nav-link').forEach(function (link) {
          var match = !q || link.textContent.toLowerCase().indexOf(q) !== -1;
          link.style.display = match ? '' : 'none';
          if (match) any = true;
        });
        group.style.display = any ? '' : 'none';
      });
    });
  }

  // Home page: show how many documents sit in each group
  document.querySelectorAll('.home-group').forEach(function (group) {
    var heading = group.querySelector('h2');
    var cards = group.querySelectorAll('.card').length;
    if (!heading || !cards || heading.querySelector('.group-count')) return;
    var badge = document.createElement('span');
    badge.className = 'group-count';
    badge.textContent = cards;
    heading.appendChild(badge);
  });

  // Formulas page: jump index and per-group counts
  var fgroups = document.querySelectorAll('.fgroup');
  if (fgroups.length) {
    var index = document.createElement('nav');
    index.className = 'findex';
    index.setAttribute('aria-label', 'Formula groups');
    fgroups.forEach(function (group, i) {
      var title = group.querySelector('.fgroup-title');
      if (!title) return;
      if (!title.id) title.id = 'fgroup-' + (i + 1);
      var num = String(i + 1).padStart(2, '0');
      var label = title.textContent.replace(/^\s*\d+\s*/, '').trim();
      var badge = document.createElement('span');
      badge.className = 'fgroup-count';
      badge.textContent = group.querySelectorAll('.fcard').length;
      title.appendChild(badge);
      var chip = document.createElement('a');
      chip.href = '#' + title.id;
      var n = document.createElement('span');
      n.className = 'n';
      n.textContent = num;
      chip.appendChild(n);
      chip.appendChild(document.createTextNode(label));
      index.appendChild(chip);
    });
    var intro = document.querySelector('.fintro');
    if (intro && intro.parentNode) intro.parentNode.insertBefore(index, intro.nextSibling);
  }

  // Formulas page: flashcard layout with an independent AR/EN toggle per card
  if (document.querySelector('.fcard')) {
    var enhanceCards = function (data) {
      document.querySelectorAll('.fgroup').forEach(function (group, gi) {
        group.querySelectorAll('.fcard').forEach(function (card, ci) {
          var entry = data[(gi + 1) + ':' + ci];
          if (!entry || card.dataset.enhanced) return;
          card.dataset.enhanced = '1';
          card.dataset.lang = 'en';

          var expr = card.querySelector('.fexpr');
          var top = document.createElement('div');
          top.className = 'fcard-formula';
          if (expr) {
            card.insertBefore(top, expr);
            top.appendChild(expr);
          }
          card.querySelectorAll('.fnote').forEach(function (n) { n.remove(); });

          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'lang-btn';
          btn.setAttribute('aria-pressed', 'false');
          btn.setAttribute('aria-label', 'Show this card in Arabic');
          btn.innerHTML = '<span class="lang-target-ar" lang="ar">عربي</span><span class="lang-target-en">EN</span>';
          card.appendChild(btn);

          var details = document.createElement('div');
          details.className = 'fcard-details';
          details.innerHTML =
            '<div class="fdetail">' +
              '<h4 class="fdetail-label"><span class="i18n" lang="en">Explanation</span><span class="i18n" lang="ar">الشرح</span></h4>' +
              '<p class="fdetail-text i18n" lang="en"></p>' +
              '<p class="fdetail-text i18n" lang="ar" dir="rtl"></p>' +
            '</div>' +
            '<div class="fdetail">' +
              '<h4 class="fdetail-label"><span class="i18n" lang="en">When to use it</span><span class="i18n" lang="ar">تستخدمه امتى</span></h4>' +
              '<p class="fdetail-text i18n" lang="en"></p>' +
              '<p class="fdetail-text i18n" lang="ar" dir="rtl"></p>' +
            '</div>';
          card.appendChild(details);

          var en = details.querySelectorAll('.fdetail-text[lang="en"]');
          var ar = details.querySelectorAll('.fdetail-text[lang="ar"]');
          en[0].textContent = entry.en.explain;
          en[1].textContent = entry.en.use;
          ar[0].textContent = entry.ar.explain;
          ar[1].textContent = entry.ar.use;

          btn.addEventListener('click', function () {
            var toAr = card.dataset.lang !== 'ar';
            card.dataset.lang = toAr ? 'ar' : 'en';
            btn.setAttribute('aria-pressed', toAr ? 'true' : 'false');
            btn.setAttribute('aria-label', toAr ? 'Show this card in English' : 'Show this card in Arabic');
          });
        });
      });
    };

    if (window.FIN211_CARDS) {
      enhanceCards(window.FIN211_CARDS);
    } else {
      var dataScript = document.createElement('script');
      dataScript.src = 'assets/cards-data.js';
      dataScript.onload = function () {
        if (window.FIN211_CARDS) enhanceCards(window.FIN211_CARDS);
      };
      document.head.appendChild(dataScript);
    }
  }

  // Render math notation with KaTeX when available
  if (window.katex) {
    document.querySelectorAll('.math').forEach(function (el) {
      try {
        katex.render(el.textContent, el, { throwOnError: false });
      } catch (e) {}
    });
  }

  // Close drawer when a link is clicked
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      document.body.classList.remove('nav-open');
    });
  });
})();
