/**
 * main.js — entry point (ES module).
 *
 * Orquesta el progressive enhancement de Solaria Retreat:
 *
 *   1. Marca el documento como "JS activo" y resuelve los assets contra el manifest
 *      (modo demo si algun asset != ready). Esto SIEMPRE corre (barato, sin libs).
 *   2. Decide si se anima: si prefers-reduced-motion -> NO se carga GSAP/Lenis; la
 *      pagina queda estatica y completa (AC-PE-2). Si JS esta off, este modulo ni
 *      corre y el estado base del CSS muestra todo (AC-PE-1).
 *   3. Si procede, carga DIFERIDA (import dinamico, no bloquea LCP) de GSAP +
 *      ScrollTrigger via import map con SRI, monta Lenis + la coreografia + el video.
 *   4. ScrollTrigger.refresh() tras fuentes + imagenes (evita desincronizar pin/scrub
 *      por reflow tardio). Re-refresh en resize (debounced).
 *   5. Limpieza en pagehide (kill de timelines/ScrollTrigger, destroy de Lenis).
 *
 * Modo ?debug: overlay de FPS en pantalla (el QA headless no mide fps con GPU
 * software; el overlay permite verificacion manual de 60fps, AC-PERF-4).
 */

import { resolveAssets } from './assets.js';
import { shouldAnimate, supportsCinematicScroll } from './reduced-motion.js';

/* -------------------------------------------------------------------------- */
/*  1. JS activo + nav scrolled + resolver de assets (siempre)                */
/* -------------------------------------------------------------------------- */

const root = document.documentElement;
document.body.classList.remove('no-js-fallback');

// Nav: fondo solido al hacer scroll (mejora barata, no depende de GSAP).
const nav = document.getElementById('nav');
if (nav) {
  const onNavScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onNavScroll();
  window.addEventListener('scroll', onNavScroll, { passive: true });
}

// Resolver de assets: modo demo si alguno no esta ready. No bloquea nada.
const assetsP = resolveAssets();

/* -------------------------------------------------------------------------- */
/*  2. Decision de animacion                                                  */
/* -------------------------------------------------------------------------- */

if (!shouldAnimate()) {
  // reduced-motion: contenido estatico, sin scroll-jacking, sin video autoplay.
  // El CSS (.js-anim ausente) ya deja todo visible; no marcamos .js-anim.
  // eslint-disable-next-line no-console
  console.info('[solaria] reduced-motion activo: animaciones desactivadas, contenido estatico.');
} else {
  // Marcamos js-anim ANTES de pintar estados iniciales para evitar FOUC: el CSS
  // aplica los estados ocultos solo bajo html.js-anim, y GSAP los revela al scrollear.
  root.classList.add('js-anim');
  boot();
}

/* -------------------------------------------------------------------------- */
/*  3-5. Bootstrap de la coreografia (lazy)                                   */
/* -------------------------------------------------------------------------- */

async function boot() {
  const debug = new URLSearchParams(location.search).has('debug');
  const cinematic = supportsCinematicScroll();

  let gsap, ScrollTrigger, scrollBundle, choreo, videoCtl;

  try {
    // Carga diferida con SRI (via import map). No bloquea el LCP textual.
    const [{ gsap: g }, stMod] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    gsap = g;
    ScrollTrigger = stMod.ScrollTrigger || stMod.default;
    gsap.registerPlugin(ScrollTrigger);
  } catch (err) {
    // Si GSAP no carga (CDN caido, SRI fallido en Chromium): degradar a estatico.
    // Quitamos js-anim -> el CSS revela todo el contenido (no se queda oculto).
    root.classList.remove('js-anim');
    // eslint-disable-next-line no-console
    console.warn('[solaria] GSAP/ScrollTrigger no disponible; contenido estatico.', err);
    return;
  }

  const [{ setupScroll }, { buildChoreography }, { setupVideo }] = await Promise.all([
    import('./scroll.js'),
    import('./choreo.js'),
    import('./video.js'),
  ]);

  scrollBundle = await setupScroll(gsap, ScrollTrigger);
  choreo = buildChoreography(gsap, ScrollTrigger, cinematic);
  videoCtl = setupVideo(true);

  // refresh tras assets + fuentes + imagenes para recalcular pin/scrub sin desfase.
  const refreshSoon = () => scrollBundle.refresh();
  await assetsP;
  refreshSoon();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshSoon).catch(() => {});
  }
  window.addEventListener('load', refreshSoon, { once: true });
  // refresh cuando cada imagen sin cachear termine de decodificar.
  document.querySelectorAll('img').forEach((img) => {
    if (!img.complete) img.addEventListener('load', refreshSoon, { once: true });
  });

  // Resize debounced -> refresh (la spec lo exige: recalcular posiciones).
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(refreshSoon, 200);
  }, { passive: true });

  /* ---- FPS overlay (?debug): verificacion manual de 60fps (AC-PERF-4) ---- */
  const fpsOverlay = debug ? startFpsOverlay() : null;

  /* ---- Cleanup en salida de pagina (sin fugas) ---- */
  window.addEventListener('pagehide', () => {
    try { choreo && choreo.dispose(); } catch { /* noop */ }
    try { videoCtl && videoCtl.dispose(); } catch { /* noop */ }
    try { scrollBundle && scrollBundle.dispose(); } catch { /* noop */ }
    try { fpsOverlay && fpsOverlay.dispose(); } catch { /* noop */ }
  }, { once: true });
}

/* -------------------------------------------------------------------------- */
/*  Overlay de FPS (solo ?debug)                                              */
/* -------------------------------------------------------------------------- */

/**
 * Monta el overlay de FPS y devuelve un control con dispose() que cancela el
 * rAF y retira el nodo. Sin dispose, el rAF queda huerfano en bfcache (pagehide).
 * @returns {{ dispose: () => void }}
 */
function startFpsOverlay() {
  const el = document.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText =
    'position:fixed;top:8px;left:8px;z-index:9999;font:600 13px/1.4 monospace;' +
    'background:rgba(20,17,13,.82);color:#e9c071;padding:6px 10px;border-radius:6px;' +
    'pointer-events:none;';
  el.textContent = 'fps --';
  document.body.appendChild(el);

  let frames = 0;
  let last = performance.now();
  let min = Infinity;
  let rafId = 0;

  const tick = (now) => {
    frames++;
    const elapsed = now - last;
    if (elapsed >= 500) {
      const fps = Math.round((frames * 1000) / elapsed);
      if (fps < min) min = fps;
      el.textContent = `fps ${fps} · min ${min === Infinity ? '--' : min} · ${
        supportsCinematicScroll() ? 'cinematic' : 'movil'
      }`;
      frames = 0;
      last = now;
    }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  const dispose = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    el.remove();
  };

  return { dispose };
}
