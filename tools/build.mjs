// Writes the HTML pages from assets/js/content.js and assets/js/views.js.
// Usage: node tools/build.mjs            (no packages to install)
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

// Set this once you have a domain, e.g. 'https://www.example.com', then run the build again.
// It adds canonical links, social share images and sitemap.xml.
const SITE_URL = ''

const root = fileURLToPath(new URL('..', import.meta.url))
const read = f => readFileSync(root + f, 'utf8')
const { PAGES, SLOGAN, EMAIL, esc, viewHTML, art, actions, btn } = vm.runInNewContext(
  read('assets/js/content.js') + read('assets/js/views.js') + ';({ PAGES, SLOGAN, EMAIL, esc, viewHTML, art, actions, btn })'
)
const site = SITE_URL.replace(/\/+$/, '')
const address = page => site + '/' + (page === 'home' ? '' : PAGES[page].file)

const navLink = (page, current, label = PAGES[page].nav) =>
  `<a href="${PAGES[page].file}" data-page="${page}"${page === current ? ' class="on" aria-current="page"' : ''}>${label}</a>`
const links = (pages, current) => pages.map(p => navLink(p, current)).join('\n')
const logo = (alt, width, height) => `<img src="assets/img/logo.png" alt="${alt}" width="${width}" height="${height}">`

function shareTags(page, title, description) {
  const tags = [
    ['og:type', 'website'],
    ['og:site_name', 'Augsphere'],
    ['og:title', title],
    ['og:description', description],
  ]
  if (site) tags.push(['og:url', address(page)], ['og:image', site + '/assets/img/share.jpg'], ['og:image:width', '1200'], ['og:image:height', '630'])
  return tags.map(([k, v]) => `<meta property="${k}" content="${esc(v)}">`).join('\n') + (site ? `\n<meta name="twitter:card" content="summary_large_image">\n<link rel="canonical" href="${address(page)}">` : '')
}

function layout({ page, title, description, main, head = '', isStatic }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
${head}<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="${page === 'kits' ? '#edf3fb' : '#040a14'}">
${isStatic ? '<meta name="robots" content="noindex">' : shareTags(page, title, description)}
<link rel="icon" type="image/png" href="assets/img/favicon.png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="stylesheet" href="assets/css/style.css">
<script>if (location.hash.length > 1) document.documentElement.classList.add('pending')</script>
</head>
<body data-page="${page}"${page === 'kits' ? ' class="light"' : ''}>
<a class="btn to-content" href="#main">Skip to content</a>
<header>
<a href="index.html">${logo('Augsphere home', 696, 136)}</a>
<nav id="nav" aria-label="Main">
${links(['explore', 'labs', 'products', 'solutions'], page)}
${navLink('about', page, 'Our story')}
<details><summary>More ＋</summary><div class="submenu">
${links(['materials', 'industries', 'kits', 'workshop', 'contact'], page)}
</div></details>
</nav>
<a class="btn" href="labs.html">Start a project　›</a>
<button type="button" id="menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav">☰</button>
</header>
<main id="main" tabindex="-1"${isStatic ? ' data-static' : ''}>
${main}
</main>
<footer>
<div>${logo('Augsphere', 170, 33)}<p>${SLOGAN}</p></div>
<div class="links">
${links(['home', 'explore', 'labs', 'products', 'materials', 'solutions', 'industries', 'kits', 'workshop', 'about', 'contact'], page)}
</div>
<a href="mailto:${EMAIL}">${EMAIL} ↗</a>
</footer>
<script src="assets/js/content.js"></script>
<script src="assets/js/views.js"></script>
<script src="assets/js/app.js"></script>
</body>
</html>
`
}

for (const [page, { file, title, description }] of Object.entries(PAGES)) {
  writeFileSync(root + file, layout({ page, title, description, main: viewHTML(page) }))
}

// Hosts show 404.html at any address, so relative links need a fixed starting point.
// GitHub Pages project sites live under /<repository>/ rather than /.
writeFileSync(
  root + '404.html',
  layout({
    page: '404',
    title: 'Page not found | Augsphere',
    description: 'This page could not be found.',
    isStatic: true,
    head: `<base href="/">
<script>if (location.hostname.endsWith('.github.io') && !/\\.html$/.test(location.pathname.split('/')[1])) document.querySelector('base').href = '/' + location.pathname.split('/')[1] + '/'</script>
`,
    main: `<section class="split"><div><em>Error 404</em><h1>Page not found.</h1><p>The link may be old or mistyped. Head home or pick a project to explore.</p>${actions(btn('Back to home', 'home'), btn('Explore projects', 'explore', true))}</div>${art('rover')}</section>`,
  })
)

writeFileSync(root + 'robots.txt', 'User-agent: *\nAllow: /\n' + (site ? `Sitemap: ${site}/sitemap.xml\n` : ''))
if (site) {
  const urls = Object.keys(PAGES).filter(p => p !== 'workshop').map(p => `<url><loc>${address(p)}</loc></url>`).join('\n')
  writeFileSync(root + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
} else rmSync(root + 'sitemap.xml', { force: true })

console.log(`Built ${Object.keys(PAGES).length + 1} pages${site ? ' for ' + site : ' (SITE_URL not set yet)'}`)
