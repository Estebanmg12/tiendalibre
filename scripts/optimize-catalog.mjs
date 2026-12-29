import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { CATEGORIES, PRODUCTS } from '../src/data/products.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PRODUCTS_DIR = path.join(ROOT_DIR, 'public', 'products');
const PRODUCTS_JS_PATH = path.join(ROOT_DIR, 'src', 'data', 'products.js');

const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c.label]));

function slugify(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56) || 'producto';
}

function formatSpec(spec) {
  const s = String(spec || '').trim();
  if (!s) return '';
  // Convert ALL CAPS specs to readable sentence case while preserving numbers/units
  if (s === s.toUpperCase()) {
    return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
  }
  return s;
}

function buildRichDescription(product) {
  const catLabel = CATEGORY_MAP.get(product.category) || 'Catálogo';
  const specsList = (product.specs || []).map(formatSpec).filter(Boolean);
  const specsText =
    specsList.length > 0
      ? ` Características destacadas: ${specsList.join(', ')}.`
      : '';

  const shippingText = product.freeShipping
    ? 'Cuenta con envío gratis a domicilio o retiro sin cargo en Resistencia, Chaco.'
    : 'Disponible para retiro en persona o envío a coordinar en Resistencia, Chaco y alrededores.';

  const paymentText =
    product.installments > 1
      ? `Podés pagarlo en hasta ${product.installments} cuotas sin interés, efectivo o transferencia.`
      : 'Aceptamos efectivo, transferencia y todos los medios de pago.';

  return `${product.title} — Producto nuevo de nuestra sección ${catLabel} en TiendaLibre.${specsText} ${shippingText} ${paymentText} Pedilo directo por WhatsApp con atención personalizada.`;
}

async function main() {
  const srcText = fs.readFileSync(PRODUCTS_JS_PATH, 'utf8');
  const match = srcText.match(/const RAW_PRODUCTS = (\[[\s\S]*?\]);\s*\n\s*export const PRODUCTS/);
  if (!match) {
    throw new Error('Could not locate RAW_PRODUCTS array in src/data/products.js');
  }

  const rawProducts = JSON.parse(match[1]);
  const oldToNewWebPath = new Map();
  const usedFileNames = new Set();

  // Assign deterministic SEO-friendly .webp filenames
  for (const item of rawProducts) {
    const baseSlug = slugify(item.title);
    const allImgs = [item.image, ...(item.images || [])].filter(Boolean);
    let idx = 1;
    for (const imgWebPath of allImgs) {
      if (oldToNewWebPath.has(imgWebPath)) continue;
      let candidate = idx === 1 ? `${baseSlug}.webp` : `${baseSlug}-${idx}.webp`;
      while (usedFileNames.has(candidate)) {
        idx += 1;
        candidate = `${baseSlug}-${idx}.webp`;
      }
      usedFileNames.add(candidate);
      oldToNewWebPath.set(imgWebPath, `/products/${candidate}`);
      idx += 1;
    }
  }

  let totalOldBytes = 0;
  let totalNewBytes = 0;
  let convertedCount = 0;
  const filesToDelete = [];

  for (const [oldWebPath, newWebPath] of oldToNewWebPath.entries()) {
    const oldFileName = path.basename(oldWebPath);
    const newFileName = path.basename(newWebPath);
    const oldFullPath = path.join(PRODUCTS_DIR, oldFileName);
    const newFullPath = path.join(PRODUCTS_DIR, newFileName);

    if (!fs.existsSync(oldFullPath)) {
      console.warn(`[warn] Missing source image: ${oldFileName}`);
      continue;
    }

    const oldSize = fs.statSync(oldFullPath).size;
    totalOldBytes += oldSize;

    await sharp(oldFullPath)
      .rotate()
      .resize({
        width: 900,
        height: 900,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 80, effort: 5 })
      .toFile(newFullPath);

    const newSize = fs.statSync(newFullPath).size;
    totalNewBytes += newSize;
    convertedCount += 1;

    if (oldFullPath !== newFullPath) {
      filesToDelete.push(oldFullPath);
    }
  }

  // Remove old .jpg files after all conversions succeeded
  for (const f of filesToDelete) {
    if (fs.existsSync(f)) fs.unlinkSync(f);
  }

  // Update RAW_PRODUCTS with new .webp paths and enriched descriptions
  const updatedProducts = rawProducts.map((item) => {
    const newImage = oldToNewWebPath.get(item.image) || item.image;
    const newImages = (item.images || [item.image]).map(
      (img) => oldToNewWebPath.get(img) || img
    );
    return {
      ...item,
      image: newImage,
      images: newImages,
      description: buildRichDescription(item),
    };
  });

  const newRawJson = JSON.stringify(updatedProducts, null, 2);
  const newSrcText = srcText.replace(
    /const RAW_PRODUCTS = \[[\s\S]*?\];/,
    `const RAW_PRODUCTS = ${newRawJson};`
  );
  fs.writeFileSync(PRODUCTS_JS_PATH, newSrcText, 'utf8');

  const oldMB = (totalOldBytes / (1024 * 1024)).toFixed(2);
  const newMB = (totalNewBytes / (1024 * 1024)).toFixed(2);
  const savedPct = (((totalOldBytes - totalNewBytes) / totalOldBytes) * 100).toFixed(1);

  console.log(
    `[optimize-catalog] Converted ${convertedCount} images to WebP: ${oldMB} MB -> ${newMB} MB (-${savedPct}%).`
  );
  console.log(
    `[optimize-catalog] Enriched descriptions for ${updatedProducts.length} products.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
