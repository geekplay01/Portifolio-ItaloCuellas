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
        '<td class="ir">' + (p.slug ? '<a class="ver" href="' + base + 'projetos/' + p.slug + '/index.html">' + d({ pt: 'Abrir', en: 'Open' }) + '</a>' : '') + '</td></tr>';
    }).join('');
  }

  /* folha do topo: eixo, engrenagem e amortecedor se traçam em sequência; o amortecedor comprime e estende com a cota acompanhando */
  function folha() {
    var svg = $('#folha'); if (!svg) return;
    var dentes = $('#dentes', svg);
    if (dentes) {   // engrenagem de 20 dentes: topo e fundo em arco, flancos retos
      var cx = 390, cy = 150, ro = 96, rr = 84, z = 20, p = 2 * Math.PI / z, d = '';
      var pt = function (r, a) { return (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); };
      for (var i = 0; i < z; i++) {
        var a = i * p - Math.PI / 2;
        d += (i ? 'L' : 'M') + pt(rr, a) + 'L' + pt(ro, a + .2 * p) + 'A' + ro + ' ' + ro + ' 0 0 1 ' + pt(ro, a + .45 * p) +
             'L' + pt(rr, a + .65 * p) + 'A' + rr + ' ' + rr + ' 0 0 1 ' + pt(rr, a + p);
      }
      dentes.setAttribute('d', d + 'Z');
    }
    var k = 590 / 553, xd = 730, haste = $('#haste', svg), olho = $('#olho-esq', svg), ext = $('#ext-esq', svg), cota = $('#cota-l', svg), txt = $('#cota-txt', svg);
    function pos(L) {
      var x = xd - L * k;
      olho.setAttribute('transform', 'translate(' + x + ' 0)'); haste.setAttribute('transform', 'translate(' + x + ' 0)');
      ext.setAttribute('x1', x); ext.setAttribute('x2', x); cota.setAttribute('x1', x + 2);
      txt.setAttribute('x', (x + xd) / 2); txt.textContent = Math.round(L) + ' ± 3';
    }
    pos(553);
    var pecas = $$('.pg', svg), i0 = 0;
    if (calmo) { pecas[0].classList.add('on'); return; }
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function comprimir() {   // um ciclo: estende → comprime → estende
      var inicio = null, ciclo = 5600;
      function quadro(ts) {
        if (inicio === null) inicio = ts;
        var t = (ts - inicio) / ciclo, f;
        if (t >= 1) return pos(553);
        if (t < .1) f = 0; else if (t < .45) f = ease((t - .1) / .35); else if (t < .6) f = 1; else f = 1 - ease((t - .6) / .4);
        pos(553 - 213 * f); requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    }
    var visivel = true, pendente = null;
    new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; if (visivel && pendente) { var f = pendente; pendente = null; f(); } }).observe(svg);
    function quandoVisivel(f) { if (visivel && !document.hidden) f(); else pendente = f; }
    document.addEventListener('visibilitychange', function () { if (!document.hidden && visivel && pendente) { var f = pendente; pendente = null; f(); } });
    function mostrar() {
      var p = pecas[i0]; p.classList.add('on');
      if (p.hasAttribute('data-amortecedor')) setTimeout(comprimir, 2200);
      setTimeout(function () {
        p.classList.add('sai');
        setTimeout(function () { p.classList.remove('on', 'sai'); i0 = (i0 + 1) % pecas.length; quandoVisivel(mostrar); }, 750);
      }, +p.getAttribute('data-tempo'));
    }
    quandoVisivel(mostrar);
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
          } else {   // esmaece, volta já com o pôster (1º quadro, leve) e passa à gravação quando ela carregar
            var anim = b.dataset.anim, pre = new Image();
            img.classList.add('trocando');
            setTimeout(function () {
              if (img.dataset.anim !== anim) return;   // outro botão foi clicado no meio
              img.src = b.dataset.poster;
              img.onload = function () { img.onload = null; img.classList.remove('trocando'); };
              pre.onload = function () { if (img.dataset.anim === anim) img.src = anim; };
              pre.src = anim;
            }, 280);
          }
        });
      });
    });
  }

  /* seções entram ao aparecer: a linha do topo se traça, o conteúdo sobe e os números inteiros contam até o valor */
  function revelar() {
    var alvos = $$('.secao, .recurso, .numeros');
    if (calmo || !('IntersectionObserver' in window)) return alvos.forEach(function (e) { e.classList.add('visto'); });
    function contar(b) {
      var txt = b.textContent.trim(); if (!/^\d+$/.test(txt)) return;
      var fim = +txt, t0 = null;
      function q(ts) { if (t0 === null) t0 = ts; var t = Math.min(1, (ts - t0) / 1200); b.textContent = Math.round(fim * (1 - Math.pow(1 - t, 3))); if (t < 1) requestAnimationFrame(q); }
      b.textContent = '0'; requestAnimationFrame(q);
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('visto'); io.unobserve(e.target);
        if (e.target.classList.contains('numeros')) $$('b', e.target).forEach(contar);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    alvos.forEach(function (e) { io.observe(e); });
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
    folha(); aoVivo(); vistas(); revelar(); contato();
  });
})();
