# Architecture — Web Premium Cinematica (scroll) sobre media IA · Solaria Retreat (piloto B1)

> **Tipo**: Spec-Driven Development (SDD). Este documento es el contrato. El
> `motion-engineer` (+`frontend-engineer` para la base estatica) implementa contra esta
> spec; `qa-tester` (GATE 2) verifica contra los **criterios de aceptacion objetivos**
> definidos aqui. NO es un proyecto de cliente real: es el **piloto B1 del departamento
> 1-Desarrollo** que prueba la capacidad `motion-engineer` + skills `gsap-cinematic`,
> `motion-design`, `design-system-premium`, `performance-optimization`, alimentada por
> **assets generados por IA** (Paso 3 del pipeline de assets del CTO, via `ai-media-studio`).
>
> **Hermano**: piloto B2 (`web-premium-3d-generativo`, Brasa Norte) probo el `visual-engineer`
> con CERO bitmaps (Paso 0). B1 es la otra mitad del espectro premium-web: scroll
> cinematografico nivel Awwwards construido SOBRE imagenes y video generados por IA con
> derechos comerciales. Misma vara de estandares (CDN+SRI, zero-build, GitHub Pages,
> Lighthouse 90+, progressive enhancement) que B2.
>
> **Autor**: fullstack-architect (Opus) · **Fecha**: 2026-06-14 · **Estado**: aprobada para implementacion

---

## 1. Objetivo y alcance

### Objetivo
Demostrar que el departamento entrega una **web premium con scroll cinematografico**
(scroll/pin/scrub orquestado con GSAP + ScrollTrigger, nivel Awwwards) construida **a partir
de imagenes y un video generados por IA** con derechos comerciales — sin que esa dependencia
de assets rompa el rendimiento (Lighthouse 90+) ni la accesibilidad (contenido legible sin JS,
`prefers-reduced-motion`). Es la prueba complementaria de B2: alli el reto era "cero foto y
aun asi premium"; aqui el reto es "media IA cinematografica orquestada por scroll, premium y
rapida, con la **minima carga manual** para Mack" (regla dura: 3-4 imagenes + 1 video opcional).

### Por que esta marca (decision deliberada)
Se elige una marca ficticia premium donde **la imagen cinematografica generada por IA es la
decision de assets correcta** (no un parche): un **retiro de bienestar costero de lujo**. Razones:

- Es un negocio cuyo producto **es la atmosfera** (luz, mar, calma, ritual) — vive de la
  evocacion visual, justo lo que el scroll cinematografico explota. Una landing de SaaS no
  necesita esto (seria B2/Paso 0); un retiro de lujo SI.
- Es **ficticio**: no existe un local que fotografiar, no hay Instagram que scrapear (Paso 1),
  ni el "cliente" aporta fotos (Paso 2). El **Paso 3 (IA con derechos comerciales)** es la via
  correcta, no un atajo. Encaja exactamente con lo que prueba B1.
- NO reutiliza "Brasa Norte" (que ya tiene dos webs, B2 + el demo estatico): marca nueva,
  paleta y tono distintos, para que el piloto no parezca un re-skin.
- Sector NO regulado (bienestar generico, sin promesas medicas) -> el gate de Legal por
  licencias de assets aplica, pero no escala a "sector regulado" de `licencias.md`.

### Alcance — SI entra
1. **Sitio de una sola pagina (long-scroll)** con **5-6 secciones** encadenadas por una
   coreografia de scroll continua (ver seccion 5): hero con scrub, pin de manifiesto,
   reveal de rituales, parallax de galeria, video en loop de cierre, CTA.
2. **Scroll cinematografico orquestado** con GSAP + ScrollTrigger (+ Lenis para smooth scroll):
   `pin`, `scrub`, parallax por capas, reveals escalonados, progreso de seccion. Nivel Awwwards.
3. **Contenido textual real de la marca** (hero, manifiesto, rituales, sobre el lugar, CTA) en
   **HTML semantico**, legible e indexable, **independiente del JS y de las imagenes**.
4. **3-4 imagenes IA + 1 video corto IA en loop** (maximo), resueltos por `data-asset-id`
   contra `assets/manifest.json`, con **modo demo** (placeholder) mientras Mack no los entrega.
5. **Progressive enhancement completo**: pagina util y bella sin JS; `prefers-reduced-motion`
   desactiva el scroll-jacking; imagenes con lazy-load y formatos modernos; video con `poster`.
6. SEO basico (meta OG, sitemap, robots, JSON-LD `LocalBusiness`/`Resort` minimal).

### Alcance — NO entra (anti-scope-creep, explicito)
- **NO** formulario de contacto/reserva ni envio de datos. El CTA es un enlace `mailto:` o
  ancla a "reserva por telefono/email" — **sin `<form>` que postee**. *Por que*: mantener el
  alcance acotado y dejar **GATE 3 (security) como NO aplicable**, igual que B2. **Si se
  anadiera un formulario, GATE 3 pasa a obligatorio** (ver seccion 9). **Recomendacion firme:
  NO anadir formulario en B1.**
- **NO** backend, base de datos, API, login ni pagos. Sitio 100% estatico.
- **NO** mas de **4 imagenes** y **1 video** (regla dura free-first + carga manual minima).
  Toda riqueza visual adicional se consigue con **CSS** (gradientes editoriales, grano,
  vignette, mascaras, tipografia como grafico) y con la **coreografia de scroll**, no con mas
  assets. Cada asset esta justificado en la seccion 6 (shot list); si un hueco no esta en el
  shot list, se resuelve con CSS, no con un asset nuevo.
- **NO** framework de UI (React/Vue/Svelte) ni bundler obligatorio. Zero-build estatico.
- **NO** i18n: solo castellano.
- **NO** carrusel/galeria infinita, ni reproductor de video con controles (el video es un
  loop de fondo decorativo, `muted` `playsinline` `loop`).
- **NO** musica/audio.
- **NO** soporte legacy mas alla del fallback sin-JS (no se polyfilla ScrollTrigger; si no hay
  JS o el usuario pide reduced-motion, el contenido se muestra estatico y completo).

---

## 2. Decision de marca — Solaria Retreat

> Marca ficticia. **Solaria Retreat** — santuario de bienestar costero · Costa Brava (caso
> ficticio). "Donde el dia se desacelera." Lujo sereno, mediterraneo, mineral y solar.

### Tono y posicionamiento
- **Tono**: sereno, sensorial, premium discreto (lujo que susurra, no que grita). Frases
  cortas, ritmo pausado, segunda persona ("respira", "regresa a ti"). Cero jerga de spa
  barato; cero promesas medicas (no regulado).
- **Personalidad**: mineral + solar + agua. Piedra caliza, lino, luz dorada de tarde, mar en
  calma, sombra fresca. Cinematografico, no postalero.

### Paleta (tokens CSS, nivel de detalle de B2)
```css
:root {
  --noche:     #14110d;  /* casi negro calido, fondos de seccion oscura, texto sobre claro */
  --noche-2:   #211b14;  /* elevacion sobre noche */
  --arena:     #f3ece0;  /* hueso calido, fondo claro dominante, texto sobre oscuro */
  --arena-dim: #cbbfa d; /* arena atenuada -> usar #cbbfad (texto secundario sobre oscuro) */
  --lino:      #e4d8c4;  /* superficie clara secundaria, tarjetas */
  --solar:     #d9a441;  /* acento primario: dorado solar de tarde (CTA, detalles, hairlines) */
  --solar-2:   #e9c071;  /* acento claro: highlights, hover, brillo de borde */
  --salvia:    #6f7d63;  /* acento frio botanico (verde salvia apagado), equilibrio del calido */
  --mar:       #3c5a63;  /* azul-verde mineral profundo, secciones de agua/calma */
}
```
Reglas de contraste (WCAG AA, las verifica GATE 2):
- Texto largo claro = `--arena` (#f3ece0) sobre `--noche` (#14110d) -> ratio ~14:1, AAA.
- Texto largo oscuro = `--noche` sobre `--arena` -> ratio ~14:1, AAA.
- `--solar` (#d9a441) se usa para **acentos y CTA con texto `--noche` encima** (no para texto
  largo claro sobre arena: contraste insuficiente). CTA = fondo solar + texto noche.
- `--arena-dim`/`--lino` solo para texto secundario sobre fondo oscuro, verificando ratio >= 4.5:1.

### Tipografia
- **Display (titulares, serif editorial)**: **Cormorant Garamond** (alto contraste, aire de
  lujo editorial, excelente en tamanos grandes para los grandes titulares del scroll).
- **Texto (sans humanista)**: **Inter** (legibilidad, neutralidad, mismo patron probado en B2).
- **Eyebrow/labels**: Inter en `letter-spacing` amplio, mayusculas, peso 500.
- Carga via **Google Fonts no render-blocking** (mismo patron de B2: `preconnect` +
  `preload` + `media="print" onload` o `font-display: swap`). El LCP es texto, no debe esperar
  a una fuente web bloqueante.

### Logo / marca grafica
- **SVG inline a medida** (wordmark "SOLARIA" en Cormorant + un isotipo: arco solar / semicirculo
  sobre linea de horizonte). Cero bitmap para el logo. **Ningun asset IA se usa como logo**
  (regla de `licencias.md`: el logo se entrega vectorial, no PNG generado).

---

## 3. Decision de Stack

| Capa | Decision | Razon |
|------|----------|-------|
| **Lenguaje** | **JavaScript (ES Modules)** + JSDoc para tipos clave | Matriz de decision: capa web, pieza estatica de una pagina, un/dos devs (motion+frontend), sin logica de negocio compartida -> JS modules basta; TS anadiria build sin payoff. Igual que B2. |
| **Animacion scroll** | **GSAP 3.12+ + ScrollTrigger** (CDN ESM con SRI) | Estandar de facto para scroll cinematografico de produccion; lo dominan `motion-engineer` + skill `gsap-cinematic`. `pin`/`scrub`/`snap` robustos y performantes (transform/opacity, sin layout thrash). |
| **Smooth scroll** | **Lenis 1.x** (CDN, con SRI) integrado con ScrollTrigger | El scrub cinematografico premium necesita scroll suavizado; Lenis es el companion estandar de GSAP. **Debe degradar a scroll nativo** si falla o con reduced-motion (no romper la pagina). |
| **Markup / estilo** | **HTML5 semantico + CSS** (un `index.html` + `css/styles.css`) | Autocontenido, sin framework de UI. Toda la riqueza no-asset (gradientes, grano, vignette, mascaras) se hace en CSS. |
| **Imagenes** | `<picture>` con **AVIF + WebP** (fallback), `loading="lazy"`, `decoding="async"`, `width`/`height` explicitos | Formatos modernos (criterio de aceptacion), lazy-load fuera del hero, sin CLS por dimensiones declaradas. Resueltas por `data-asset-id` -> `manifest.json`. |
| **Video** | un `<video muted loop playsinline preload="metadata">` con **`poster`** (imagen IA) | Loop de fondo decorativo; `poster` protege el LCP/visual si el video tarda o falla. Solo 1 video, peso acotado. |
| **Iconos / logo** | **SVG inline a medida** | Vectorial, cero bitmaps, animable por CSS/GSAP. |
| **Tipografia** | **Google Fonts** (Cormorant Garamond + Inter) no render-blocking | Texto, no asset prohibido; LCP textual rapido. |
| **Carga de libs** | **import map -> CDN ESM** (jsDelivr) con **SRI (`integrity` + `crossorigin` + `referrerpolicy`)** | Mismo patron CDN+SRI que B2. Zero-build = deploy directo a GitHub Pages. Fallback documentado: bundle one-shot con esbuild a `vendor/` si se quisiera reproducibilidad (no default). |
| **Build** | **Ninguno (zero-build)** por defecto | Se sirve `index.html` tal cual. Free-first + GitHub Pages estatico. |
| **Hosting** | **GitHub Pages** (free) | Mismo destino que B2; estatico puro. |

### Por que GSAP/ScrollTrigger y no scroll nativo (CSS scroll-driven animations / IntersectionObserver puro)
**Decision: GSAP + ScrollTrigger + Lenis.** Las animaciones scroll-driven de CSS (2026) cubren
reveals simples, pero el contrato de B1 es **scroll cinematografico nivel Awwwards**: timelines
`scrub` sincronizadas, `pin` de secciones, parallax multicapa coordinado y secuenciacion fina —
terreno donde ScrollTrigger sigue siendo el estandar de produccion robusto cross-browser y el
que dominan el agente y la skill. IntersectionObserver puro no da `scrub` ni `pin` sin reinventar
mal a GSAP. **Coste**: GSAP core + ScrollTrigger + Lenis pesan ~50-70KB gz por CDN; se carga
**defer/lazy** y NO bloquea el LCP textual. Trade-off aceptado y justificado: el wow del scroll es
exactamente lo que prueba B1. (Regla aplicada: el stack mas simple que cumple **los** requisitos —
y el requisito aqui es scroll cinematografico, no reveals basicos.)

### Por que NO un framework (React/Astro/etc.)
Una sola pagina estatica, grafo fijo, sin estado de UI complejo. Un framework arrastra runtime y
build sin payoff y penaliza Lighthouse. Igual que B2: **zero-build estatico**.

---

## 4. Mecanismo de assets — `data-asset-id` + `manifest.json` + modo demo

Mismo patron del **pipeline de assets del CTO** (`1-Desarrollo/CLAUDE.md`, Paso 3 + mecanismo
de sustitucion). Cada hueco visual lleva `data-asset-id` y se resuelve en runtime contra
`assets/manifest.json`. **Cambiar un asset = cambiar una linea del manifest, sin tocar el HTML.**

### Contrato del manifest (forma exacta, alineada con el CTO)
```json
{
  "hero-cala":        { "id": "hero-cala",        "src": "assets/hero-cala.avif",        "type": "image", "estado": "pending", "ratio": "16:9", "alt": "Cala mediterranea al amanecer, luz dorada rasante sobre el agua en calma" },
  "ritual-piedra":    { "id": "ritual-piedra",    "src": "assets/ritual-piedra.avif",    "type": "image", "estado": "pending", "ratio": "4:5",  "alt": "Detalle de piedras calientes y lino sobre superficie de caliza, ritual de bienestar" },
  "arquitectura-luz": { "id": "arquitectura-luz", "src": "assets/arquitectura-luz.avif", "type": "image", "estado": "pending", "ratio": "3:2",  "alt": "Interior minimalista de piedra con haz de luz solar de tarde atravesando el espacio" },
  "cta-horizonte":    { "id": "cta-horizonte",    "src": "assets/cta-horizonte.avif",    "type": "image", "estado": "pending", "ratio": "16:9", "alt": "Horizonte marino al atardecer desde una terraza de piedra, calma absoluta" },
  "loop-agua":        { "id": "loop-agua",        "src": "assets/loop-agua.mp4",         "type": "video", "estado": "pending", "ratio": "16:9", "poster": "assets/cta-horizonte.avif", "alt": "Superficie de agua en calma con reflejos solares moviendose lentamente" }
}
```
- `estado`: `pending` (sin entregar -> modo demo) | `stock` (placeholder temporal Unsplash/Pexels,
  solo para enseñar, **NUNCA produccion**) | `ready` (asset IA final de Mack, con procedencia y
  derechos verificados). **El placeholder NUNCA va a produccion** (criterio AC-DEMO-2).
- El resolver JS lee el manifest, y por cada `[data-asset-id]`:
  - `image` -> inyecta `<picture>` con `srcset` AVIF/WebP + `loading="lazy"` (excepto hero, ver abajo)
    + `width`/`height` del ratio (sin CLS) + `alt` del manifest.
  - `video` -> setea `src` + `poster`; el `<video>` ya esta en el HTML con sus atributos.
  - `estado:"pending"` -> renderiza el **placeholder de modo demo**: bloque CSS con gradiente de
    marca + grano + etiqueta visible `[ASSET PENDIENTE: <id> · <ratio>]`, de modo que la
    composicion y la coreografia de scroll se puedan ver y validar **antes** de tener los assets.
- **El poster del video** reutiliza `cta-horizonte` -> el video no introduce un 5o asset de imagen.

### Modo demo (placeholder) — reglas
- Activado cuando `estado != "ready"`. Visualmente claro de que es un hueco (etiqueta + patron).
- **Guardia anti-produccion (AC-DEMO-2)**: el deploy a produccion exige que **todos** los assets
  esten `ready`; un check (`scripts/check-assets-ready.sh` o grep del manifest) **bloquea** el
  deploy si queda algun `pending`/`stock`. El placeholder y cualquier `stock` jamas se publican.

---

## 5. Estructura de secciones + coreografia de scroll

Long-scroll de 6 secciones. La coreografia es **continua** (transiciones encadenadas, no cortes
secos). Todo el movimiento usa **solo `transform` + `opacity`** (regla Awwwards/performance);
nada que dispare layout/paint costoso. Todas las animaciones tienen guarda `prefers-reduced-motion`.

| # | Seccion | Contenido | Coreografia de scroll | Assets |
|---|---------|-----------|------------------------|--------|
| 0 | **Hero** | Eyebrow "SOLARIA RETREAT · COSTA BRAVA" + `<h1>` "Donde el dia se desacelera" + subcopy + CTA ancla | Imagen hero a `100svh` con **scrub**: leve zoom-out (`scale 1.08 -> 1`) + parallax vertical lento + el `<h1>` (texto, LCP) hace fade/translate sutil al entrar el scroll. Vignette + grano CSS encima para fundir el texto. | `hero-cala` |
| 1 | **Manifiesto (pin)** | Frase-manifiesto larga en Cormorant, partida en lineas | **Pin** de la seccion ~150% viewport: el texto se revela palabra/linea a linea con `scrub` (mask/translate-y por linea). Fondo `--noche`. Sin imagen: tipografia como protagonista. | — (solo CSS) |
| 2 | **Rituales (reveal)** | 3 "rituales" (Agua, Piedra, Silencio) en tarjetas de texto | Reveals escalonados (stagger) al entrar en viewport (ScrollTrigger batch). 1 imagen vertical ancla la seccion con parallax suave. | `ritual-piedra` |
| 3 | **El lugar (parallax)** | Texto "sobre el lugar" + imagen arquitectonica | Parallax multicapa: la imagen `arquitectura-luz` se desplaza a distinta velocidad que el texto (capas `data-speed`), creando profundidad cinematografica. | `arquitectura-luz` |
| 4 | **Inmersion (video loop)** | Frase de cierre emocional sobre video de fondo | `<video>` loop de agua a pantalla completa con `poster`; el texto entra con fade y un hairline `--solar` se dibuja con `scrub`. El video solo se reproduce cuando la seccion esta en viewport (IntersectionObserver -> `play()/pause()`, ahorro de bateria/CPU). | `loop-agua` (+ poster `cta-horizonte`) |
| 5 | **CTA / cierre** | Imagen de horizonte + claim + CTA (`mailto:`/ancla, **sin form**) + footer minimal (legal, RRSS placeholder) | Imagen `cta-horizonte` con leve parallax; CTA con micro-interaccion de hover (transform/opacity). Cierre sereno. | `cta-horizonte` |

### Reglas de la coreografia
- **El contenido textual existe en el DOM ANTES de cualquier animacion** y es legible sin JS
  (las animaciones parten de un estado final-visible y GSAP las lleva al estado inicial solo si
  JS + no-reduced-motion; con `gsap.set` defensivo para no dejar texto oculto si el JS falla a medias).
- **LCP = el `<h1>` del hero** (texto), pintado con CSS inmediato. La imagen hero se decodifica
  con `fetchpriority="high"` pero NO es el LCP element (es fondo); si tarda, el titular ya esta.
- `pin` y `scrub` solo en desktop/tablet; en movil se degradan a reveals simples (rendimiento +
  evitar scroll-jacking incomodo en touch).
- `ScrollTrigger.refresh()` tras carga de fuentes/imagenes para recalcular posiciones (evita
  desincronizacion de pin/scrub por reflow tardio).

### Diagrama de flujo (carga + progressive enhancement)
```mermaid
flowchart TD
  A[Carga HTML semantico + CSS critico inline] --> B[LCP = titular hero en texto, ya visible]
  B --> C{JS habilitado y NO prefers-reduced-motion?}
  C -- No --> F[Pagina estatica completa:\ntodas las secciones visibles, imagenes lazy via picture,\nvideo con poster, contenido y orden intactos]
  C -- Si --> D[Carga diferida GSAP+ScrollTrigger+Lenis por CDN/SRI]
  D --> E[Resolver de assets: manifest.json -> inyecta picture/video por data-asset-id]
  E --> G[ScrollTrigger.refresh tras fuentes+imagenes]
  G --> H[Coreografia: hero scrub, manifiesto pin, reveals, parallax, video en viewport]
  H --> I[Video loop play/pause segun IntersectionObserver de su seccion]
```

---

## 6. Shot list de assets (la regla dura: maximo 4 imagenes + 1 video)

> Cada asset esta justificado: por que existe y por que no se resuelve con CSS. El **video
> reutiliza una imagen como poster**, asi que el total de **piezas que Mack genera = 4 imagenes
> + 1 video = 5 generaciones**, no 6. El resto de la riqueza visual es CSS + scroll.

| `data-asset-id` | Tipo | Seccion | Ratio / resolucion objetivo | Formato entrega | Por que hace falta (no se hace con CSS) |
|-----------------|------|---------|------------------------------|-----------------|------------------------------------------|
| `hero-cala` | Imagen | 0 Hero | **16:9**, 2560×1440 (entregar tambien 1920×1080) | AVIF + WebP | El hero vende la atmosfera de toda la marca en 1s; debe ser fotografico-cinematografico real, no un gradiente. Es el primer impacto y el ancla del scrub. Imposible de evocar solo con CSS sin parecer "plantilla". |
| `ritual-piedra` | Imagen | 2 Rituales | **4:5**, 1280×1600 | AVIF + WebP | Detalle sensorial (textura piedra/lino/luz) que da credibilidad tactil al concepto "ritual". La macro-textura realista no se fabrica con CSS de forma creible. Vertical para anclar la columna de rituales. |
| `arquitectura-luz` | Imagen | 3 El lugar | **3:2**, 1800×1200 | AVIF + WebP | Da escala y "lugar" (interior de piedra con haz de luz). El parallax multicapa necesita una imagen con profundidad real para que el efecto se lea como cine, no como un rectangulo deslizando. |
| `cta-horizonte` | Imagen | 5 CTA (+ poster del video) | **16:9**, 2560×1440 | AVIF + WebP | Cierre emocional (horizonte/atardecer) + **doble uso como `poster` del video** (por eso no contamos un 5o asset de imagen). Reutilizacion deliberada = menos carga manual para Mack. |
| `loop-agua` | **Video** | 4 Inmersion | **16:9**, 1280×720 (720p basta para fondo), 4-6s, loop sin costura, **mudo** | MP4 (H.264) + (opcional WebM) | El unico movimiento "real" del sitio: agua en calma con reflejos solares moviendose. Un loop sutil de video aporta el toque premium "vivo" que ni el scroll ni el CSS dan. Peso acotado, `poster` = `cta-horizonte`. |

**Total que Mack debe generar: 4 imagenes + 1 video.** Si por presupuesto de tiempo Mack solo
genera las imagenes, el video es **opcional**: su seccion degrada con elegancia a la imagen
`poster` estatica (el `<video>` cae a su `poster`), sin romper nada. Por eso el video es el unico
asset marcado opcional en la regla dura.

---

## 7. Criterios de aceptacion OBJETIVOS (GATE 2 — el qa-tester los corre tal cual)

> Todos verificables. Lighthouse con Brave: `CHROME_PATH=$(which brave-browser)`.

**Rendimiento y Web Vitals**
- **AC-PERF-1**: Lighthouse **Performance >= 90** (desktop), via
  `CHROME_PATH=$(which brave-browser) npx lighthouse <url> --preset=desktop --only-categories=performance`. Adjuntar score/JSON.
- **AC-PERF-2**: **LCP < 2.5s** y el **LCP element es textual** (el `<h1>` del hero), NO una imagen
  ni el `<video>`. Verificable en el trace de Lighthouse.
- **AC-PERF-3**: **CLS < 0.1**. Toda `<img>`/`<picture>` y el `<video>` con `width`/`height` (o
  `aspect-ratio`) declarados; las fuentes con `font-display: swap`/preload para no causar shift.
- **AC-PERF-4**: **60fps** en las animaciones de scroll en desktop. Verificacion: DevTools
  Performance (Brave) **>= 55fps sostenidos** durante 5s de scroll por hero+manifiesto+parallax
  (margen sobre 60), sin caidas a <30fps. Todas las animaciones usan **solo `transform`/`opacity`**
  (verificable: cero animacion de `top/left/width/height/margin` en el JS de GSAP).

**Las otras 3 categorias Lighthouse (la regla dura pide >=90 en las 4)**
- **AC-LH-1**: Lighthouse **Accessibility >= 90** (objetivo de marca >= 95).
- **AC-LH-2**: Lighthouse **Best Practices >= 90** (incluye: libs por CDN con SRI, sin errores de
  consola, imagenes con aspect-ratio correcto).
- **AC-LH-3**: Lighthouse **SEO >= 90** (meta description, OG tags, `lang="es"`, titulos, sitemap/robots).

**Assets e imagenes**
- **AC-IMG-1**: imagenes en **formato moderno** servidas via `<picture>` con **AVIF y WebP**
  (verificable: `grep` de `type="image/avif"` y `type="image/webp"` en el HTML generado/inyectado).
- **AC-IMG-2**: **lazy-load** en todas las imagenes **excepto el hero**
  (`loading="lazy"` presente fuera del primer viewport; el hero usa `fetchpriority="high"`).
- **AC-IMG-3**: el `<video>` tiene **`poster`**, `muted`, `loop`, `playsinline`, `preload="metadata"`
  y se reproduce **solo cuando su seccion esta en viewport** (IntersectionObserver -> play/pause).

**Progressive enhancement y accesibilidad**
- **AC-PE-1**: con **JS deshabilitado**, todas las secciones y su contenido textual son visibles,
  legibles y en orden correcto; las imagenes cargan via `<picture>` (`<noscript>` o markup base con
  `src` por defecto del manifest pre-resuelto en build/HTML). Ningun texto queda oculto por estado
  inicial de animacion. (El resolver debe degradar: si no corre, las imagenes deben tener un `src`
  base; alternativamente `<noscript>` con `<img>` por asset.)
- **AC-PE-2**: con `prefers-reduced-motion: reduce`, **se desactiva el scroll-jacking**: no hay
  `pin`/`scrub`/parallax ni Lenis; el contenido aparece estatico y completo; el video no auto-reproduce
  (o muestra solo el `poster`). Verificable forzando la media query en Brave.
- **AC-PE-3**: jerarquia de headings correcta (un solo `<h1>`, `<h2>` por seccion), landmarks
  (`<header><main><section><footer>`), `alt` significativo en cada imagen (tomado del manifest),
  foco visible y orden de tabulacion logico.
- **AC-PE-4**: contraste AA en todo texto (la paleta de seccion 2 lo garantiza; el CTA solar usa
  texto `--noche`). Verificado por Lighthouse A11y + revision manual de los pares de color.

**Modo demo / produccion**
- **AC-DEMO-1**: con `manifest.json` en `pending`, la pagina muestra **placeholders de marca
  legibles** y la coreografia de scroll **funciona** sobre ellos (se puede validar el movimiento
  sin assets finales).
- **AC-DEMO-2 (bloqueante de deploy)**: **ningun placeholder ni asset `stock` llega a produccion**.
  El build/deploy de produccion **falla** si algun asset del manifest no esta `ready`
  (`grep -q '"estado": *"\(pending\|stock\)"' assets/manifest.json` -> si encuentra, **bloquea**).

**Restriccion dura de alcance (cuenta de assets)**
- **AC-SCOPE-1**: el repo contiene **como maximo 4 imagenes IA** (+ sus variantes de formato/resolucion
  del MISMO asset) y **como maximo 1 video IA**. Verificable: el manifest declara exactamente los 5
  `data-asset-id` de la seccion 6; no hay `<img>`/`<picture>`/`background-image:url()` apuntando a
  bitmaps fuera de esos ids. (Iconos/logo = SVG inline, no cuentan; texturas de marca = CSS, no cuentan.)
- **AC-SCOPE-2**: **no existe `<form>`** que postee datos en el repo (mantiene GATE 3 N/A).
  Verificable: `grep -rIn '<form' index.html src/ ; test $? -eq 1`.

---

## 8. Estructura de archivos del repo

```
web-premium-cinematica/
├── architecture.md          ESTE documento (el contrato SDD)
├── README.md                que es, como correr local, como desplegar, nota de piloto B1
├── gate-log.md              audit trail de los gates (desde templates/gate-log.md)
├── .gitignore               node_modules, .DS_Store, dist temporal
├── index.html               markup semantico de las 6 secciones + CSS critico inline + import map
├── css/
│   └── styles.css           paleta/tipografia de marca, layout, gradientes/grano/vignette CSS,
│                            estado base SIN-JS (todo visible), media query reduced-motion
├── src/
│   ├── main.js              entry: deteccion (reduced-motion/JS), carga diferida de libs, init
│   ├── assets.js            resolver: lee manifest.json -> inyecta <picture>/<video> por data-asset-id + modo demo
│   ├── scroll.js            Lenis + ScrollTrigger setup, refresh tras fuentes/imagenes
│   ├── choreo.js            las timelines por seccion (hero scrub, manifiesto pin, reveals, parallax)
│   ├── video.js            IntersectionObserver -> play/pause del loop de la seccion 4
│   └── reduced-motion.js    guarda: si reduce/no-JS -> no animaciones, contenido estatico
├── assets/
│   ├── manifest.json        contrato id -> {src, type, estado, ratio, alt, poster?}
│   ├── PROCEDENCIA.md        registro de procedencia por asset (gate de Legal, ver seccion 9)
│   └── (los .avif/.webp/.mp4 los deposita Mack cuando genere; en repo van solo cuando 'ready')
├── scripts/
│   └── check-assets-ready.sh  bloquea deploy si el manifest tiene pending/stock (AC-DEMO-2)
└── (opcional) vendor/         solo si se opta por bundle reproducible en vez de CDN
```
> El CSS critico (hero, tipografia, layout above-the-fold) va inline en `<head>` para LCP rapido;
> el resto en `css/styles.css`. El `motion-engineer` decide el reparto, pero **el estado base sin
> JS debe mostrar todo el contenido** (AC-PE-1).

---

## 9. Gates que aplican

| Gate | Agente | Modelo | Aplica? | Que verifica |
|------|--------|--------|---------|--------------|
| **Pre-flight** | automatico | — | SI | `bash scripts/preflight.sh <dir>`: sin secrets, sin `.env` versionado, sin `PENDIENTE` sin marcar, `npm audit` si hubiera deps. |
| **GATE 1** | `code-reviewer` | Sonnet (distinto del implementador) | **SI** | Calidad: modularidad ES modules; GSAP/ScrollTrigger/Lenis con `kill()`/cleanup y `ScrollTrigger.refresh()` correcto; solo `transform`/`opacity` animados; **SRI** (`integrity`+`crossorigin`+`referrerpolicy`) en cada `<script>`/import CDN; resolver de assets robusto (degradacion si manifest/imagen falla); sin `innerHTML` con datos externos; patrones de `gsap-cinematic`/`motion-design`; estado base sin-JS intacto. |
| **GATE 2** | `qa-tester` | Sonnet | **SI** | Corre TODOS los AC de la seccion 7: Lighthouse **>=90 en las 4 categorias** (con `CHROME_PATH=$(which brave-browser)`), 60fps, LCP textual <2.5s, CLS <0.1, lazy-load, AVIF/WebP, video poster+viewport, progressive enhancement (sin JS + reduced-motion), modo demo + guardia anti-produccion, AC-SCOPE-1/2. |
| **GATE 2-bis (Legal por licencias)** | `ai-media-studio`/gate de Legal (+ escalado a `6-Legal` si aplica) | — | **SI (especifico de B1)** | Cada asset IA tiene las **3 preguntas de `licencias.md` en SI** (sin watermark, derechos comerciales vigentes, commercial-safe verificado) y su **registro de procedencia** en `assets/PROCEDENCIA.md` (plataforma, modelo, fecha, prompt, terminos+URL, uso permitido). **"Sin watermark" != "derechos comerciales".** Bloqueante: ningun asset sin procedencia verificada pasa a `ready`. |
| **GATE 3** | `security-reviewer` | Opus | **NO** | **No aplica — justificado abajo.** |

### Por que GATE 3 (security) NO aplica (igual que B2)
- **No hay backend, API, base de datos, login ni pagos.** Sitio 100% estatico.
- **No hay `<form>` ni recogida de datos** (AC-SCOPE-2): el CTA es `mailto:`/ancla. No se procesa
  entrada de usuario mas alla de eventos de scroll/resize (sin `eval`, sin `innerHTML` con datos externos).
- **No hay credenciales, tokens ni secretos.**
- Superficie residual = scripts de terceros por CDN (GSAP/ScrollTrigger/Lenis), ya mitigada por
  **SRI + `crossorigin` + `referrerpolicy`**, verificado en GATE 1.

**Conclusion**: no hay vector que justifique el coste de GATE 3. **Si en una iteracion futura se
anade un formulario** (contacto/reserva real, newsletter) **o cualquier endpoint que reciba datos,
GATE 3 pasa a OBLIGATORIO** y esta spec debe revisarse (la marca de "NO entra · NO formulario" de
la seccion 1 es la que mantiene GATE 3 fuera).

---

## 10. Decisiones tecnicas y razon

| Decision | Alternativa descartada | Razon |
|----------|------------------------|-------|
| **GSAP + ScrollTrigger + Lenis** | CSS scroll-driven animations / IntersectionObserver puro | El contrato es scroll cinematografico Awwwards (scrub/pin/parallax coordinado); CSS nativo no cubre scrub/pin robusto cross-browser; es lo que domina el `motion-engineer`. Se carga diferido para no tocar el LCP. |
| **JS modules (no TS)** | TypeScript + build | Pieza estatica, un/dos devs, zero-build; TS no aporta payoff. JSDoc para tipos clave. Igual que B2. |
| **CDN + import map + SRI** | bundler (Vite/esbuild) | Fiel a "estatico como B2" + GitHub Pages directo + free-first. Bundle queda como opcion documentada. |
| **Maximo 4 imagenes + 1 video** | Galeria rica de fotos | Regla dura free-first + carga manual minima de Mack; el resto del impacto se logra con coreografia de scroll + CSS. Cada asset justificado en el shot list. |
| **Poster del video = `cta-horizonte` (reuso)** | Generar una 5a imagen-poster | Menos carga manual; doble uso deliberado de un asset. |
| **LCP textual + imagen hero de fondo** | Hero = imagen a pantalla completa como LCP | Proteger Lighthouse Perf >=90 y LCP <2.5s; el titular en texto se pinta inmediato. |
| **`data-asset-id` + manifest + modo demo** | Hardcodear `src` en el HTML | Patron del CTO: sustituir un asset = una linea; permite enseñar con placeholder antes de tener los assets; guardia anti-produccion. |
| **Sin formulario** | CTA con form de reserva | Mantiene GATE 3 fuera y el alcance acotado (lo que prueba B1 es scroll+media IA, no backend; eso es Piloto A). |
| **Marca nueva (Solaria Retreat)** | Reutilizar Brasa Norte | Brasa Norte ya tiene 2 webs; el piloto debe verse como trabajo nuevo, con tono/paleta distintos donde la imagen cinematografica IA es la decision correcta. |
| **AVIF + WebP via `<picture>`** | un solo JPG | Formatos modernos (criterio de aceptacion) + peso menor = ayuda a Perf y a no penalizar el unico coste de red de assets. |

---

## 11. Estimacion

| Area | Dias | Agente |
|------|------|--------|
| Setup repo, `index.html` semantico de las 6 secciones + CSS de marca (paleta/tipo/grano/vignette) + estado base sin-JS | 0,75 | `frontend-engineer` |
| `assets.js`: resolver manifest -> `<picture>`/`<video>` por `data-asset-id` + modo demo + placeholders | 0,75 | `frontend-engineer` |
| `scroll.js` + `main.js`: Lenis + ScrollTrigger setup, carga diferida con SRI, refresh tras fuentes/imagenes, guarda reduced-motion/no-JS | 0,75 | `motion-engineer` |
| `choreo.js`: hero scrub | 0,5 | `motion-engineer` |
| `choreo.js`: manifiesto pin + reveal por linea | 0,75 | `motion-engineer` |
| `choreo.js`: reveals escalonados (rituales) + parallax multicapa (el lugar) | 1,0 | `motion-engineer` |
| `video.js`: loop con IntersectionObserver play/pause + poster | 0,5 | `motion-engineer` |
| Tuning de rendimiento (60fps, Lighthouse 90+ x4, LCP textual, CLS, lazy-load, AVIF/WebP) | 1,0 | `motion-engineer` |
| SEO (OG, sitemap, robots, JSON-LD) + `check-assets-ready.sh` + README de entrega | 0,5 | `frontend-engineer` |
| **GATE 1** code review | 0,5 | `code-reviewer` (Sonnet) |
| **GATE 2** QA (todos los AC + Lighthouse + 60fps + a11y + demo) | 0,5 | `qa-tester` (Sonnet) |
| **GATE 2-bis** Legal por licencias (procedencia de los 5 assets) | 0,25 | gate `ai-media-studio` / `6-Legal` |
| **Subtotal implementacion** | **~6,25** | motion + frontend |
| **Total con gates** | **~7,5 dias** | |

> Margen recomendado +30% (regla del architect): **~9,75 dias** de buffer. Riesgo principal:
> conseguir Lighthouse >=90 **en las 4 categorias** con un video de fondo y 4 imagenes — mitigado
> por LCP textual, lazy-load, AVIF/WebP, video diferido y `poster`. Riesgo secundario:
> sincronizacion de pin/scrub tras carga tardia de imagenes (mitigado por `ScrollTrigger.refresh()`).
> Dependencia externa: los assets IA de Mack (el desarrollo avanza en **modo demo** sin bloquearse;
> solo el deploy a produccion espera a `ready`).

---

## 12. Handoff al motion-engineer (+ frontend-engineer) — resumen del contrato

1. Implementa **contra esta spec**, no la reinterpretes. Si algo bloquea un criterio de
   aceptacion, escalalo al architect (no lo silencies).
2. **El rendimiento es el contrato**: Lighthouse **>=90 en las 4 categorias** (con
   `CHROME_PATH=$(which brave-browser)`) + **60fps** en el scroll. Ante "mas wow" vs "60fps/90",
   gana el rendimiento (se baja densidad de efectos antes que incumplir).
3. **Progressive enhancement obligatorio**: la pagina debe ser util, completa y bella **sin JS** y
   con **reduced-motion** (sin scroll-jacking). El **LCP es texto** (el `<h1>` del hero).
4. **Solo `transform`/`opacity`** en las animaciones. `pin`/`scrub` desktop/tablet; movil degrada a
   reveals simples. `ScrollTrigger.refresh()` tras fuentes/imagenes.
5. **Assets via `data-asset-id` + `manifest.json`** (forma exacta en seccion 4). Implementa el
   **modo demo** (placeholders de marca) y la **guardia anti-produccion** (`check-assets-ready.sh`):
   el placeholder y cualquier `stock` **NUNCA** van a produccion.
6. **Maximo 4 imagenes + 1 video** (shot list seccion 6). Cualquier otro hueco visual se resuelve
   con CSS (gradientes/grano/vignette/mascaras/tipografia), no con un asset nuevo.
7. **NO anadir formulario** (mantiene GATE 3 N/A). Si el negocio lo exige despues, se revisa la spec
   y GATE 3 pasa a obligatorio.
8. CDN con **SRI** (`integrity`+`crossorigin`+`referrerpolicy`) en GSAP/ScrollTrigger/Lenis.
9. Entrega lista para **GATE 1** (code-reviewer) + **GATE 2** (qa-tester) + **GATE 2-bis** (Legal por
   licencias de assets). GATE 3 no aplica. Deja el `gate-log.md` con las filas correspondientes.

---

## Prompts de generacion IA (para Mack)

> **Como usar esto.** Por cada asset del shot list (seccion 6) tienes abajo un **prompt
> copy-paste**. Para cada uno: (1) abre la **plataforma recomendada** (todas con **derechos
> comerciales** verificados en `ai-media-studio`), (2) **antes de generar el asset comercial,
> confirma los terminos de licencia vigentes ESE dia** (varias plataformas cambiaron politicas
> en Q1 2026), (3) genera 4 variantes y elige, (4) descarga en **AVIF o WebP** (o convierte; el
> video en MP4 H.264), (5) guardalo en `assets/` con el nombre del `src` del manifest y pasa su
> `estado` a `ready`, (6) pegame el prompt+plataforma+fecha y registro la **procedencia** en
> `assets/PROCEDENCIA.md` (gate de Legal). **"Sin watermark" NO es "derechos comerciales"**:
> usa una plataforma de la lista con comercial en SI para el asset FINAL.
>
> **Paleta de marca a inyectar en los prompts** (Solaria Retreat): dorado solar de tarde
> (#d9a441), arena calida / caliza (#f3ece0, #e4d8c4), verde salvia apagado (#6f7d63), azul-verde
> mineral del mar (#3c5a63), negros calidos (#14110d). Look: mediterraneo sereno, cinematografico,
> grano de pelicula sutil, lente anamorfica, NO saturado, NO postalero, NO HDR agresivo.
>
> **Negativos** (donde la plataforma los acepte — Leonardo/Flux): `watermark, text, logo, people
> faces in focus, oversaturated, HDR, plastic look, low-res, jpeg artifacts, busy composition`.

---

### Asset 1 — `data-asset-id: hero-cala` (imagen, hero, 16:9)
**Plataforma recomendada (comercial SI):** **ImagineArt 2.0** (fotorrealismo limpio) o **Leonardo AI**
(acceso a FLUX, 150 tokens/dia, comercial). Alternativa de maxima seguridad legal: **Adobe Firefly**
(commercial-safe, plan). **Flux 2** si prefieres open-source.
```
Cinematic editorial photograph of a secluded Mediterranean cove at early morning golden hour,
calm turquoise-to-mineral water (deep teal #3c5a63), warm limestone cliffs and pale sand
(#f3ece0, #e4d8c4), low warm sun (#d9a441) grazing across the still water surface, soft haze
on the horizon. Anamorphic look, shallow depth of field, subtle film grain, serene high-end
travel mood. Composition with a clear focal point on the right and generous clean copy space on
the LEFT for a web headline overlay. Muted, not oversaturated, no people, no text, no watermark.
Photorealistic, high detail. --ar 16:9
```
Resolucion objetivo: 2560×1440 (entregar tambien 1920×1080). Copy space a la IZQUIERDA (ahi va el `<h1>`).

---

### Asset 2 — `data-asset-id: ritual-piedra` (imagen, seccion Rituales, 4:5 vertical)
**Plataforma recomendada (comercial SI):** **ImagineArt 2.0** (mockup/detalle de producto) o **Leonardo AI**.
```
Macro product-style photograph of a wellness ritual still life: smooth warm basalt stones and
folded natural linen cloth (sand #e4d8c4) resting on a raw limestone surface, a single sprig of
sage-green botanical (#6f7d63) beside them, a thin line of late-afternoon sun (#d9a441) crossing
the frame. Studio-soft side light, 100mm macro lens, f/4, shallow depth of field, tactile texture
detail. Mediterranean spa luxury, calm and mineral, muted palette, film grain. No people, no text,
no watermark, photorealistic. --ar 4:5
```
Resolucion objetivo: 1280×1600. Vertical para anclar la columna de rituales con parallax.

---

### Asset 3 — `data-asset-id: arquitectura-luz` (imagen, seccion El lugar, 3:2)
**Plataforma recomendada (comercial SI):** **Leonardo AI** (FLUX, buena arquitectura) o **ImagineArt 2.0**.
```
Cinematic interior architecture photograph of a minimalist Mediterranean retreat space built in
warm limestone and pale plaster (#f3ece0), a single dramatic beam of late-afternoon sunlight
(#d9a441) cutting diagonally across the room through a narrow opening, long soft shadows, sparse
natural-linen furnishings, a glimpse of sea-mineral teal (#3c5a63) through a doorway. Wide angle
24mm, strong sense of depth and layered planes, anamorphic, subtle film grain, serene luxury,
muted tones, no people, no text, no watermark, photorealistic, high detail. --ar 3:2
```
Resolucion objetivo: 1800×1200. La profundidad/planos importan: el parallax multicapa los explota.

---

### Asset 4 — `data-asset-id: cta-horizonte` (imagen, seccion CTA + poster del video, 16:9)
**Plataforma recomendada (comercial SI):** **ImagineArt 2.0** o **Leonardo AI**. (Mismo ecosistema
que el video si usas ImagineArt -> coherencia de look.)
```
Cinematic photograph from a quiet limestone terrace overlooking a calm Mediterranean sea at
sunset, warm golden light (#d9a441, #e9c071) spreading across a glassy still water surface toward
a soft horizon, mineral teal water (#3c5a63), pale stone foreground (#e4d8c4), deep warm shadows
(#14110d). Anamorphic, shallow depth of field, subtle film grain, profound calm and stillness,
muted high-end mood. Centered serene horizon with clean space for a closing headline. No people,
no text, no watermark, photorealistic, high detail. --ar 16:9
```
Resolucion objetivo: 2560×1440. **Doble uso**: imagen de cierre + `poster` del video `loop-agua`.

---

### Asset 5 — `data-asset-id: loop-agua` (VIDEO image-to-video, seccion Inmersion, 16:9, 4-6s loop)
**Partir de una imagen base**: genera primero una imagen de "superficie de agua en calma con
reflejos solares" (mismo prompt-estilo que `cta-horizonte` pero encuadre cenital/oblicuo del agua),
o reutiliza `cta-horizonte` como frame de partida. **Luego** anima con el prompt de video.
**Plataforma recomendada (comercial SI):** **ImagineArt (video)** (mismo ecosistema -> coherencia) o
**JAI Portal** (10 creditos al registrar, comercial, sin watermark). Open-source/self-host futuro: **Wan 2.2**.
**NO usar Kling 3.0 en free** (watermark + comercial = pago): solo valdria para concepto interno.
```
[Base image: calm Mediterranean sea surface at golden hour, warm sunlight reflections on still
water, mineral teal and golden tones.] Static, locked shot. The water surface ripples very gently;
soft golden sun reflections (#d9a441) shift and shimmer slowly across the surface; subtle warm light
breathing. No camera movement, no abrupt motion. Cinematic, anamorphic, shallow depth of field,
serene and meditative. 5 seconds, seamless loop feel, muted, no people, no text, no watermark.
```
Especificacion tecnica: 16:9, 1280×720 basta (fondo), 4-6s, **loop sin costura**, **mudo**, MP4
(H.264); `poster` = `cta-horizonte.avif`. **Opcional**: si no lo generas, la seccion degrada a la
imagen `poster` estatica sin romper nada.

---

> **Recordatorio del gate de Legal (`licencias.md`):** por cada asset entregado, registra en
> `assets/PROCEDENCIA.md`: tipo, plataforma+modelo, fecha, prompt completo, seed (si aplica),
> imagen base (para el video), resumen+URL de los terminos de licencia ESE dia, uso permitido
> (debe ser **comercial**) y destino (piloto/agencia). Sin ese registro verificado, el asset NO
> pasa a `estado: ready` y NO va a produccion.
</content>
</invoke>
