# Gate Log — Web Premium Cinematica (Solaria Retreat · piloto B1)

> Audit trail del entregable. Una fila por gate, en orden. El entregable no se cierra
> sin las filas resueltas (GATE 3 = "N/A" con razon, ver `architecture.md` seccion 9).

- **Proyecto:** Solaria Retreat (piloto B1, departamento 1-Desarrollo)
- **Tipo:** Web Premium (scroll cinematografico sobre media IA)
- **Brief / Architecture:** `architecture.md` (contrato SDD)
- **Aplica GATE 3 (security):** No — sin backend/API/DB/login/pagos y **sin `<form>`**
  (AC-SCOPE-2); CTA es `mailto:`/ancla. Superficie residual = libs CDN, mitigada con SRI.

## Registro de gates

| Gate | Fecha | Agente / Modelo | Veredicto | Enlace al informe | Resuelto por |
|------|-------|-----------------|-----------|-------------------|--------------|
| Pre-flight (`preflight.sh`) | 2026-06-15 | automatico | OK (estructura repo, sin secrets, assets ready) | — | — |
| GATE 1 — Code review | 2026-06-15 | code-reviewer / Sonnet | **APROBADO CON NOTAS** (0 CRITICAL; 4 WARNING + 4 SUGGESTION) | seccion abajo | W1-W4 remediadas por motion-engineer (Opus) antes de GATE 2 |
| GATE 2 — QA + Lighthouse | 2026-06-15 | qa-tester / Sonnet | **PASA** (Lighthouse 100/96/100/100; LCP textual 464ms; CLS 0.0003; AC-* verificados) | seccion abajo | — |
| GATE 2-bis — Legal (licencias) | 2026-06-15 | CEO (Steve) + verificacion web | **PASA con caveat** (uso comercial SI, sin atribucion, sin watermark; free tier = publico/no exclusivo) | `assets/PROCEDENCIA.md` | CEO |
| GATE 3 — Security | — | security-reviewer / Opus | N/A (justificado arriba) | `architecture.md` §9 | — |

## Entrega del implementador (motion-engineer, Opus) — 2026-06-15

- Implementacion completa contra `architecture.md`. Las 6 secciones, coreografia
  GSAP+ScrollTrigger+Lenis, resolver de assets con modo demo, guardia anti-produccion,
  progressive enhancement (sin JS + reduced-motion), AVIF/WebP via `<picture>`, video con
  IntersectionObserver, SRI en import map, debug FPS overlay (`?debug`).
- Assets de Mack (Leonardo.ai free tier) ya colocados y en `estado: ready` (los 5).
- Procedencia + licencias verificadas hoy contra Leonardo Help Center (ver PROCEDENCIA.md).

## Definition of Done del tipo

- [x] Estructura de ficheros de la spec (seccion 8) creada
- [x] Progressive enhancement: contenido completo sin JS + reduced-motion
- [x] Solo transform/opacity en animaciones GSAP
- [x] SRI en libs CDN (con caveats documentados: Firefox ignora integrity; sub-imports ESM)
- [x] Guardia anti-produccion `check-assets-ready.sh` (pasa: 5 ready)
- [x] GATE 1 (code-reviewer / Sonnet): APROBADO CON NOTAS — 0 CRITICAL, 4 WARNING (W1-W4) remediadas por motion-engineer (Opus) antes de GATE 2
- [x] GATE 2 (qa-tester / Sonnet): PASA — Lighthouse 100/96/100/100, LCP textual 464ms, CLS 0.0003, AC-* verificados
- [ ] 60fps en GPU real (AC-PERF-4) — NO medible headless; pendiente smoke test `?debug` en Brave sobre GPU real (Mack)
- [ ] Gate de calidad de cara a cliente ([[Estandar-Premium-Garantias]]) — aplica al pasar a cliente real, no al piloto interno

## GATE 1 — Code review (code-reviewer / Sonnet) — 2026-06-15

**Veredicto: APROBADO CON NOTAS** — 0 CRITICAL; 4 WARNING + 4 SUGGESTION. El pipeline obliga a
remediar WARNINGs antes del sign-off de QA. Las 4 las aplico un motion-engineer (Opus) fresco con
los fixes especificados por el revisor:

1. **W1 — doble animacion sin `overwrite`** en `choreo.js`: el loop generico de `.reveal` y los
   tweens dedicados (hero-title, manifiesto) podian pisarse y causar glitches (riesgo de falso
   negativo en AC-PERF-4). Fix: selector del loop acotado a
   `.reveal:not(.hero-title .reveal):not(.m-line)` + se anadio `opacity:1` al tween dedicado de
   `heroLines` (que perdia su fuente de opacidad al sacarlo del loop generico — efecto colateral
   detectado y corregido por el propio ingeniero).
2. **W2 — `gsap.set` de `width` provocaba reflow** en `.inmersion__rule`: el ancho se fijo a
   `120px` en CSS y `gsap.set` solo anima `scaleX` (solo transform, sin reflow).
3. **W3 — `og:image` con URL relativa**: cambiada a absoluta
   `https://m4ck333.github.io/web-premium-cinematica-demo/assets/cta-horizonte.webp`.
4. **W4 — rAF del overlay FPS sin cancelar**: `startFpsOverlay()` ahora devuelve `{dispose}` que
   cancela el rAF en `pagehide`.

## GATE 2 — QA + Lighthouse (qa-tester / Sonnet) — 2026-06-15

**Veredicto: PASA.** Lighthouse (Brave headless, desktop): **Performance 100, Accessibility 96,
Best Practices 100, SEO 100**. LCP = el `<h1>` (textual) en **464ms**; **CLS 0.0003**; TBT 0ms.
Progressive enhancement verificado (contenido completo sin JS + reduced-motion). AVIF/WebP servidos
via `<picture>`; video con IntersectionObserver. Provenance de assets validada (GATE 2-bis).

**AC-PERF-4 (60fps) NO medible en este entorno** — QA corre con GPU software (headless); medir fps
ahi reflejaria el render por software, no el hardware del usuario. El qa-tester se nego —
correctamente — a inventar un numero. Pendiente: ejecutar `?debug` (overlay FPS) en Brave con GPU
real y confirmar >= 55fps sostenidos durante el scroll. Misma situacion que B2 (resuelta alli con
smoke test de Mack).

**Nota incidencia QA:** el puerto 8080 estaba ocupado por otro servicio del sistema (dashboard
personal); el primer pase de Lighthouse quedo contaminado. El qa-tester relanzo en `:8181`,
confirmo que servia Solaria Retreat y repitio la auditoria definitiva.

## Notas / incidencias

- **Desviacion menor (no bloqueante):** resolucion de los assets IA por debajo del ideal de
  la spec (p.ej. hero 1344x768 vs 2560x1440 objetivo), porque Leonardo free tier genera en
  buckets SDXL. Las PROPORCIONES cuadran con la spec, que es lo que rige la composicion.
  Aceptado por el CEO en el handoff. Documentado en `assets/PROCEDENCIA.md`.
- **Caveat de licencia (free tier):** generaciones publicas / licencia no exclusiva; valido
  para piloto interno. Para cliente real se recomienda plan de pago. Ver PROCEDENCIA.md.
