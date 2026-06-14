/**
 * choreo.js
 *
 * Coreografia de scroll de las 6 secciones. TODO el movimiento usa SOLO
 * transform/opacity (regla Awwwards/performance: cero top/left/width/height/margin).
 * Cada timeline registra su ScrollTrigger; killAll() en dispose() limpia todo.
 *
 * Tramos (spec seccion 5):
 *   0 Hero       -> scrub: zoom-out lento de la imagen de fondo + parallax + entrada del h1.
 *   1 Manifiesto -> pin + scrub: las lineas se "encienden" (opacity/translateY) al avanzar.
 *   2 Rituales   -> reveals escalonados (stagger por tarjeta) + parallax de la imagen vertical.
 *   3 El lugar   -> parallax multicapa (data-speed) entre imagen de fondo y texto.
 *   4 Inmersion  -> hairline solar que se "dibuja" con scrub (scaleX) + fade del titular.
 *   5 Cierre     -> parallax suave de la imagen + reveal del claim/CTA.
 *
 * En touch / movil (no cinematic): el caller pasa cinematic=false -> NO pin/scrub
 * pesado; se hacen reveals simples (igual de accesibles, sin scroll-jacking).
 *
 * @param {typeof import('gsap').gsap} gsap
 * @param {typeof import('gsap/ScrollTrigger').ScrollTrigger} ScrollTrigger
 * @param {boolean} cinematic  true=desktop/tablet (pin/scrub) | false=movil (reveals)
 * @returns {{ dispose: () => void }}
 */
export function buildChoreography(gsap, ScrollTrigger, cinematic) {
  /** @type {Array<ScrollTrigger>} */
  const triggers = [];
  /** @type {Array<gsap.core.Tween|gsap.core.Timeline>} */
  const tweens = [];

  const register = (st) => { if (st) triggers.push(st); return st; };
  const track = (tw) => { tweens.push(tw); return tw; };

  /* ---------------------------------------------------------------------- */
  /*  Reveal generico: cualquier .reveal entra con fade + translateY.        */
  /*  Estado inicial lo pone el CSS (.js-anim); aqui solo lo llevamos a 0.    */
  /*  EXCLUIDOS los elementos con coreografia propia: los .reveal del         */
  /*  .hero-title (entrada inmediata del h1) y las .m-line del manifiesto     */
  /*  (timeline del pin con scrub). Animarlos aqui Y alli = dos tweens        */
  /*  compitiendo por opacity/y -> glitch en los primeros frames.            */
  /* ---------------------------------------------------------------------- */
  document.querySelectorAll('.reveal:not(.hero-title .reveal):not(.m-line)').forEach((el) => {
    track(gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: register(ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
      })),
      paused: false,
    }));
  });

  /* ---------------------------------------------------------------------- */
  /*  0 · HERO — scrub: la imagen de fondo hace zoom-out + parallax lento.    */
  /*  El h1 entra (las .line se destapan). LCP = texto, nunca la imagen.      */
  /* ---------------------------------------------------------------------- */
  const heroImg = document.querySelector('.hero__media img');
  const heroLines = document.querySelectorAll('.hero-title .reveal');

  // Entrada del titular (no scrub: ocurre al cargar, rapido, para no penalizar LCP).
  // Restaura opacity ademas de y: estos .reveal estan EXCLUIDOS del bucle generico
  // (su estado base CSS bajo .js-anim es opacity:0 + translateY), asi que esta es
  // su unica coreografia y debe llevarlos al estado final completo.
  if (heroLines.length) {
    track(gsap.to(heroLines, {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.12,
      delay: 0.1,
    }));
  }

  if (cinematic && heroImg) {
    // Scrub: zoom-out de 1.06 -> 1.0 + parallax vertical sutil mientras se hace scroll
    // por el hero. Solo transform (scale + translateY).
    track(gsap.fromTo(heroImg,
      { scale: 1.06, yPercent: 0 },
      {
        scale: 1.0, yPercent: 8, ease: 'none',
        scrollTrigger: register(ScrollTrigger.create({
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        })),
      },
    ));
  }

  /* ---------------------------------------------------------------------- */
  /*  1 · MANIFIESTO — pin + scrub: las lineas se encienden secuencialmente.  */
  /* ---------------------------------------------------------------------- */
  const manifiestoLines = document.querySelectorAll('.manifiesto__text .m-line');
  if (manifiestoLines.length) {
    if (cinematic) {
      const tl = gsap.timeline({
        scrollTrigger: register(ScrollTrigger.create({
          trigger: '#manifiesto',
          start: 'top top',
          end: '+=120%',         // pin durante ~120% del viewport
          scrub: 0.5,
          pin: true,
          pinSpacing: true,
        })),
      });
      manifiestoLines.forEach((line) => {
        tl.to(line, { opacity: 1, ease: 'none', duration: 1 })
          .to(line, { opacity: 1, duration: 0.4 }); // breve sostenido entre lineas
      });
      track(tl);
    } else {
      // Movil: reveal simple, sin pin.
      track(gsap.to(manifiestoLines, {
        opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out',
        scrollTrigger: register(ScrollTrigger.create({
          trigger: '#manifiesto', start: 'top 70%', once: true,
        })),
      }));
    }
  }

  /* ---------------------------------------------------------------------- */
  /*  2 · RITUALES — reveals escalonados (batch) + parallax de imagen vert.   */
  /* ---------------------------------------------------------------------- */
  const ritualCards = gsap.utils.toArray('.ritual');
  if (ritualCards.length) {
    // Batch: agrupa entradas cercanas para un stagger natural (< 600ms grupo).
    ScrollTrigger.batch(ritualCards, {
      start: 'top 85%',
      onEnter: (batch) => track(gsap.to(batch, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        stagger: 0.12, overwrite: true,
      })),
      once: true,
    });
    // batch() crea triggers internos; los recogemos para el cleanup.
    ScrollTrigger.getAll().forEach((st) => {
      if (!triggers.includes(st) && ritualCards.includes(st.trigger)) triggers.push(st);
    });
  }

  if (cinematic) {
    document.querySelectorAll('[data-parallax]').forEach((layer) => {
      const speed = parseFloat(layer.getAttribute('data-speed') || '0');
      if (!speed) return;
      track(gsap.fromTo(layer,
        { yPercent: -speed * 50 },
        {
          yPercent: speed * 50, ease: 'none',
          scrollTrigger: register(ScrollTrigger.create({
            trigger: layer.closest('section') || layer,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          })),
        },
      ));
    });
  }

  /* ---------------------------------------------------------------------- */
  /*  4 · INMERSION — hairline solar que se dibuja (scaleX) con scrub.        */
  /* ---------------------------------------------------------------------- */
  const rule = document.querySelector('[data-rule]');
  if (rule) {
    // El ancho (120px) lo fija el CSS; aqui SOLO transform (scaleX) -> sin reflow.
    gsap.set(rule, { scaleX: 0, transformOrigin: '50% 50%' });
    if (cinematic) {
      track(gsap.to(rule, {
        scaleX: 1, ease: 'none',
        scrollTrigger: register(ScrollTrigger.create({
          trigger: '#inmersion',
          start: 'top 75%',
          end: 'center center',
          scrub: 0.6,
        })),
      }));
    } else {
      track(gsap.to(rule, {
        scaleX: 1, duration: 0.9, ease: 'power2.out',
        scrollTrigger: register(ScrollTrigger.create({
          trigger: '#inmersion', start: 'top 70%', once: true,
        })),
      }));
    }
  }

  /* ---------------------------------------------------------------------- */
  /*  Cleanup                                                                */
  /* ---------------------------------------------------------------------- */
  const dispose = () => {
    tweens.forEach((tw) => tw && tw.kill());
    triggers.forEach((st) => st && st.kill());
    tweens.length = 0;
    triggers.length = 0;
  };

  return { dispose };
}
