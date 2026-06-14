/**
 * assets.js
 *
 * Resolver de assets: lee assets/manifest.json y, por cada [data-asset-id] del DOM,
 * deja el hueco en su estado correcto segun `estado`:
 *
 *   - "ready" -> el asset final. El markup base del HTML YA es valido (picture/video
 *     con su src por defecto y alt), asi que el resolver NO necesita re-inyectar nada:
 *     solo refina (sincroniza alt/poster con el manifest, marca como resuelto). Esto
 *     mantiene AC-PE-1: la pagina es correcta sin JS y sin este resolver.
 *   - "pending" | "stock" -> MODO DEMO: marca el contenedor con .is-demo + etiqueta
 *     visible "[ASSET PENDIENTE: id · ratio]". El placeholder NUNCA va a produccion
 *     (lo bloquea scripts/check-assets-ready.sh, AC-DEMO-2).
 *
 * Degradacion: si el manifest no carga o un id no existe, NO se rompe la pagina;
 * se deja el markup base tal cual (que ya muestra el asset). Cero innerHTML con datos
 * externos (solo textContent / setAttribute) -> sin vector de inyeccion.
 *
 * @typedef {Object} AssetEntry
 * @property {string} id
 * @property {string} src
 * @property {string} [srcWebp]
 * @property {"image"|"video"} type
 * @property {"pending"|"stock"|"ready"} estado
 * @property {string} ratio
 * @property {number} [width]
 * @property {number} [height]
 * @property {string} [alt]
 * @property {string} [poster]
 */

/**
 * Carga el manifest. Devuelve {} si falla (degradacion: markup base se queda).
 * @returns {Promise<Record<string, AssetEntry>>}
 */
async function loadManifest() {
  try {
    const res = await fetch('./assets/manifest.json');
    if (!res.ok) throw new Error(`manifest HTTP ${res.status}`);
    return /** @type {Record<string, AssetEntry>} */ (await res.json());
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[solaria] manifest no disponible; markup base activo.', err);
    return {};
  }
}

/**
 * Marca un contenedor como placeholder de modo demo (estado != ready).
 * Visual y etiqueta los gestiona el CSS (.is-demo + data-demo-label).
 * @param {HTMLElement} host
 * @param {AssetEntry|undefined} entry
 * @param {string} id
 */
function applyDemo(host, entry, id) {
  const ratio = entry?.ratio ?? '—';
  host.classList.add('is-demo');
  host.setAttribute('data-demo-label', `ASSET PENDIENTE: ${id} · ${ratio}`);
  // Si hay aspect-ratio conocido, lo reservamos para no provocar CLS en demo.
  if (entry?.width && entry?.height) {
    host.style.aspectRatio = `${entry.width} / ${entry.height}`;
  }
}

/**
 * Sincroniza el alt de una <img> y el poster de un <video> con el manifest
 * (el markup base ya trae src; aqui solo refinamos metadatos de forma segura).
 * @param {HTMLElement} host
 * @param {AssetEntry} entry
 */
function refineReady(host, entry) {
  if (entry.type === 'image') {
    const img = host.querySelector('img');
    if (img && entry.alt != null) img.setAttribute('alt', entry.alt);
  } else if (entry.type === 'video') {
    const video = host.matches('video') ? host : host.querySelector('video');
    if (video) {
      if (entry.poster) video.setAttribute('poster', entry.poster);
      if (entry.alt) video.setAttribute('aria-label', entry.alt);
    }
  }
  host.setAttribute('data-asset-resolved', 'true');
}

/**
 * Resuelve todos los [data-asset-id] del documento contra el manifest.
 * @returns {Promise<{ allReady: boolean, total: number, demo: number }>}
 */
export async function resolveAssets() {
  const manifest = await loadManifest();
  const hosts = Array.from(document.querySelectorAll('[data-asset-id]'));
  let demo = 0;

  for (const host of hosts) {
    const id = host.getAttribute('data-asset-id') || '';
    const entry = manifest[id];

    // Sin entry en el manifest: degradar al markup base (no tocar). No es demo
    // formal, pero tampoco rompe: el HTML ya trae un asset por defecto.
    if (!entry) continue;

    if (entry.estado === 'ready') {
      refineReady(/** @type {HTMLElement} */ (host), entry);
    } else {
      applyDemo(/** @type {HTMLElement} */ (host), entry, id);
      demo++;
    }
  }

  return { allReady: demo === 0, total: hosts.length, demo };
}
