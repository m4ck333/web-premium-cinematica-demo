/**
 * reduced-motion.js
 *
 * Guarda unica de "se permite animar?". Centraliza la decision de progressive
 * enhancement para que el resto de modulos no la repita:
 *
 *   - prefers-reduced-motion: reduce  -> NO se anima (AC-PE-2). Contenido estatico,
 *     sin Lenis/ScrollTrigger, video no auto-reproduce.
 *   - JS deshabilitado -> este modulo ni siquiera corre; el estado base del HTML/CSS
 *     ya muestra todo (AC-PE-1).
 *
 * Tambien expone la deteccion de "movil/touch sin precision" para degradar pin/scrub
 * a reveals simples en touch (regla de la spec, seccion 5).
 */

/** @returns {boolean} true si el usuario pidio reducir movimiento. */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Desktop/tablet con puntero fino -> pin/scrub. Movil/touch -> reveals simples.
 * Usamos pointer:fine + ancho minimo; evita scroll-jacking incomodo en touch.
 * @returns {boolean}
 */
export function supportsCinematicScroll() {
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const wideEnough = window.matchMedia('(min-width: 768px)').matches;
  return finePointer && wideEnough;
}

/**
 * Decision global de animacion. Si devuelve false, NO se inicializa nada de motion;
 * la pagina se queda en su estado base (todo visible).
 * @returns {boolean}
 */
export function shouldAnimate() {
  return !prefersReducedMotion();
}
