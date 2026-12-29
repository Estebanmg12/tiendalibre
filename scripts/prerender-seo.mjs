import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STORE_CONFIG, formatARS } from '../src/config/store.js';
import { FREE_SHIPPING_THRESHOLD } from '../src/config/shipping.js';
import { getInstallments } from '../src/config/installments.js';
import { CATEGORIES, PRODUCTS } from '../src/data/products.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const BASE_URL = 'https://tiendalibre.appstudiodev.workers.dev';
const TODAY = new Date().toISOString().slice(0, 10);

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, '&#39;');
}

function replaceMeta(html, { title, description, canonical, ogType = 'website', ogImage, jsonLd, rootFallback }) {
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/i,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`
  );

  // Open Graph & Twitter
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:type" content="${escapeAttr(ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`
  );

  if (ogImage) {
    out = out.replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/i,
      `<meta property="og:image" content="${escapeAttr(ogImage)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:image:secure_url"[\s\S]*?\/>/i,
      `<meta property="og:image:secure_url" content="${escapeAttr(ogImage)}" />`
    );
    out = out.replace(
      /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:image:type" content="image/webp" />`
    );
    out = out.replace(/\s*<meta\s+property="og:image:(?:width|height)"\s+content="[^"]*"\s*\/>/gi, '');
    out = out.replace(
      /<meta\s+property="og:image:alt"[\s\S]*?\/>/i,
      `<meta property="og:image:alt" content="${escapeAttr(title)}" />`
    );
    out = out.replace(
      /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
      `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`
    );
  }

  if (jsonLd) {
    const ldScript = `<script type="application/ld+json">\n${JSON.stringify(jsonLd)}\n</script>`;
    out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, ldScript);
  }

  if (rootFallback) {
    out = out.replace('<div id="root"></div>', `<div id="root">${rootFallback}</div>`);
  }

  return out;
}

function writePage(relPath, html) {
  const fullPath = path.join(DIST_DIR, relPath, 'index.html');
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html, 'utf8');
}

const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
const sitemapUrls = [
  { loc: `${BASE_URL}/`, changefreq: 'daily', priority: '1.0' },
];

// 1. Prerender category pages
const realCategories = CATEGORIES.filter((c) => c.id !== 'todas');
for (const cat of realCategories) {
  const catProducts = PRODUCTS.filter((p) => p.category === cat.id);
  const canonical = `${BASE_URL}/categoria/${cat.id}`;
  const title = `${cat.label} — ${STORE_CONFIG.name} | ${STORE_CONFIG.location}`;
  const description = `Comprá ${cat.label} en ${STORE_CONFIG.name} (${STORE_CONFIG.location}). ${catProducts.length} productos disponibles con pedido directo por WhatsApp.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: cat.label,
        description,
        url: canonical,
        isPartOf: { '@id': `${BASE_URL}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: cat.label, item: canonical },
        ],
      },
    ],
  };

  const linksHtml = catProducts
    .map((p) => `<li><a href="/producto/${escapeAttr(p.id)}">${escapeHtml(p.title)} — ${escapeHtml(formatARS(p.price))}</a></li>`)
    .join('');

  const rootFallback = `<main><h1>${escapeHtml(cat.label)} en ${escapeHtml(STORE_CONFIG.name)}</h1><p>${escapeHtml(description)}</p><ul>${linksHtml}</ul></main>`;

  const html = replaceMeta(templateHtml, {
    title,
    description,
    canonical,
    jsonLd,
    rootFallback,
  });

  writePage(path.join('categoria', cat.id), html);
  sitemapUrls.push({ loc: canonical, changefreq: 'weekly', priority: '0.8' });
}

// 2. Prerender product pages
const categoryLabelMap = new Map(CATEGORIES.map((c) => [c.id, c.label]));
for (const product of PRODUCTS) {
  const canonical = `${BASE_URL}/producto/${product.id}`;
  const catLabel = categoryLabelMap.get(product.category) || 'Catálogo';
  const title = `${product.title} | ${STORE_CONFIG.name}`;
  const paymentSummary =
    getInstallments(product.price) > 1
      ? 'Pedí por WhatsApp en 3 cuotas sin interés.'
      : 'Pedí por WhatsApp.';
  const rawMetaDesc = `${product.title} — ${formatARS(product.price)}. ${
    product.freeShipping
      ? 'Envío gratis'
      : `Envío gratis en compras superiores a ${formatARS(FREE_SHIPPING_THRESHOLD)}`
  } en ${STORE_CONFIG.location}. ${paymentSummary}`;
  const description =
    rawMetaDesc.length > 160 ? `${rawMetaDesc.slice(0, 157)}...` : rawMetaDesc;
  const imageUrl = product.image.startsWith('http')
    ? product.image
    : `${BASE_URL}${product.image}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: product.title,
        description: product.description,
        image: (product.images && product.images.length ? product.images : [product.image]).map(
          (img) => (img.startsWith('http') ? img : `${BASE_URL}${img}`)
        ),
        sku: product.id,
        category: catLabel,
        offers: {
          '@type': 'Offer',
          url: canonical,
          priceCurrency: 'ARS',
          price: product.price,
          availability:
            product.stock > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@id': `${BASE_URL}/#store` },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: catLabel,
            item: `${BASE_URL}/categoria/${product.category}`,
          },
          { '@type': 'ListItem', position: 3, name: product.title, item: canonical },
        ],
      },
    ],
  };

  const rootFallback = `<main><nav><a href="/">Inicio</a> / <a href="/categoria/${escapeAttr(product.category)}">${escapeHtml(catLabel)}</a></nav><h1>${escapeHtml(product.title)}</h1><p>${escapeHtml(formatARS(product.price))}</p><p>${escapeHtml(product.description)}</p></main>`;

  const html = replaceMeta(templateHtml, {
    title,
    description,
    canonical,
    ogType: 'product',
    ogImage: imageUrl,
    jsonLd,
    rootFallback,
  });

  writePage(path.join('producto', product.id), html);
  sitemapUrls.push({ loc: canonical, changefreq: 'weekly', priority: '0.7' });
}

// 3. Write complete sitemap.xml into dist/
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(
    (u) =>
      `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(
  `[prerender-seo] Generated ${realCategories.length} category pages, ${PRODUCTS.length} product pages, and sitemap.xml (${sitemapUrls.length} URLs).`
);
