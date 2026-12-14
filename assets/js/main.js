/**
 * Gabriel Venancio — Personal Trainer
 * Interações e animações (vanilla JS, sem dependências).
 *
 * Cada recurso é um módulo isolado: uma falha em um não derruba os outros
 * (ver `safe()`), e todos respeitam `prefers-reduced-motion`.
 */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
   * Config
   * ------------------------------------------------------------------- */
  var CONFIG = {
    whatsapp: '5521976913725',
    defaultMessage: 'Olá, Gabriel! Vi seu site e gostaria de agendar uma avaliação gratuita.',
    preloader: { minMs: 650, maxMs: 3500, repeatMinMs: 150 }
  };

  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  var mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reducedMotion = function () { return mqReduced.matches; };

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };

  function safe(name, fn) {
    try { fn(); } catch (err) {
      if (window.console && console.warn) console.warn('[site] módulo "' + name + '" falhou:', err);
    }
  }

  function waLink(message) {
    return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(message || CONFIG.defaultMessage);
  }

  /* ---------------------------------------------------------------------
   * Scroll loop — único listener de scroll, distribuído via rAF
   * ------------------------------------------------------------------- */
  var scrollSubscribers = [];
  var ticking = false;
  function onScroll(fn) { scrollSubscribers.push(fn); }
  function runScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    for (var i = 0; i < scrollSubscribers.length; i++) scrollSubscribers[i](y);
  }
  function requestScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(runScroll); }
  }
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll, { passive: true });

  /* ---------------------------------------------------------------------
   * 1. Preloader — sai assim que fontes + foto principal estão prontas
   * ------------------------------------------------------------------- */
  function initPreloader() {
    var el = $('#preloader');
    var bar = $('#preloader-bar');
    var start = performance.now();
    var seen = false;
    try { seen = sessionStorage.getItem('gv-visited') === '1'; sessionStorage.setItem('gv-visited', '1'); } catch (e) { /* storage bloqueado */ }
    var minMs = seen || reducedMotion() ? CONFIG.preloader.repeatMinMs : CONFIG.preloader.minMs;
    var done = false;

    var tasks = [];
    var completed = 0;
    function track(promise) {
      tasks.push(promise.then(function () {
        completed++;
        if (bar) bar.style.setProperty('--progress', (completed / tasks.length).toFixed(2));
      }, function () { completed++; }));
    }

    if (document.fonts && document.fonts.ready) track(document.fonts.ready);
    var heroImg = $('#hero-img');
    if (heroImg) {
      track(heroImg.complete ? Promise.resolve() : new Promise(function (res) {
        heroImg.addEventListener('load', res, { once: true });
        heroImg.addEventListener('error', res, { once: true });
      }));
    }
    track(new Promise(function (res) {
      if (document.readyState !== 'loading') res();
      else document.addEventListener('DOMContentLoaded', res, { once: true });
    }));

    function finish() {
      if (done) return;
      done = true;
      if (bar) bar.style.setProperty('--progress', '1');
      var wait = Math.max(0, minMs - (performance.now() - start));
      setTimeout(function () {
        root.classList.add('is-loaded');
        // pequena defasagem para a entrada do hero acontecer com o preloader saindo
        setTimeout(function () { root.classList.add('is-ready'); requestScroll(); }, 120);
        if (el) setTimeout(function () { el.remove(); }, 1000);
      }, wait);
    }

    Promise.all(tasks).then(finish, finish);
    setTimeout(finish, CONFIG.preloader.maxMs); // nunca prende o usuário
  }

  /* ---------------------------------------------------------------------
   * 2. Links de WhatsApp — mensagem pré-preenchida por contexto
   * ------------------------------------------------------------------- */
  function initWhatsApp() {
    $$('[data-wa]').forEach(function (a) {
      a.href = waLink(a.getAttribute('data-wa'));
    });
  }

  /* ---------------------------------------------------------------------
   * 3. Header, progresso de leitura e botão voltar ao topo
   * ------------------------------------------------------------------- */
  function initChrome() {
    var header = $('#header');
    var toTop = $('#to-top');
    var mobileCta = $('#mobile-cta');
    var contact = $('#contato');
    var hero = $('#inicio');

    onScroll(function (y) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? clamp(y / max, 0, 1) : 0;
      root.style.setProperty('--scroll', p.toFixed(4));

      if (header) header.classList.toggle('is-stuck', y > 40);
      if (toTop) toTop.classList.toggle('is-visible', y > window.innerHeight * 0.8);

      if (mobileCta && hero) {
        var pastHero = y > hero.offsetHeight * 0.6;
        var nearContact = contact ? (contact.getBoundingClientRect().top < window.innerHeight * 0.7) : false;
        mobileCta.classList.toggle('is-visible', pastHero && !nearContact);
      }
    });

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
        var brand = $('.header .brand');
        if (brand) brand.focus({ preventScroll: true });
      });
    }
  }

  /* ---------------------------------------------------------------------
   * 4. Scroll-spy do menu
   * ------------------------------------------------------------------- */
  function initScrollSpy() {
    var links = $$('.nav__links a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (a) {
          var on = map[id] === a;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    $$('main section[id]').forEach(function (s) { io.observe(s); });
  }

  /* ---------------------------------------------------------------------
   * 5. Menu mobile — foco preso, Esc fecha, foco devolvido
   * ------------------------------------------------------------------- */
  function initDrawer() {
    var burger = $('#burger');
    var drawer = $('#drawer');
    if (!burger || !drawer) return;
    drawer.hidden = false;
    drawer.setAttribute('aria-hidden', 'true');
    if ('inert' in drawer) drawer.inert = true;

    var main = $('#conteudo');
    var footer = $('.footer');

    function focusables() {
      return $$('a[href], button:not([disabled])', drawer).concat([burger]);
    }
    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      drawer.setAttribute('aria-hidden', String(!open));
      if ('inert' in drawer) drawer.inert = !open;
      document.body.classList.toggle('is-locked', open);
      [main, footer].forEach(function (el) { if (el && 'inert' in el) el.inert = open; });
      if (open) {
        var first = $('a', drawer);
        setTimeout(function () { if (first) first.focus(); }, 250);
      }
    }
    function isOpen() { return drawer.classList.contains('is-open'); }

    burger.addEventListener('click', function () { setOpen(!isOpen()); });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { setOpen(false); burger.focus(); return; }
      if (e.key === 'Tab') {
        var f = focusables();
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia('(min-width: 1181px)').addEventListener('change', function (e) {
      if (e.matches && isOpen()) setOpen(false);
    });
  }

  /* ---------------------------------------------------------------------
   * 6. Títulos palavra-a-palavra
   * ------------------------------------------------------------------- */
  function splitWords(el) {
    var index = 0;
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span');
            w.className = 'w';
            var inner = document.createElement('span');
            inner.textContent = part;
            inner.style.setProperty('--wi', index++);
            w.appendChild(inner);
            frag.appendChild(w);
          });
          child.parentNode.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    }
    // Leitores de tela leem o título original, não as palavras fragmentadas
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    $$('.w', el).forEach(function (w) { w.setAttribute('aria-hidden', 'true'); });
  }

  /* ---------------------------------------------------------------------
   * 7. Reveal on scroll (elementos, títulos, imagens, contadores)
   * ------------------------------------------------------------------- */
  function initReveal() {
    var splits = $$('[data-split]');
    splits.forEach(splitWords);

    var targets = $$('[data-reveal], [data-split]');
    var clips = $$('.clip-reveal');
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      targets.concat(clips).forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        if (el.hasAttribute('data-clip-group')) {
          // clip-path recorta a área observada; por isso observamos o contêiner
          $$('.clip-reveal', el).forEach(function (c, i) {
            c.style.transitionDelay = (i * 140) + 'ms';
            c.classList.add('is-in');
          });
        } else {
          el.classList.add('is-in');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (el) { io.observe(el); });
    clips.forEach(function (c) {
      var group = c.parentElement;
      if (!group.hasAttribute('data-clip-group')) {
        group.setAttribute('data-clip-group', '');
        io.observe(group);
      }
    });
  }

  /* ---------------------------------------------------------------------
   * 8. Contadores (apenas dados reais já publicados no site)
   * ------------------------------------------------------------------- */
  function initCounters() {
    var counters = $$('[data-count]');
    if (!counters.length) return;
    if (reducedMotion() || !('IntersectionObserver' in window)) return; // valores finais já estão no HTML

    function animate(el) {
      var end = parseInt(el.getAttribute('data-count'), 10) || 0;
      var dur = 1600;
      var t0 = null;
      function frame(t) {
        if (!t0) t0 = t;
        var p = clamp((t - t0) / dur, 0, 1);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(end * eased));
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        // contadores do hero aguardam o fim do preloader
        var start = function () { el.textContent = '0'; animate(el); };
        if (el.closest('.hero') && !root.classList.contains('is-ready')) {
          var wait = setInterval(function () {
            if (root.classList.contains('is-ready')) { clearInterval(wait); setTimeout(start, 700); }
          }, 60);
        } else { start(); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------------
   * 9. Parallax leve (transform only, apenas elementos visíveis)
   * ------------------------------------------------------------------- */
  function initParallax() {
    if (reducedMotion()) return;
    var items = $$('[data-parallax]').map(function (el) {
      return { el: el, speed: parseFloat(el.getAttribute('data-parallax')) || 0 };
    });
    if (!items.length) return;
    var vh = window.innerHeight;
    window.addEventListener('resize', function () { vh = window.innerHeight; }, { passive: true });

    onScroll(function () {
      var factor = window.innerWidth < 640 ? 0.5 : 1;
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var host = it.el.parentElement || it.el;
        var r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        var center = r.top + r.height / 2 - vh / 2;
        var y = -center * it.speed * factor;
        it.el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
      }
    });
  }

  /* ---------------------------------------------------------------------
   * 10. Hero — luz que acompanha o cursor + partículas douradas
   * ------------------------------------------------------------------- */
  function initHeroFx() {
    var hero = $('#inicio');
    if (!hero) return;

    if (mqFinePointer.matches && !reducedMotion()) {
      var raf = null;
      hero.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = hero.getBoundingClientRect();
          hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
          hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
        });
      });
    }

    var box = $('#particles');
    if (box && !reducedMotion()) {
      var count = window.innerWidth < 640 ? 10 : 22;
      var frag = document.createDocumentFragment();
      for (var i = 0; i < count; i++) {
        var s = document.createElement('span');
        s.style.left = (Math.random() * 100).toFixed(2) + '%';
        s.style.animationDuration = (9 + Math.random() * 12).toFixed(1) + 's';
        s.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
        var size = (1 + Math.random() * 2).toFixed(1) + 'px';
        s.style.width = size; s.style.height = size;
        frag.appendChild(s);
      }
      box.appendChild(frag);
    }
  }

  /* ---------------------------------------------------------------------
   * 11. Cards 3D (tilt + brilho seguindo o cursor) e botões magnéticos
   * ------------------------------------------------------------------- */
  function initTilt() {
    if (!mqFinePointer.matches || reducedMotion()) return;
    $$('[data-tilt]').forEach(function (card) {
      var max = 6;
      card.addEventListener('pointerenter', function () { card.classList.add('is-tilting'); });
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });

    $$('[data-magnetic]').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18;
        var y = (e.clientY - r.top - r.height / 2) * 0.3;
        btn.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------------------
   * 12. Timeline — linha preenchida conforme a rolagem
   * ------------------------------------------------------------------- */
  function initTimeline() {
    var tl = $('#timeline');
    if (!tl) return;
    var items = $$('.tl-item', tl);
    onScroll(function () {
      var r = tl.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = clamp((vh * 0.6 - r.top) / r.height, 0, 1);
      tl.style.setProperty('--tl', p.toFixed(3));
      items.forEach(function (it) {
        it.classList.toggle('is-active', it.getBoundingClientRect().top < vh * 0.6);
      });
    });
  }

  /* ---------------------------------------------------------------------
   * 13. Galeria + lightbox acessível
   * ------------------------------------------------------------------- */
  function initLightbox() {
    var dlg = $('#lightbox');
    var items = $$('.gallery__item');
    if (!dlg || !items.length || typeof dlg.showModal !== 'function') return;

    var img = $('#lb-img'), count = $('#lb-count'), caption = $('#lb-caption');
    var current = 0;
    var opener = null;

    var slides = items.map(function (btn) {
      var source = $('source', btn);
      var pic = $('img', btn);
      var srcset = source ? source.getAttribute('srcset') : '';
      // usa a maior versão disponível do srcset
      var largest = srcset ? srcset.split(',').map(function (s) { return s.trim().split(' ')[0]; }).pop() : pic.src;
      return { src: largest, alt: pic.alt };
    });

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function show(i) {
      current = (i + slides.length) % slides.length;
      var s = slides[current];
      img.style.opacity = '0';
      var pre = new Image();
      pre.onload = pre.onerror = function () {
        img.src = s.src; img.alt = s.alt;
        img.style.opacity = '1';
      };
      pre.src = s.src;
      caption.textContent = s.alt;
      count.textContent = pad(current + 1) + ' / ' + pad(slides.length);
    }
    function open(i) {
      opener = document.activeElement;
      show(i);
      dlg.showModal();
      document.body.classList.add('is-locked');
      requestAnimationFrame(function () { dlg.classList.add('is-open'); });
    }
    function close() {
      dlg.classList.remove('is-open');
      setTimeout(function () {
        if (dlg.open) dlg.close();
      }, reducedMotion() ? 0 : 300);
    }

    items.forEach(function (btn, i) { btn.addEventListener('click', function () { open(i); }); });
    dlg.addEventListener('click', function (e) {
      var action = e.target.closest('[data-lb]');
      if (action) {
        var a = action.getAttribute('data-lb');
        if (a === 'close') close();
        if (a === 'prev') show(current - 1);
        if (a === 'next') show(current + 1);
        return;
      }
      if (e.target === dlg || e.target.classList.contains('lightbox__stage')) close();
    });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    dlg.addEventListener('close', function () {
      document.body.classList.remove('is-locked');
      if (opener && opener.focus) opener.focus();
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') show(current + 1);
      if (e.key === 'ArrowLeft') show(current - 1);
    });

    // swipe no mobile
    var x0 = null;
    dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  }

  /* ---------------------------------------------------------------------
   * 14. FAQ — abre/fecha com animação de altura
   * ------------------------------------------------------------------- */
  function initFaq() {
    $$('.faq-item').forEach(function (item) {
      var summary = $('summary', item);
      var body = $('.faq-item__body', item);
      if (!summary || !body || reducedMotion() || !body.animate) return;
      summary.addEventListener('click', function (e) {
        e.preventDefault();
        if (item.dataset.animating) return;
        item.dataset.animating = '1';
        if (item.open) {
          var h = body.offsetHeight;
          var anim = body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 320, easing: 'cubic-bezier(.65,0,.35,1)' });
          anim.onfinish = function () { item.open = false; delete item.dataset.animating; };
        } else {
          item.open = true;
          var target = body.offsetHeight;
          var anim2 = body.animate([{ height: '0px', opacity: 0 }, { height: target + 'px', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
          anim2.onfinish = function () { delete item.dataset.animating; };
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
   * 15. Formulário → mensagem de WhatsApp (sem backend, sem dados salvos)
   * ------------------------------------------------------------------- */
  function initLeadForm() {
    var form = $('#lead-form');
    if (!form) return;
    var status = $('#form-status');

    function setError(field, msg) {
      var wrap = field.closest('.field');
      var out = $('#' + field.id + '-err');
      if (wrap) wrap.classList.toggle('has-error', !!msg);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (out) out.textContent = msg || '';
    }
    function clean(v) { return String(v || '').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim(); }

    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true') setError(e.target, '');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name, goal = form.elements.goal;
      var mode = form.elements.mode, msg = form.elements.message;
      var ok = true;

      var nameVal = clean(name.value);
      if (nameVal.length < 2) { setError(name, 'Informe seu nome.'); ok = false; } else setError(name, '');
      if (!goal.value) { setError(goal, 'Escolha um objetivo.'); ok = false; } else setError(goal, '');
      if (!ok) {
        (nameVal.length < 2 ? name : goal).focus();
        if (status) status.textContent = 'Confira os campos destacados.';
        return;
      }

      var lines = [
        'Olá, Gabriel! Vi seu site e gostaria de agendar uma avaliação gratuita.',
        '',
        '• Nome: ' + nameVal,
        '• Objetivo: ' + clean(goal.value),
        '• Modalidade: ' + clean(mode.value)
      ];
      var extra = clean(msg.value).slice(0, 400);
      if (extra) lines.push('• Mensagem: ' + extra);

      var url = waLink(lines.join('\n'));
      var win = window.open(url, '_blank', 'noopener');
      if (!win) window.location.href = url; // pop-up bloqueado
      if (status) status.textContent = 'Abrindo o WhatsApp com a sua mensagem…';
    });
  }

  /* ---------------------------------------------------------------------
   * 16. Detalhes finais: ano, fallback de imagens
   * ------------------------------------------------------------------- */
  function initMisc() {
    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    $$('img').forEach(function (img) {
      img.addEventListener('error', function () {
        img.style.opacity = '0.15';
        img.setAttribute('data-broken', 'true');
      }, { once: true });
    });
  }

  /* ---------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------- */
  safe('preloader', initPreloader);
  function boot() {
    safe('whatsapp', initWhatsApp);
    safe('chrome', initChrome);
    safe('scrollspy', initScrollSpy);
    safe('drawer', initDrawer);
    safe('reveal', initReveal);
    safe('counters', initCounters);
    safe('parallax', initParallax);
    safe('hero', initHeroFx);
    safe('tilt', initTilt);
    safe('timeline', initTimeline);
    safe('lightbox', initLightbox);
    safe('faq', initFaq);
    safe('form', initLeadForm);
    safe('misc', initMisc);
    requestScroll();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}());
