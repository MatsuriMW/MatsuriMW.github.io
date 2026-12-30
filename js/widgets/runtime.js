(function () {
  'use strict';

  var reducedQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function isReducedMotion() {
    return Boolean(reducedQuery && reducedQuery.matches);
  }

  function onReducedMotion(cb) {
    if (!reducedQuery || typeof cb !== 'function') return function () {};
    var handler = function (e) { cb(Boolean(e.matches)); };
    if (typeof reducedQuery.addEventListener === 'function') {
      reducedQuery.addEventListener('change', handler);
      return function () { reducedQuery.removeEventListener('change', handler); };
    }
    reducedQuery.addListener(handler);
    return function () { reducedQuery.removeListener(handler); };
  }

  function whenActive(fn) {
    if (typeof fn !== 'function') return;
    if (document.prerendering) {
      document.addEventListener('prerenderingchange', fn, { once: true });
      return;
    }
    fn();
  }

  function observeVisibility(el, handlers) {
    var onEnter = handlers && handlers.onEnter;
    var onLeave = handlers && handlers.onLeave;
    var inView = true;
    var active = null;

    function sync() {
      var next = inView && !document.hidden;
      if (next === active) return;
      active = next;
      if (next && typeof onEnter === 'function') onEnter();
      if (!next && typeof onLeave === 'function') onLeave();
    }

    var io = null;
    if (typeof IntersectionObserver === 'function' && el) {
      io = new IntersectionObserver(function (entries) {
        if (!entries.length) return;
        inView = entries[entries.length - 1].isIntersecting;
        sync();
      });
      io.observe(el);
    }
    document.addEventListener('visibilitychange', sync);
    sync();

    return function () {
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }

  function bindCanvas(canvas, drawFn) {
    if (!canvas || typeof drawFn !== 'function') return function () {};
    var ctx = canvas.getContext('2d');
    var dprQuery = null;
    var disposed = false;

    function resizeAndDraw() {
      if (disposed) return;
      var rect = canvas.getBoundingClientRect();
      var w = Math.max(1, Math.round(rect.width));
      var h = Math.max(1, Math.round(rect.height));
      var dpr = Math.max(1, window.devicePixelRatio || 1);
      var pw = Math.round(w * dpr);
      var ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFn({ ctx: ctx, width: w, height: h, dpr: dpr });
    }

    function watchDpr() {
      if (disposed || typeof window.matchMedia !== 'function') return;
      var dpr = window.devicePixelRatio || 1;
      dprQuery = window.matchMedia('(resolution: ' + dpr + 'dppx)');
      var onChange = function () {
        if (dprQuery.removeEventListener) dprQuery.removeEventListener('change', onChange);
        resizeAndDraw();
        watchDpr();
      };
      if (dprQuery.addEventListener) dprQuery.addEventListener('change', onChange);
    }

    var ro = null;
    if (typeof ResizeObserver === 'function') {
      ro = new ResizeObserver(resizeAndDraw);
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resizeAndDraw);
    }
    watchDpr();
    resizeAndDraw();

    return function () {
      disposed = true;
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resizeAndDraw);
    };
  }

  function bindDrag(el, handlers) {
    if (!el) return function () {};
    var dragging = false;

    function onDown(e) {
      dragging = true;
      if (typeof el.setPointerCapture === 'function') {
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      }
      if (handlers && typeof handlers.onStart === 'function') handlers.onStart(e);
    }

    function onMove(e) {
      if (!dragging) return;
      if (handlers && typeof handlers.onMove === 'function') handlers.onMove(e);
    }

    function onUp(e) {
      if (!dragging) return;
      dragging = false;
      if (handlers && typeof handlers.onEnd === 'function') handlers.onEnd(e);
    }

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);

    return function () {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
    };
  }

  function mountOne(root, mountFn) {
    if (!root || root.dataset.iwMounted === '1') return;
    var stage = root.querySelector('.iw-stage');
    var controls = root.querySelector('.iw-controls');
    if (!stage || !controls) return;
    try {
      mountFn({
        root: root,
        stage: stage,
        controls: controls,
        caption: root.dataset.caption || '',
        isReducedMotion: isReducedMotion,
        onReducedMotion: onReducedMotion,
        observeVisibility: observeVisibility,
        bindCanvas: bindCanvas,
        bindDrag: bindDrag,
        whenActive: whenActive,
      });
      root.dataset.iwMounted = '1';
    } catch (err) {
      console.error('[matsuri-widget] mount failed:', root.dataset.widget, err);
    }
  }

  function register(name, mountFn) {
    if (!name || typeof mountFn !== 'function') return;
    function init() {
      whenActive(function () {
        var nodes = document.querySelectorAll('[data-widget="' + name + '"]');
        for (var i = 0; i < nodes.length; i += 1) {
          mountOne(nodes[i], mountFn);
        }
      });
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
      init();
    }
  }

  window.MATSURI_WIDGETS = {
    register: register,
    isReducedMotion: isReducedMotion,
    onReducedMotion: onReducedMotion,
    observeVisibility: observeVisibility,
    bindCanvas: bindCanvas,
    bindDrag: bindDrag,
    whenActive: whenActive,
  };
}());
