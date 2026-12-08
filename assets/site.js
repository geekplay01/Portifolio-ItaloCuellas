/* Idioma (PT/EN) e tema (claro/escuro), guardados no navegador; entrada suave das seções. */
(function () {
  var html = document.documentElement;
  html.classList.add('js');
  var lang = localStorage.getItem('lang') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  var theme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function aplicar() {
    html.dataset.lang = lang;
    html.lang = lang === 'pt' ? 'pt-BR' : 'en';
    html.dataset.theme = theme;
    var bl = document.getElementById('btn-lang'), bt = document.getElementById('btn-theme');
    if (bl) { bl.textContent = lang === 'pt' ? 'EN' : 'PT'; bl.setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para português'); }
    if (bt) bt.setAttribute('aria-label', lang === 'pt' ? (theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro') : (theme === 'dark' ? 'Use light theme' : 'Use dark theme'));
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll('img[data-alt-' + lang + ']').forEach(function (i) { i.alt = i.getAttribute('data-alt-' + lang); });
  }
  aplicar();
  document.addEventListener('DOMContentLoaded', function () {
    aplicar();
    document.getElementById('btn-lang').onclick = function () { lang = lang === 'pt' ? 'en' : 'pt'; localStorage.setItem('lang', lang); aplicar(); };
    document.getElementById('btn-theme').onclick = function () { theme = theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', theme); aplicar(); };

    var itens = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { itens.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    itens.forEach(function (e) { io.observe(e); });
  });
})();
