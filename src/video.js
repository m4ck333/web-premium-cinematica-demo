/**
 * video.js
 *
 * Loop de fondo de la seccion Inmersion (AC-IMG-3). Reglas:
 *   - El <video> ya viene del HTML con muted + loop + playsinline + preload="metadata"
 *     + poster (assets/cta-horizonte.avif). El poster protege el visual si el video
 *     tarda o falla (y es lo que se ve con reduced-motion / sin reproducir).
 *   - Solo se reproduce cuando su seccion esta en viewport (IntersectionObserver ->
 *     play()/pause()). Ahorra CPU/bateria y evita decodificar video fuera de pantalla.
 *   - Con reduced-motion: NO auto-reproduce; queda el poster estatico (AC-PE-2).
 *   - play() puede rechazar (politicas de autoplay): se captura sin romper nada;
 *     al estar muted el caso normal es que reproduzca.
 *
 * @param {boolean} animate  false = reduced-motion -> no reproducir, solo poster.
 * @returns {{ dispose: () => void }}
 */
export function setupVideo(animate) {
  const video = /** @type {HTMLVideoElement|null} */ (
    document.querySelector('video[data-asset-id="loop-agua"]')
  );
  const section = document.getElementById('inmersion');

  // Sin video, sin seccion, o reduced-motion: no hacemos nada (queda el poster).
  if (!video || !section || !animate || !('IntersectionObserver' in window)) {
    return { dispose() {} };
  }

  let playing = false;
  const tryPlay = () => {
    if (playing) return;
    const p = video.play();
    if (p && typeof p.then === 'function') {
      p.then(() => { playing = true; }).catch(() => { /* autoplay bloqueado: queda poster */ });
    } else {
      playing = true;
    }
  };
  const pause = () => {
    if (!playing) return;
    video.pause();
    playing = false;
  };

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio > 0.25) tryPlay();
      else pause();
    }
  }, { threshold: [0, 0.25, 0.5] });

  io.observe(section);

  // Pausa dura si la pestana se oculta (no quemar decodificacion en background).
  const onVis = () => { if (document.hidden) pause(); };
  document.addEventListener('visibilitychange', onVis);

  return {
    dispose() {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      pause();
    },
  };
}
