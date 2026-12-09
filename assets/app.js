/* Idioma e tema (guardados no navegador), cartão de contato, amortecedor animado, demonstrações ao vivo e lista de sistemas. */
(function () {
  var html = document.documentElement;
  html.classList.add('js');
  var lang = localStorage.getItem('lang') || ((navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en');
  var theme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  var calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function aplicar() {
    html.dataset.lang = lang; html.lang = lang === 'pt' ? 'pt-BR' : 'en'; html.dataset.theme = theme;
    var bl = $('#btn-lang'), bt = $('#btn-theme');
    if (bl) { bl.textContent = lang === 'pt' ? 'EN' : 'PT'; bl.setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para português'); }
    if (bt) bt.setAttribute('aria-label', lang === 'pt' ? (theme === 'dark' ? 'Usar tema claro' : 'Usar tema escuro') : (theme === 'dark' ? 'Use light theme' : 'Use dark theme'));
    var t = $('meta[name="title-' + lang + '"]'); if (t) document.title = t.content;
    $$('[data-alt-' + lang + ']').forEach(function (i) { i.alt = i.getAttribute('data-alt-' + lang); });
    $$('[data-label-' + lang + ']').forEach(function (i) { i.setAttribute('aria-label', i.getAttribute('data-label-' + lang)); });
  }
  aplicar();

  /* lista de sistemas a partir de assets/projetos.js */
  function lista() {
    var corpo = $('#lista-sistemas'); if (!corpo || !window.PROJETOS) return;
    var base = corpo.getAttribute('data-base') || '';
    var sit = { uso: ['Em uso diário', 'In daily use'], feito: ['Concluído', 'Done'], obra: ['Em construção', 'In progress'] };
    function d(o) { return '<span lang="pt">' + o.pt + '</span><span lang="en">' + o.en + '</span>'; }
    corpo.innerHTML = window.PROJETOS.map(function (p, i) {
      var s = sit[p.situacao];
      return '<tr class="' + p.situacao + '"><td class="item">' + (i + 1) + '</td><td class="nome">' + d(p.nome) + '</td><td class="faz">' + d(p.faz) + '</td>' +
        '<td class="sit ' + p.situacao + '"><i aria-hidden="true"></i>' + d({ pt: s[0], en: s[1] }) + '</td>' +
        '<td class="ir">' + (p.slug ? '<a class="ver" href="' + base + 'projetos/' + p.slug + '/">' + d({ pt: 'Abrir', en: 'Open' }) + '</a>' : '') + '</td></tr>';
    }).join('');
  }

  /* amortecedor: comprime e estende, com a cota acompanhando */
  function amortecedor() {
    var svg = $('#amortecedor'); if (!svg) return;
    var k = 590 / 553, xd = 730, haste = $('#haste', svg), olho = $('#olho-esq', svg), ext = $('#ext-esq', svg), cota = $('#cota-l', svg), txt = $('#cota-txt', svg);
    function pos(L) {
      var x = xd - L * k;
      olho.setAttribute('transform', 'translate(' + x + ' 0)'); haste.setAttribute('transform', 'translate(' + x + ' 0)');
      ext.setAttribute('x1', x); ext.setAttribute('x2', x); cota.setAttribute('x1', x + 2);
      txt.setAttribute('x', (x + xd) / 2); txt.textContent = Math.round(L) + ' ± 3';
    }
    pos(553);
    if (calmo) return;
    var LMAX = 553, LMIN = 340, ciclo = 6200, inicio = null, visivel = true;
    new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; }).observe(svg);
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function quadro(ts) {
      if (inicio === null) inicio = ts;
      if (visivel) {
        var t = ((ts - inicio) % ciclo) / ciclo, f;
        if (t < .18) f = 0; else if (t < .5) f = ease((t - .18) / .32); else if (t < .68) f = 1; else f = 1 - ease((t - .68) / .32);
        pos(LMAX - (LMAX - LMIN) * f);
      }
      requestAnimationFrame(quadro);
    }
    setTimeout(function () { requestAnimationFrame(quadro); }, 2300);
  }

  /* demonstrações ao vivo: o WebP animado só carrega quando aparece na tela; com movimento reduzido, fica o pôster e um botão */
  function tocar(img) { if (img.getAttribute('src') !== img.dataset.anim) img.src = img.dataset.anim; var b = img.parentNode.querySelector('.play'); if (b) b.remove(); }
  function aoVivo() {
    $$('img[data-anim]').forEach(function (img) {
      if (calmo) return aoVivo.botao(img);
      if (!('IntersectionObserver' in window)) return tocar(img);
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { tocar(img); io.disconnect(); } }, { rootMargin: '200px' });
      io.observe(img);
    });
  }
  aoVivo.botao = function (img) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn play';
    b.innerHTML = '<span lang="pt">Reproduzir</span><span lang="en">Play</span>'; b.onclick = function () { tocar(img); }; img.parentNode.appendChild(b);
  };

  /* vistas: cada botão troca a gravação mostrada na tela ao lado */
  function vistas() {
    $$('[data-vistas]').forEach(function (bloco) {
      var img = $('img', bloco), bts = $$('button[data-anim]', bloco);
      bts.forEach(function (b) {
        b.addEventListener('click', function () {
          bts.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          ['pt', 'en'].forEach(function (l) { img.setAttribute('data-alt-' + l, b.getAttribute('data-alt-' + l)); });
          img.alt = b.getAttribute('data-alt-' + lang);
          img.dataset.anim = b.dataset.anim;
          if (calmo) {
            img.src = b.dataset.poster;
            if (!$('.play', img.parentNode)) aoVivo.botao(img);
          } else img.src = b.dataset.anim;
        });
      });
    });
  }

  /* cartão de contato */
  function contato() {
    var dlg = $('#contato'); if (!dlg) return;
    $$('[data-contato]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); dlg.showModal(); }); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    $$('[data-fechar]', dlg).forEach(function (b) { b.onclick = function () { dlg.close(); }; });
    $$('[data-copiar]', dlg).forEach(function (b) {
      b.onclick = function () {
        var ok = function () { b.innerHTML = lang === 'pt' ? 'Copiado' : 'Copied'; setTimeout(function () { b.innerHTML = '<span lang="pt">Copiar</span><span lang="en">Copy</span>'; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copiar).then(ok); else ok();
      };
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    lista(); aplicar();
    $('#btn-lang').onclick = function () { lang = lang === 'pt' ? 'en' : 'pt'; localStorage.setItem('lang', lang); aplicar(); };
    $('#btn-theme').onclick = function () { theme = theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', theme); aplicar(); };
    amortecedor(); aoVivo(); vistas(); contato();
  });
})();
