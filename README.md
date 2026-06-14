# Solaria Retreat — Web premium cinematica (piloto B1)

Sitio de una sola pagina (long-scroll) con **scroll cinematografico nivel Awwwards**
(GSAP + ScrollTrigger + Lenis) construido sobre **media generada por IA** (4 imagenes +
1 video) con derechos comerciales. Marca ficticia: **Solaria Retreat**, un santuario de
bienestar costero en la Costa Brava.

Es el **piloto B1** del departamento 1-Desarrollo: prueba la capacidad `motion-engineer`
alimentada por assets IA. Hermano del piloto B2 (`web-premium-3d-generativo`, Brasa Norte,
cero bitmaps). El contrato vinculante es [`architecture.md`](./architecture.md).

## Caracteristicas

- **Zero-build**: se sirve abriendo `index.html`. Sin bundler, sin paso de compilacion.
- **Progressive enhancement**: contenido completo y legible **sin JS**; `prefers-reduced-motion`
  desactiva el scroll-jacking.
- **LCP textual**: el `<h1>` del hero es el LCP (no la imagen ni el video).
- **Imagenes** AVIF + WebP via `<picture>` con lazy-load (salvo hero); **video** loop con
  `poster` + IntersectionObserver (play/pause solo en viewport).
- **GSAP/ScrollTrigger/Lenis** por CDN ESM (jsDelivr) con **SRI** en el import map.
- **Mecanismo de assets** `data-asset-id` -> `assets/manifest.json` con **modo demo** y
  **guardia anti-produccion** (`scripts/check-assets-ready.sh`).

## Como correr en local

Zero-build, pero necesita servirse por HTTP (los ES modules y el `fetch` del manifest no
funcionan con `file://`). Cualquier servidor estatico vale:

```bash
cd web-premium-cinematica
python3 -m http.server 8080
# luego abre http://localhost:8080/
```

- **Overlay de FPS** (verificacion manual de 60fps): abre `http://localhost:8080/?debug`.
  Muestra fps actuales + minimo. Util porque el QA headless no mide fps con GPU software.
- **Probar sin JS** (AC-PE-1): desactiva JavaScript en el navegador y recarga -> toda la
  pagina debe verse completa y en orden.
- **Probar reduced-motion** (AC-PE-2): en Brave/Chrome DevTools -> Rendering -> "Emulate CSS
  prefers-reduced-motion: reduce" -> no debe haber pin/scrub/parallax y el video no auto-reproduce.

## Como desplegar (GitHub Pages)

1. **Guardia obligatoria antes de deploy** (AC-DEMO-2):
   ```bash
   bash scripts/check-assets-ready.sh   # debe salir 0; bloquea si hay pending/stock o falta un fichero
   ```
2. Push a la rama de Pages (estatico puro, raiz del repo). No hay artefacto que construir.

## Estructura

```
web-premium-cinematica/
├── architecture.md          contrato SDD (fuente de verdad)
├── README.md                este fichero
├── gate-log.md              audit trail de los gates
├── robots.txt · sitemap.xml SEO
├── .gitignore
├── index.html               markup semantico + CSS critico inline + import map (SRI)
├── css/styles.css           paleta/tipografia, secciones, grano/vignette, reduced-motion
├── src/
│   ├── main.js              entry: PE, carga diferida de libs, refresh, debug overlay
│   ├── assets.js            resolver manifest -> picture/video + modo demo
│   ├── scroll.js            Lenis + ScrollTrigger (degrada a scroll nativo)
│   ├── choreo.js            timelines: hero scrub, manifiesto pin, reveals, parallax
│   ├── video.js            IntersectionObserver play/pause del loop
│   └── reduced-motion.js    guardas de animacion (reduced-motion + touch)
├── assets/
│   ├── manifest.json        contrato id -> {src, type, estado, ratio, alt, poster?}
│   ├── PROCEDENCIA.md        procedencia + licencias de los 5 assets IA (gate de Legal)
│   └── *.avif *.webp *.mp4   los 4 imagenes (AVIF+WebP) + 1 video
└── scripts/
    └── check-assets-ready.sh guardia anti-produccion (AC-DEMO-2)
```

## Notas del piloto

- **Assets IA**: Leonardo.ai (free tier), generados 2026-06-15. Procedencia y licencias en
  `assets/PROCEDENCIA.md`. **Caveat**: en free tier las generaciones son publicas / licencia
  no exclusiva; valido para piloto interno, para cliente real se recomienda plan de pago.
- **SRI**: el `integrity` del import map solo lo verifican motores Chromium/Edge (Brave es el
  target). Firefox lo ignora (decision consciente del piloto, igual que B2). Ademas, los
  sub-imports relativos de GSAP no llevan SRI (limitacion del CDN ESM); el mitigante completo
  seria bundle a `vendor/`. Detalle en el comentario del import map en `index.html`.
- **No hay formulario** (AC-SCOPE-2): GATE 3 (security) no aplica. Si se anadiera, pasaria a
  obligatorio (ver `architecture.md` seccion 9).

Piloto interno de demostracion. Caso ficticio. Sin datos reales de clientes.
