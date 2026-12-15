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
