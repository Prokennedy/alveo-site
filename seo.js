/* Page addresses, titles and descriptions for every page.
   Used by the site in the browser and by tools/build-pages.js, so both always agree. */
(function (root) {
  const SITE = 'https://alveojewelry.com';
  const LINE = 'Sculptural, clasp-free jewelry in 316L stainless steel and gold PVD.';
  const PATHS = { home: '/', collection: '/drop-01/', future: '/future-drops/', ideas: '/ideas/', story: '/story/', privacy: '/privacy/' };
  const HASHES = { home: 'home', shop: 'collection', collection: 'collection', future: 'future', ideas: 'ideas', story: 'story', privacy: 'privacy' };

  const pathFor = (view, slug) => (view === 'product' ? '/pieces/' + slug + '/' : PATHS[view] || '/');

  /* '/pieces/x/' -> {view:'product', slug:'x'}; unknown -> null */
  function parse(pathname) {
    let p = (pathname || '/').replace(/\/index\.html$/, '/');
    if (!p.endsWith('/')) p += '/';
    const m = p.match(/^\/pieces\/([a-z0-9-]+)\/$/);
    if (m) return { view: 'product', slug: m[1] };
    for (const v in PATHS) if (PATHS[v] === p) return { view: v };
    return null;
  }

  /* Old '#p-x' and '#collection' links -> the same {view, slug}; in-page anchors -> null */
  function parseHash(hash) {
    const h = (hash || '').replace(/^#/, '');
    if (h.startsWith('p-')) return { view: 'product', slug: h.slice(2) };
    return HASHES[h] ? { view: HASHES[h] } : null;
  }

  function clip(s, n) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (s.length <= n) return s;
    const cut = s.slice(0, n - 1);
    return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '') + '…';
  }

  function meta(view, p, counts) {
    counts = counts || {};
    const img = f => SITE + '/img/' + f;
    const first = p && p.imgs && p.imgs[0] ? (typeof p.imgs[0] === 'string' ? p.imgs[0] : p.imgs[0].file) : '';
    const base = { image: img('alv-005-counterweight-lariat-model.jpg'), url: SITE + pathFor(view, p && p.slug) };
    switch (view) {
      case 'product':
        return Object.assign(base, {
          title: p.name + ': ' + (p.seo || p.cat) + ' in stainless steel | ALVEO',
          description: clip(p.desc, 158),
          image: first ? img(first) : base.image
        });
      case 'collection':
        return Object.assign(base, {
          title: 'Drop 01: ' + (counts.drop || 12) + ' clasp-free pieces in stainless steel and gold PVD | ALVEO',
          description: 'Ear cuffs without piercings, clasp-free necklaces, open cuffs and rings in 316L stainless steel and gold PVD. Drop 01 is in prototyping. Join the waitlist.'
        });
      case 'future':
        return Object.assign(base, {
          title: 'Future drops: vote on what ALVEO makes next | ALVEO',
          description: (counts.future || 6) + ' sculptural steel designs on hold for a future drop. Vote on each one, no email needed, and the most wanted get made first.'
        });
      case 'ideas':
        return Object.assign(base, {
          title: 'Suggest a piece: what would you like to see? | ALVEO',
          description: 'Tell ALVEO about a piece you wish existed, a finish, a size or a change to one of ours. We read every suggestion.'
        });
      case 'story':
        return Object.assign(base, {
          title: 'Our story: jewelry shaped like river stone | ALVEO',
          description: 'Alveo means riverbed. Why we make sculptural, clasp-free jewelry in 316L stainless steel that you put on in seconds and wear all day.'
        });
      case 'privacy':
        return Object.assign(base, { title: 'Privacy | ALVEO', description: 'What ALVEO collects when you join the waitlist, vote or send an idea, and what we never do with it.' });
      default:
        return Object.assign(base, {
          title: 'ALVEO | Sculptural, clasp-free stainless steel jewelry',
          description: 'Architectural, clasp-free jewelry in satin-brushed 316L stainless steel and gold PVD. Drop 01 is in prototyping. Join the waitlist and help shape what we make.'
        });
    }
  }

  /* Descriptive alt text for a product photo */
  const alt = (p, cap) => p.name + ', ' + (p.seo || p.cat).toLowerCase() + (cap ? ' (' + cap.toLowerCase() + ')' : '');

  root.ALVEO_SEO = { SITE, LINE, PATHS, pathFor, parse, parseHash, meta, alt, clip };
})(typeof window !== 'undefined' ? window : globalThis);
