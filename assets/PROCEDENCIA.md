# Procedencia de assets IA — Solaria Retreat (piloto B1)

> Registro del gate de Legal por licencias (GATE 2-bis, `licencias.md`). Por cada asset:
> plataforma + modelo, fecha, prompt, imagen base (video), terminos de licencia + URL
> verificada y uso permitido. **"Sin watermark" NO equivale a "derechos comerciales"**:
> ambos se verifican por separado. Sin este registro un asset NO pasa a `estado: ready`.

## Resumen de procedencia (comun a los 5 assets)

| Campo | Valor |
|-------|-------|
| Plataforma | **Leonardo.ai** |
| Plan | **Free tier (gratuito)** |
| Fecha de generacion | **2026-06-15** |
| Modelo | **SDXL-based** (modelo concreto de Leonardo no confirmado por Mack). Las resoluciones generadas (1344x768, 896x1152, 1248x832, 1024x1024) son *buckets nativos de Stable Diffusion XL*, lo que confirma una base SDXL; el nombre del fine-tune especifico no esta confirmado y NO se inventa aqui. |
| Conversion a entrega | AVIF + WebP (imagenes) y MP4 H.264 faststart (video), realizada por el CEO tras la entrega de Mack. |
| Uso en este proyecto | **Comercial** · piloto interno de demostracion (caso ficticio "Solaria Retreat"). |
| Ajuste de prompts | Mack pudo ajustar ligeramente los prompts entregados (los de la seccion "Prompts de generacion IA" de `architecture.md`). |

## Terminos de licencia verificados — Leonardo.ai

- **Fecha de verificacion**: 2026-06-15
- **Fuente**: Leonardo.ai Help Center — "Commercial Usage"
  <https://intercom.help/leonardo-ai/en/articles/8044018-commercial-usage>

| Pregunta de `licencias.md` | Respuesta verificada |
|----------------------------|----------------------|
| Uso comercial permitido? | **SI** — el free plan permite descargar las propias generaciones y usarlas con fines comerciales. |
| Atribucion obligatoria? | **NO** — la documentacion no exige atribucion. |
| Marca de agua en la descarga? | **NO** — la documentacion no impone watermark en las descargas. |

### CAVEAT documentado (riesgo de free tier — leer antes de usar con cliente real)

En el **free tier**, las generaciones son **PUBLICAS** y la licencia es **NO EXCLUSIVA**:

- Otras personas usuarias de Leonardo pueden **ver, copiar y remezclar** las generaciones.
- Leonardo.ai retiene **derechos mundiales perpetuos** para usar, copiar, reproducir, adaptar,
  modificar, publicar, crear obras derivadas, mostrar publicamente, sublicenciar y distribuir
  las imagenes (texto verificado en la fuente arriba).
- El "private mode" (propiedad/exclusividad plena) requiere **plan de pago**; el free tier NO
  lo permite.

**Conclusion de Legal para B1**: VALIDO para piloto **interno de demostracion** (caso ficticio).
Para un **entregable de cliente real** se recomienda firmemente un **plan de pago de Leonardo**
(u otra plataforma con propiedad/exclusividad) para obtener IP exclusiva y privacidad de las
generaciones. Este caveat debe trasladarse al cliente si alguna de estas imagenes se reutilizara
fuera del piloto.

---

## Asset 1 — `hero-cala` (imagen, hero, 16:9)

- **Fichero entregado**: `assets/hero-cala.avif` + `assets/hero-cala.webp`
- **Dimension real**: 1344x768 (bucket SDXL ~16:9; proporcion conforme a la spec)
- **Tipo**: imagen
- **Estado**: `ready`
- **Prompt** (de `architecture.md`, posible ajuste leve de Mack):

```
Cinematic editorial photograph of a secluded Mediterranean cove at early morning golden hour,
calm turquoise-to-mineral water (deep teal #3c5a63), warm limestone cliffs and pale sand
(#f3ece0, #e4d8c4), low warm sun (#d9a441) grazing across the still water surface, soft haze
on the horizon. Anamorphic look, shallow depth of field, subtle film grain, serene high-end
travel mood. Composition with a clear focal point on the right and generous clean copy space on
the LEFT for a web headline overlay. Muted, not oversaturated, no people, no text, no watermark.
Photorealistic, high detail. --ar 16:9
```

- **Negativos** (donde la plataforma los acepta): `watermark, text, logo, people faces in focus,
  oversaturated, HDR, plastic look, low-res, jpeg artifacts, busy composition`
- **Imagen base**: N/A (text-to-image)
- **Seed**: no registrada por Mack.

---

## Asset 2 — `ritual-piedra` (imagen, Rituales, 4:5)

- **Fichero entregado**: `assets/ritual-piedra.avif` + `assets/ritual-piedra.webp`
- **Dimension real**: 896x1152 (bucket SDXL ~4:5; proporcion conforme a la spec)
- **Tipo**: imagen
- **Estado**: `ready`
- **Prompt** (de `architecture.md`, posible ajuste leve de Mack):

```
Macro product-style photograph of a wellness ritual still life: smooth warm basalt stones and
folded natural linen cloth (sand #e4d8c4) resting on a raw limestone surface, a single sprig of
sage-green botanical (#6f7d63) beside them, a thin line of late-afternoon sun (#d9a441) crossing
the frame. Studio-soft side light, 100mm macro lens, f/4, shallow depth of field, tactile texture
detail. Mediterranean spa luxury, calm and mineral, muted palette, film grain. No people, no text,
no watermark, photorealistic. --ar 4:5
```

- **Imagen base**: N/A (text-to-image)
- **Seed**: no registrada por Mack.

---

## Asset 3 — `arquitectura-luz` (imagen, El lugar, 3:2)

- **Fichero entregado**: `assets/arquitectura-luz.avif` + `assets/arquitectura-luz.webp`
- **Dimension real**: 1248x832 (bucket SDXL ~3:2; proporcion conforme a la spec)
- **Tipo**: imagen
- **Estado**: `ready`
- **Prompt** (de `architecture.md`, posible ajuste leve de Mack):

```
Cinematic interior architecture photograph of a minimalist Mediterranean retreat space built in
warm limestone and pale plaster (#f3ece0), a single dramatic beam of late-afternoon sunlight
(#d9a441) cutting diagonally across the room through a narrow opening, long soft shadows, sparse
natural-linen furnishings, a glimpse of sea-mineral teal (#3c5a63) through a doorway. Wide angle
24mm, strong sense of depth and layered planes, anamorphic, subtle film grain, serene luxury,
muted tones, no people, no text, no watermark, photorealistic, high detail. --ar 3:2
```

- **Imagen base**: N/A (text-to-image)
- **Seed**: no registrada por Mack.

---

## Asset 4 — `cta-horizonte` (imagen, CTA + poster del video, 16:9)

- **Fichero entregado**: `assets/cta-horizonte.avif` + `assets/cta-horizonte.webp`
- **Dimension real**: 1344x768 (bucket SDXL ~16:9; proporcion conforme a la spec)
- **Tipo**: imagen
- **Estado**: `ready`
- **Doble uso**: cierre de la seccion CTA + `poster` del video `loop-agua`.
- **Prompt** (de `architecture.md`, posible ajuste leve de Mack):

```
Cinematic photograph from a quiet limestone terrace overlooking a calm Mediterranean sea at
sunset, warm golden light (#d9a441, #e9c071) spreading across a glassy still water surface toward
a soft horizon, mineral teal water (#3c5a63), pale stone foreground (#e4d8c4), deep warm shadows
(#14110d). Anamorphic, shallow depth of field, subtle film grain, profound calm and stillness,
muted high-end mood. Centered serene horizon with clean space for a closing headline. No people,
no text, no watermark, photorealistic, high detail. --ar 16:9
```

- **Imagen base**: N/A (text-to-image)
- **Seed**: no registrada por Mack.

---

## Asset 5 — `loop-agua` (VIDEO, Inmersion, 16:9, loop)

- **Fichero entregado**: `assets/loop-agua.mp4` (H.264, faststart, ~5.9 s)
- **Dimension real**: 1366x768 (~16:9; proporcion conforme a la spec)
- **Tipo**: video
- **Estado**: `ready`
- **Poster**: `assets/cta-horizonte.avif` (reuso deliberado, no cuenta como 5a imagen).
- **Imagen base**: **N/A — no confirmado por Mack**. La spec admite text-to-video o
  image-to-video (reusando un frame estilo `cta-horizonte`); Mack no confirmo cual de las dos
  vias uso ni que imagen base se empleo, por lo que NO se afirma aqui.
- **Prompt** (de `architecture.md`, posible ajuste leve de Mack):

```
[Base image: calm Mediterranean sea surface at golden hour, warm sunlight reflections on still
water, mineral teal and golden tones.] Static, locked shot. The water surface ripples very gently;
soft golden sun reflections (#d9a441) shift and shimmer slowly across the surface; subtle warm light
breathing. No camera movement, no abrupt motion. Cinematic, anamorphic, shallow depth of field,
serene and meditative. 5 seconds, seamless loop feel, muted, no people, no text, no watermark.
```

- **Seed**: no registrada por Mack.

---

## Estado del gate (GATE 2-bis Legal)

| Asset | Comercial | Sin atribucion | Sin watermark | Procedencia registrada | -> `ready` |
|-------|-----------|----------------|---------------|------------------------|------------|
| hero-cala        | SI | SI | SI | SI | SI |
| ritual-piedra    | SI | SI | SI | SI | SI |
| arquitectura-luz | SI | SI | SI | SI | SI |
| cta-horizonte    | SI | SI | SI | SI | SI |
| loop-agua        | SI | SI | SI | SI | SI |

Las 3 preguntas de `licencias.md` estan en SI para los 5 assets, con el **caveat de free tier
(generaciones publicas / licencia no exclusiva)** documentado arriba. Valido para piloto interno.
