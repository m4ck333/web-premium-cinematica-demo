/**
 * scroll.js
 *
 * Integracion Lenis (smooth scroll con fisica) + GSAP ScrollTrigger. Patron canonico:
 *
 *   1. lenis.on('scroll', ScrollTrigger.update)  -> ScrollTrigger se entera del scroll
 *      suavizado de Lenis (no del scroll nativo del navegador).
 *   2. gsap.ticker.add(t => lenis.raf(t * 1000))  -> un SOLO rAF (el de GSAP) pilota
 *      Lenis; evitamos dos bucles rAF compitiendo (jank). lagSmoothing(0) para que el
 *      tiempo de GSAP sea real (Lenis ya integra su propio delta).
 *
 * Degradacion (la spec lo exige): si Lenis falla al cargar/instanciar, se cae a scroll
 * NATIVO y ScrollTrigger sigue funcionando con el scroll del navegador. La pagina NUNCA
 * se queda sin poder scrollear por culpa del smooth scroll.
 *
 * Cleanup: dispose() mata Lenis, quita el ticker y revierte ScrollTrigger -> sin fugas
 * (relevante si en el futuro esto vive en una SPA).
 */

/**
 * @typedef {Object} ScrollBundle
 * @property {import('lenis').default|null} lenis
 * @property {() => void} refresh   Recalcula posiciones de ScrollTrigger.
 * @property {() => void} dispose   Limpieza total.
 */

/**
 * @param {typeof import('gsap').gsap} gsap
 * @param {typeof import('gsap/ScrollTrigger').ScrollTrigger} ScrollTrigger
 * @returns {Promise<ScrollBundle>}
 */
export async function setupScroll(gsap, ScrollTrigger) {
  /** @type {import('lenis').default|null} */
  let lenis = null;
  /** @type {((time:number)=>void)|null} */
  let tickerFn = null;

  try {
    const { default: Lenis } = await import('lenis');
    lenis = new Lenis({
      duration: 1.1,            // suavidad; mas alto = mas "deslizamiento"
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      // En touch dejamos el smooth suave; el pin/scrub fuerte solo va en desktop (choreo).
    });

    lenis.on('scroll', ScrollTrigger.update);

    tickerFn = (time) => { lenis && lenis.raf(time * 1000); };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
  } catch (err) {
    // Degradacion: sin Lenis, scroll nativo. ScrollTrigger usa el scroll del navegador.
    // eslint-disable-next-line no-console
    console.warn('[solaria] Lenis no disponible; scroll nativo activo.', err);
    lenis = null;
  }

  const refresh = () => ScrollTrigger.refresh();

  const dispose = () => {
    if (tickerFn) { gsap.ticker.remove(tickerFn); tickerFn = null; }
    if (lenis) { lenis.destroy(); lenis = null; }
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };

  return { lenis, refresh, dispose };
}
