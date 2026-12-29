// matsuri 主题模块化交互脚本（全站统一）
// 依赖可选：window.FX（/demo/second-brain/fx.js）；缺失时自动挂 html.no-fx，所有页面照常可用
(() => {
  'use strict';

  window.SITE = true;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const FX = window.FX;
  const hover = matchMedia('(hover: hover)').matches;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  function popover(root, btn) {
    if (!root || !btn) return;
    const set = (open) => {
      root.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      set(!root.classList.contains('open'));
    });
    document.addEventListener('click', (e) => {
      if (!root.contains(e.target)) set(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && root.classList.contains('open')) {
        set(false);
        btn.focus();
      }
    });
  }

  function initHeader() {
    const mh = $('#mh');
    if (!mh) return;
    const menuBtn = $('#menuBtn');
    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        const open = mh.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      $$('.mh-drawer a', mh).forEach((a) => {
        a.addEventListener('click', () => {
          mh.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
    const drop = $('#drop');
    if (drop) popover(drop, $('.mh-caret', drop));
    $$('.pf-tel').forEach((tel) => popover(tel, $('button', tel)));
  }

  function initScroll() {
    const progress = $('#progress');
    const toTop = $('.to-top');
    const onPost = document.body.classList.contains('is-post');
    const update = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress) {
        progress.style.transform = `scaleX(${onPost && max > 0 ? Math.min(1, y / max) : 0})`;
      }
      if (toTop) {
        toTop.classList.toggle('show', y > 600);
      }
    };
    addEventListener('scroll', update, { passive: true });
    update();
    if (toTop) {
      toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }));
    }
  }

  function initFx() {
    // 委派按钮跳转（无论 FX 是否加载成功都工作）
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-href], .project-detail .cta');
      if (!btn || btn.tagName === 'A') return;
      if (btn.id === 'sgo') return;
      const holder = btn.dataset.href ? btn : btn.closest('[data-href]');
      const href = holder?.dataset.href;
      if (!href) return;
      const external = btn.dataset.external === 'true' || holder?.dataset.external === 'true';
      if (external) window.open(href, '_blank', 'noopener');
      else location.href = href;
    });

    let fxMounted = false;
    const mountFx = (fxLib) => {
      if (fxMounted || !fxLib) return;
      fxMounted = true;

      const orbSlot = $('#orbSlot');
      const mast = $('#mast');
      if (orbSlot) {
        const o = fxLib.orb('breathing', 20);
        orbSlot.append(o.el);
        if (mast) {
          mast.addEventListener('mouseenter', () => o.set({ state: 'working' }));
          mast.addEventListener('mouseleave', () => o.set({ state: 'breathing' }));
        }
      }

      const orb64 = $('#orb64');
      if (orb64) {
        orb64.append(fxLib.orb('breathing', 64, { speed: 0.7 }).el);
      }

      if (hover) {
        for (const card of $$('.beam')) {
          const inProject = Boolean(card.closest('.project-detail'));
          const b = fxLib.beam(
            card,
            {
              size: 'md',
              colorVariant: 'mono',
              active: false,
              borderRadius: inProject ? 12 : 0,
              strength: 0.6,
              style: { height: '100%' },
            },
            { height: '100%' }
          );
          card.addEventListener('mouseenter', () => b.set({ active: true }));
          card.addEventListener('mouseleave', () => b.set({ active: false }));
        }
      }

      for (const btn of $$('.project-detail .cta')) {
        const { href, external } = btn.dataset;
        const mounted = fxLib.metal(btn, { variant: 'button', preset: 'chromatic' });
        if (mounted?.el) {
          if (href) mounted.el.dataset.href = href;
          if (external) mounted.el.dataset.external = external;
        }
      }
    };

    if (FX) {
      mountFx(FX);
      return;
    }

    const fxSrc = document.body.dataset.fx;
    if (!fxSrc) {
      document.documentElement.classList.add('no-fx');
      return;
    }

    const isEager = document.body.dataset.fxEager === '1';
    let fxRequested = false;
    const loadFx = () => {
      if (fxRequested) return;
      fxRequested = true;
      const s = document.createElement('script');
      s.src = fxSrc;
      s.async = true;
      const fallbackTimer = isEager
        ? setTimeout(() => {
            if (!window.FX) document.documentElement.classList.add('no-fx');
          }, 3500)
        : 0;
      s.onload = () => {
        if (fallbackTimer) clearTimeout(fallbackTimer);
        if (window.FX) {
          document.documentElement.classList.remove('no-fx');
          mountFx(window.FX);
        } else {
          document.documentElement.classList.add('no-fx');
        }
      };
      s.onerror = () => {
        if (fallbackTimer) clearTimeout(fallbackTimer);
        document.documentElement.classList.add('no-fx');
      };
      document.head.append(s);
    };

    if (isEager) {
      loadFx();
    } else if ('requestIdleCallback' in window) {
      requestIdleCallback(loadFx, { timeout: 1000 });
    } else {
      setTimeout(loadFx, 120);
    }
  }

  function initToc() {
    const prose = $('#prose');
    if (!prose) return;
    const grid = prose.closest('.feat-grid');
    const aside = $('#contentsAside');
    const toc = $('#toc');
    const ind = $('#tocInd');
    const heads = $$(':scope > h2', prose);
    if (!aside || !toc || !ind || heads.length < 2) {
      if (aside) aside.hidden = true;
      grid?.classList.add('no-toc');
      return;
    }

    const links = heads.map((h, i) => {
      if (!h.id) h.id = `s-${i + 1}`;
      const clone = h.cloneNode(true);
      clone.querySelectorAll('small, .header-anchor').forEach((n) => n.remove());
      const label = clone.textContent.replace(/^¶/, '').trim();
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${h.id}`;
      a.innerHTML = `<i>${String(i + 1).padStart(2, '0')}</i><span>${esc(label)}</span>`;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        h.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
      });
      li.append(a);
      toc.append(li);
      return a;
    });

    grid?.classList.remove('no-toc');
    aside.hidden = false;
    let cur = -1;
    const mark = () => {
      let k = 0;
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top < 140) k = i;
      });
      if (k === cur) return;
      if (cur >= 0) links[cur].classList.remove('on');
      cur = k;
      const a = links[k];
      a.classList.add('on');
      ind.style.top = `${a.offsetTop}px`;
      ind.style.height = `${a.offsetHeight}px`;
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }

  function initLightbox() {
    const lb = $('#lb');
    if (!lb) return;
    const lbImg = $('#lbImg');
    const lbCap = $('#lbCap');
    const lbClose = $('#lbClose');

    const open = (src, cap) => {
      lbImg.src = src;
      lbCap.textContent = cap || '';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    };

    document.addEventListener('click', (e) => {
      const z = e.target.closest('[data-zoom]');
      if (z) {
        open(z.dataset.zoom, z.dataset.cap || '');
        return;
      }
      const img = e.target.closest('.prose img');
      if (img && !img.closest('a') && !img.closest('.inline-fig')) {
        open(img.currentSrc || img.src, img.alt || '');
      }
    });

    lbClose?.addEventListener('click', close);
    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.classList.contains('lightbox-stage')) close();
    });
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('open')) close();
    });
  }

  function initArchive() {
    const sf = $('#sf');
    const catFilter = $('#catFilter');
    const idxYears = $('#idxYears');
    if (!idxYears || (!sf && !catFilter)) return;

    const input = $('#sq');
    const snote = $('#snote');
    const latestStrip = $('#latestStrip');
    const idxEmpty = $('#idxEmpty');
    const rows = $$('.idx-list li', idxYears).map((li) => ({
      li,
      url: li.dataset.url || $('a', li)?.getAttribute('href') || '',
      cat: li.dataset.cat || '',
      tEl: $('.t', li),
      title: $('.t', li)?.textContent || '',
    }));

    const params = new URLSearchParams(location.search);
    let cat = params.get('cat') || '全部';
    if (catFilter && !$$('button', catFilter).some((b) => b.dataset.cat === cat)) {
      cat = '全部';
    }
    if (input && params.get('q')) {
      input.value = params.get('q');
    }

    let index = null;
    let debounceTimer = 0;

    const loadIndex = () => index || (index = fetch('/search.json').then((r) => r.json()).catch(() => []));
    const makeRe = (terms) => new RegExp(terms.map((t) => esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gi');
    const highlight = (str, terms) => esc(str).replace(makeRe(terms), '<mark>$&</mark>');

    const syncUrl = (q) => {
      const sp = new URLSearchParams();
      if (q) sp.set('q', q);
      if (cat !== '全部') sp.set('cat', cat);
      const qs = sp.toString();
      history.replaceState(null, '', qs ? `${location.pathname}?${qs}` : location.pathname);
    };

    const syncCatButtons = () => {
      if (!catFilter) return;
      $$('button', catFilter).forEach((b) => b.classList.toggle('on', b.dataset.cat === cat));
    };

    async function render() {
      const q = input ? input.value.trim() : '';
      const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      syncCatButtons();
      syncUrl(q);

      let byUrl = null;
      if (terms.length) {
        const posts = await loadIndex();
        if (input && input.value.trim() !== q) return;
        byUrl = new Map(posts.map((p) => [p.url, p]));
      }

      let matched = 0;
      for (const r of rows) {
        r.tEl.textContent = r.title;
        $('.hit', r.li)?.remove();
        const catOk = cat === '全部' || r.cat === cat;
        if (!catOk) {
          r.li.classList.add('miss');
          continue;
        }
        if (!terms.length) {
          r.li.classList.remove('miss');
          matched++;
          continue;
        }
        const p = byUrl?.get(r.url);
        const hay = p ? [p.title, ...(p.cats || []), ...(p.tags || []), p.text || ''].join(' ').toLowerCase() : `${r.title} ${r.cat}`.toLowerCase();
        const ok = terms.every((t) => hay.includes(t));
        r.li.classList.toggle('miss', !ok);
        if (!ok) continue;
        matched++;
        r.tEl.innerHTML = highlight(r.title, terms);
        const rest = terms.filter((t) => !r.title.toLowerCase().includes(t));
        if (p && p.text && rest.length) {
          const at = p.text.toLowerCase().indexOf(rest[0]);
          if (at >= 0) {
            const s = Math.max(0, at - 28);
            const e = Math.min(p.text.length, at + rest[0].length + 48);
            const hit = document.createElement('span');
            hit.className = 'hit';
            hit.innerHTML = `${s ? '…' : ''}${highlight(p.text.slice(s, e), terms)}${e < p.text.length ? '…' : ''}`;
            r.li.append(hit);
          }
        }
      }

      for (const sec of $$('.idx-year', idxYears)) {
        const count = $$('li:not(.miss)', sec).length;
        sec.classList.toggle('miss', !count);
        const small = $('.yr small', sec);
        if (small) small.textContent = `${String(count).padStart(2, '0')} 篇`;
      }

      const filtering = terms.length > 0 || cat !== '全部';
      if (latestStrip) latestStrip.classList.toggle('off', filtering);
      if (idxEmpty) idxEmpty.hidden = matched > 0;
      if (snote) {
        snote.textContent = filtering ? `${matched} 篇命中${cat !== '全部' ? ' · ' + cat : ''}` : '';
      }
    }

    catFilter?.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      cat = b.dataset.cat;
      render();
    });

    if (input) {
      input.addEventListener('focus', loadIndex, { once: true });
      input.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(render, 150);
      });
    }
    sf?.addEventListener('submit', (e) => {
      e.preventDefault();
      clearTimeout(debounceTimer);
      render();
    });

    if (cat !== '全部' || (input && input.value.trim())) {
      render();
    }
  }

  function initGlitch() {
    if (calm) return;
    for (const el of $$('.glitch')) {
      const next = (wait) => setTimeout(() => {
        if (!document.hidden && el.offsetParent) {
          el.classList.add('on');
          setTimeout(() => {
            el.classList.remove('on');
            next(2500 + Math.random() * 4500);
          }, 500);
        } else {
          next(2000);
        }
      }, wait);
      next(1200);
    }
  }

  function initCounters() {
    const els = $$('[data-count], [data-n]');
    if (!els.length) return;
    if (calm || !('IntersectionObserver' in window)) {
      els.forEach((el) => {
        const to = +(el.dataset.count ?? el.dataset.n);
        if (!Number.isNaN(to)) el.textContent = String(to);
      });
      return;
    }
    const io = new IntersectionObserver((es) => {
      es.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const el = entry.target;
        const to = +(el.dataset.count ?? el.dataset.n);
        if (Number.isNaN(to)) return;
        const t0 = performance.now();
        const step = (t) => {
          const k = Math.min(1, (t - t0) / 1100);
          el.textContent = String(Math.round(to * (1 - (1 - k) ** 3)));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  }

  function initReveal() {
    const els = $$('.rv');
    if (!els.length || calm || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('rv-on');
    const io = new IntersectionObserver((es) => {
      let k = 0;
      for (const e of es) {
        if (!e.isIntersecting) continue;
        e.target.style.setProperty('--d', `${Math.min(k++, 6) * 80}ms`);
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
  }

  function initJump() {
    document.addEventListener('click', (e) => {
      const j = e.target.closest('[data-jump]');
      if (!j) return;
      const target = document.getElementById(j.dataset.jump);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    });
  }

  function initPrefetch() {
    if (!hover || navigator.connection?.saveData) return;
    if (typeof HTMLScriptElement !== 'undefined' && typeof HTMLScriptElement.supports === 'function' && HTMLScriptElement.supports('speculationrules')) {
      return;
    }
    const seen = new Set();
    document.addEventListener('pointerover', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || a.hasAttribute('download') || a.target === '_blank') return;
      let u;
      try {
        u = new URL(a.getAttribute('href'), location.href);
      } catch {
        return;
      }
      if (u.origin !== location.origin) return;
      if (u.pathname === location.pathname && u.search === location.search) return;
      if (/^\/(?:api|demo|github)\//.test(u.pathname)) return;
      const key = u.pathname + u.search;
      if (seen.has(key)) return;
      seen.add(key);
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.as = 'document';
      link.href = key;
      document.head.append(link);
    }, { passive: true });
  }

  initHeader();
  initScroll();
  initFx();
  initToc();
  initLightbox();
  initArchive();
  initGlitch();
  initCounters();
  initReveal();
  initJump();
  initPrefetch();
})();
