#!/usr/bin/env node
/* Builds one real page per address so search engines and link previews see each piece on its own.

   Run after editing products.js:   node tools/build-pages.js
   (Cloudflare Pages runs it for you if the build command is set to: node tools/build-pages.js)

   Writes: index.html (home, updated in place), drop-01/, future-drops/, ideas/, story/, privacy/,
   pieces/<slug>/ for every piece, 404.html and sitemap.xml.
   Only the parts between the <!--seo:...--> markers change. Everything else in index.html is the template. */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
new Function(read('products.js'))();
new Function(read('seo.js'))();
const A = globalThis.ALVEO, SEO = globalThis.ALVEO_SEO, SITE = SEO.SITE;
const template = read('index.html');

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const file = m => (typeof m === 'string' ? m : m.file);
const cap = m => (typeof m === 'string' ? '' : m.cap || '');
const drop = A.products.map(p => Object.assign({ drop: '01' }, p));
const future = A.future.map(p => Object.assign({ drop: 'future' }, p));
const all = drop.concat(future);
const counts = { drop: drop.length, future: future.length };

const ORG = {
  '@type': 'Organization', '@id': SITE + '/#org', name: 'ALVEO', url: SITE + '/',
  logo: SITE + '/img/brand/apple-touch-icon.png?v=2', description: SEO.LINE,
  sameAs: ['instagram', 'tiktok', 'pinterest', 'youtube', 'linkedin', 'facebook', 'x', 'threads', 'bluesky']
    .map(k => A.site && A.site[k]).filter(Boolean)
};

function jsonld(view, p) {
  const crumbs = items => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: SITE + it[1] }))
  });
  let graph;
  if (view === 'home') {
    graph = [ORG, { '@type': 'WebSite', '@id': SITE + '/#site', name: 'ALVEO', url: SITE + '/', publisher: { '@id': SITE + '/#org' } }];
  } else if (view === 'product') {
    const list = p.drop === 'future' ? ['Future drops', '/future-drops/'] : ['Drop 01', '/drop-01/'];
    const url = SITE + SEO.pathFor('product', p.slug);
    const images = (p.imgs || []).map(m => SITE + '/img/' + file(m));
    const trail = crumbs([['ALVEO', '/'], list, [p.name, SEO.pathFor('product', p.slug)]]);
    if (typeof p.price === 'number' && p.price > 0) {
      /* Priced piece: full Product with an offer, which is what Google needs for a product result.
         Only give a piece a price in products.js once that price is also shown on its page. */
      graph = [{
        '@type': 'Product', '@id': url + '#product',
        name: p.name, description: p.desc, sku: 'ALV-' + p.slug, category: p.cat,
        image: images,
        brand: { '@type': 'Brand', name: 'ALVEO' },
        material: '316L stainless steel' + (/gold/i.test(p.finish || '') ? ', gold PVD' : '') + (p.cord ? ', cord' : ''),
        url,
        offers: {
          '@type': 'Offer', url, price: p.price.toFixed(2), priceCurrency: p.currency || 'USD',
          availability: 'https://schema.org/' + (p.availability || 'PreOrder'),
          seller: { '@id': SITE + '/#org' }
        }
      }, trail];
    } else {
      /* No public price yet. Google rejects Product markup that has no offers, review or aggregateRating
         ("Either offers, review, or aggregateRating should be specified"), and we will not invent a price
         or ratings. So the piece is described as a page (ItemPage) until it has a price. */
      graph = [{
        '@type': 'ItemPage', '@id': url + '#page', url,
        name: p.name, description: p.desc,
        image: images, primaryImageOfPage: images[0] ? { '@type': 'ImageObject', url: images[0] } : undefined,
        isPartOf: { '@type': 'WebSite', '@id': SITE + '/#site', name: 'ALVEO', url: SITE + '/' },
        publisher: { '@id': SITE + '/#org', '@type': 'Organization', name: 'ALVEO', url: SITE + '/' },
        breadcrumb: { '@id': url + '#crumbs' }
      }, Object.assign({ '@id': url + '#crumbs' }, trail)];
    }
  } else if (view === 'collection' || view === 'future') {
    const items = view === 'collection' ? drop : future;
    graph = [{
      '@type': 'CollectionPage', name: view === 'collection' ? 'Drop 01' : 'Future drops', url: SITE + SEO.pathFor(view),
      mainEntity: { '@type': 'ItemList', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + SEO.pathFor('product', p.slug), name: p.name })) }
    }, crumbs([['ALVEO', '/'], [view === 'collection' ? 'Drop 01' : 'Future drops', SEO.pathFor(view)]])];
  } else {
    return '';
  }
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') + '</script>';
}

function head(view, p, noindex) {
  const m = SEO.meta(view, p, counts);
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${m.url}">`,
    `<meta property="og:title" content="${esc(m.title.replace(/ \| ALVEO$/, ''))}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:type" content="${view === 'product' ? 'product' : 'website'}">`,
    `<meta property="og:image" content="${m.image}">`,
    `<meta property="og:url" content="${m.url}">`,
    '<meta property="og:site_name" content="ALVEO">',
    '<meta name="twitter:card" content="summary_large_image">',
    jsonld(view, p)
  ].filter(Boolean).join('\n');
}

/* Plain text version of each page. The page script replaces it on load; crawlers that do not run scripts read it. */
const pieceLink = p => `<li><a href="${SEO.pathFor('product', p.slug)}">${esc(p.name)}</a>, ${esc((p.seo || p.cat).toLowerCase())}</li>`;
function body(view, p) {
  const wrap = h => `<div class="wrap" style="padding:7rem 0 4rem">${h}</div>`;
  switch (view) {
    case 'product': {
      const imgs = (p.imgs || []).map(m => `<img src="/img/${esc(file(m))}" alt="${esc(SEO.alt(p, cap(m)))}" width="600" height="750" loading="lazy">`).join('');
      const back = p.drop === 'future' ? ['/future-drops/', 'Future drops'] : ['/drop-01/', 'Drop 01'];
      return wrap(`<article><p><a href="${back[0]}">${back[1]}</a> / ${esc(p.name)}</p><h1>${esc(p.name)}</h1><p>${esc(p.cat)}</p>${imgs}<p>${esc(p.desc)}</p>
<dl><dt>Finish</dt><dd>${esc(p.finish)}</dd><dt>How it holds</dt><dd>${esc(p.mech)}</dd><dt>Fit</dt><dd>${esc(p.sizes ? p.sizes.join(', ') : p.fit || 'One size')}</dd><dt>Material</dt><dd>316L stainless steel. Gold tones are gold PVD.</dd></dl>
<p>${p.drop === 'future' ? 'On hold for a future drop.' : 'Drop 01 is in prototyping. Images are concept renders.'} <a href="/#join">Join the waitlist</a>.</p></article>`);
    }
    case 'collection':
      return wrap(`<h1>Drop 01</h1><p>${drop.length} clasp-free pieces in 316L stainless steel, in satin steel, gold PVD or both.</p><ul>${drop.map(pieceLink).join('')}</ul><p><a href="/future-drops/">Vote on future drops</a></p>`);
    case 'future':
      return wrap(`<h1>What should we make next?</h1><p>${future.length} designs on hold for a future drop.</p><ul>${future.map(pieceLink).join('')}</ul>`);
    case 'ideas':
      return wrap('<h1>What would you like to see?</h1><p>Tell us about a piece you wish existed, a change to one of ours, a finish or a size.</p>');
    case 'story':
      return wrap('<h1>Nothing forced. Nothing sharp. Nothing extra.</h1><p>In Latin and Italian, alveo means riverbed: the smooth channel carved by water moving over stone. ALVEO makes sculptural, clasp-free jewelry in 316L stainless steel and gold PVD that you put on in seconds and live in all day.</p>');
    case 'privacy':
      return wrap('<h1>Privacy</h1><p>If you join the waitlist we keep your email address, the pieces you asked about and the link that brought you here, and use it only to email you about ALVEO.</p>');
    default:
      return wrap(`<h1>Sculpted by stillness. Made to live in.</h1><p>${esc(SEO.LINE)} Drop 01 is in prototyping.</p><h2><a href="/drop-01/">Drop 01</a></h2><ul>${drop.map(pieceLink).join('')}</ul><p><a href="/future-drops/">Future drops</a> · <a href="/ideas/">Your ideas</a> · <a href="/story/">Story</a></p>`);
  }
}

function page(view, p, noindex) {
  return template
    .replace(/<!--seo:head-->[\s\S]*?<!--\/seo:head-->/, '<!--seo:head-->\n' + head(view, p, noindex) + '\n<!--/seo:head-->')
    .replace(/<!--seo:main-->[\s\S]*?<!--\/seo:main-->/, '<!--seo:main-->' + (noindex ? '' : body(view, p)) + '<!--/seo:main-->');
}

function write(rel, html) {
  const out = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

if (!/<!--seo:head-->/.test(template) || !/<!--seo:main-->/.test(template)) {
  console.error('index.html is missing the <!--seo:head--> or <!--seo:main--> markers.');
  process.exit(1);
}

const urls = [];
for (const view of ['home', 'collection', 'future', 'ideas', 'story', 'privacy']) {
  const rel = view === 'home' ? 'index.html' : SEO.pathFor(view).slice(1) + 'index.html';
  write(rel, page(view));
  urls.push(SEO.pathFor(view));
}
/* Remove pages for pieces that were taken out of products.js */
const piecesDir = path.join(ROOT, 'pieces');
if (fs.existsSync(piecesDir)) {
  const keep = new Set(all.map(p => p.slug));
  for (const d of fs.readdirSync(piecesDir)) if (!keep.has(d)) fs.rmSync(path.join(piecesDir, d), { recursive: true });
}
for (const p of all) {
  write('pieces/' + p.slug + '/index.html', page('product', p));
  urls.push(SEO.pathFor('product', p.slug));
}
write('404.html', page('home', null, true));

const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n');

console.log(`Built ${urls.length} pages, 404.html and sitemap.xml.`);
