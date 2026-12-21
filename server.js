import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import crypto from 'node:crypto'
import {
  STORE_INFO,
  COLLECTIONS,
  PRODUCTS,
  HERO_SLIDES,
  QUICK_LINKS,
  TESTIMONIALS,
  CLIENT_DIARY,
  BLOG_POSTS,
  REVIEWS,
  INSTAGRAM_POSTS,
  NAV_MENU,
} from './src/data/catalog.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isVercel = Boolean(process.env.VERCEL)
const isProd = process.env.NODE_ENV === 'production' || isVercel
const PORT = Number(process.env.PORT || 5173)

function findManifestPath() {
  const candidates = [
    path.join(__dirname, 'dist', 'manifest.json'),
    path.join(process.cwd(), 'dist', 'manifest.json'),
    path.join(__dirname, '..', 'dist', 'manifest.json'),
    path.join(__dirname, 'dist', '.vite', 'manifest.json'),
    path.join(process.cwd(), 'dist', '.vite', 'manifest.json'),
  ]
  for (const p of candidates) {
    if (fs.existsSync(p)) return p
  }
  return null
}

function loadManifest() {
  const manifestPath = findManifestPath()
  if (!manifestPath) return { manifest: null, raw: '' }
  try {
    const raw = fs.readFileSync(manifestPath, 'utf8')
    return { manifest: JSON.parse(raw), raw }
  } catch (err) {
    console.error('Failed to read Vite manifest:', err)
    return { manifest: null, raw: '' }
  }
}

const manifestCache = isProd ? loadManifest() : { manifest: null, raw: '' }

const ASSET_VERSION = crypto
  .createHash('md5')
  .update(manifestCache.raw || 'adhira-dev-v1')
  .digest('hex')
  .slice(0, 12)

const SHARED_PROPS = {
  store: STORE_INFO,
  navMenu: NAV_MENU,
  collectionsSummary: COLLECTIONS.map(({ slug, title, count, subtitle }) => ({
    slug,
    title,
    count,
    subtitle,
  })),
  quickSearchProducts: PRODUCTS.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    category: p.category,
    collection: p.collection,
    image: p.image,
    badge: p.badge,
  })),
}

function escapeHtmlAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildHtml(pageObj, manifest, viteDev) {
  const encodedPage = escapeHtmlAttr(JSON.stringify(pageObj))

  let headAssets = ''
  if (viteDev) {
    headAssets = `
      <script type="module" src="/@vite/client"></script>
      <script type="module" src="/src/app.js"></script>
    `
  } else if (manifest) {
    const entry = manifest['src/app.js']
    if (entry?.css) {
      for (const cssFile of entry.css) {
        headAssets += `<link rel="stylesheet" href="/${cssFile}">\n`
      }
    }
    if (entry?.file) {
      headAssets += `<script type="module" src="/${entry.file}"></script>\n`
    }
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Adhira Boutique — Bridal Couture, Kanchipuram Sarees &amp; Custom Designer Wear in Puducherry</title>
  <meta name="description" content="Adhira Boutique at 1 9, SH 49, Lawspet, Puducherry, 605008. Bespoke bridal lehengas, Kanchipuram &amp; designer sarees, handworked Aari blouses, Mom &amp; Me combos, and festive couture." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet" />
  ${headAssets}
</head>
<body>
  <div id="app" data-page="${encodedPage}"></div>
</body>
</html>`
}

function homeProps() {
  return {
    heroSlides: HERO_SLIDES,
    quickLinks: QUICK_LINKS,
    collections: COLLECTIONS,
    bestSellers: PRODUCTS.filter((p) => p.isBestSeller),
    newArrivals: PRODUCTS.filter((p) => p.isNewArrival),
    testimonials: TESTIMONIALS,
    clientDiary: CLIENT_DIARY,
    blogPosts: BLOG_POSTS,
    reviews: REVIEWS,
    instagramPosts: INSTAGRAM_POSTS,
  }
}

export function createApp({ vite = null } = {}) {
  const app = express()
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  if (vite) {
    app.use(vite.middlewares)
  } else if (!isVercel) {
    app.use(express.static(path.join(__dirname, 'dist'), { index: false }))
    app.use(express.static(path.join(__dirname, 'public'), { index: false }))
  }

  async function renderInertia(req, res, component, props = {}) {
    const rawUrl = req.originalUrl || '/'
    const url = rawUrl.startsWith('/api/index') ? '/' : rawUrl
    const page = {
      component,
      props: {
        ...SHARED_PROPS,
        ...props,
      },
      url,
      version: ASSET_VERSION,
      clearHistory: false,
      encryptHistory: false,
    }

    const isInertia = req.header('X-Inertia') === 'true'
    const clientVersion = req.header('X-Inertia-Version')

    if (isInertia && req.method === 'GET' && clientVersion && clientVersion !== ASSET_VERSION) {
      res.set('X-Inertia-Location', url)
      return res.status(409).end()
    }

    if (isInertia) {
      res.set('X-Inertia', 'true')
      res.set('Vary', 'X-Inertia')
      const partialData = req.header('X-Inertia-Partial-Data')
      const partialComponent = req.header('X-Inertia-Partial-Component')
      if (partialData && partialComponent === component) {
        const keys = partialData.split(',').map((k) => k.trim())
        const filtered = {}
        for (const k of keys) {
          if (k in page.props) filtered[k] = page.props[k]
        }
        page.props = filtered
      }
      return res.status(200).json(page)
    }

    const manifest = manifestCache.manifest || loadManifest().manifest
    let html = buildHtml(page, manifest, Boolean(vite))
    if (vite) {
      html = await vite.transformIndexHtml(url, html)
    }
    return res.status(200).set('Content-Type', 'text/html; charset=utf-8').send(html)
  }

  // Storefront Routes
  app.get('/', (req, res) => {
    renderInertia(req, res, 'Home', homeProps())
  })

  app.get('/collections/:slug?', (req, res) => {
    const slug = req.params.slug || 'all'
    const activeCollection =
      slug === 'all'
        ? {
            slug: 'all',
            title: 'All Collections',
            subtitle:
              'Handcrafted bridal couture, Kanchipuram silk sarees, Aari blouses, designer gowns & family ensembles from Lawspet, Puducherry.',
            image: '/images/hero-bridal.jpg',
          }
        : slug === 'best-sellers'
          ? {
              slug: 'best-sellers',
              title: 'Best Sellers',
              subtitle: 'Our most-loved bridal lehengas, signature sarees, and customized couture silhouettes.',
              image: '/images/hero-bridal.jpg',
            }
          : slug === 'new-arrivals'
            ? {
                slug: 'new-arrivals',
                title: 'New Arrivals',
                subtitle: 'Fresh from our Lawspet atelier — seasonal weaves, pastel organzas, and hand-embroidered statements.',
                image: '/images/hero-sarees.jpg',
              }
            : COLLECTIONS.find((c) => c.slug === slug) || {
                slug: 'all',
                title: 'All Collections',
                subtitle: 'Explore every handcrafted design at Adhira Boutique.',
                image: '/images/hero-mom-me.jpg',
              }

    let items = [...PRODUCTS]
    if (slug === 'best-sellers') {
      items = PRODUCTS.filter((p) => p.isBestSeller)
    } else if (slug === 'new-arrivals') {
      items = PRODUCTS.filter((p) => p.isNewArrival)
    } else if (slug === 'sale') {
      items = PRODUCTS.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price)
    } else if (slug !== 'all' && slug !== 'ready-to-ship') {
      const matched = PRODUCTS.filter((p) => p.collection === slug || p.tags?.includes(slug))
      if (matched.length > 0) items = matched
    } else if (slug === 'ready-to-ship') {
      items = PRODUCTS.filter((p) => p.readyToShip)
    }

    renderInertia(req, res, 'Collection', {
      collection: activeCollection,
      collections: COLLECTIONS,
      products: items,
      activeSlug: slug,
    })
  })

  app.get('/products/:slug', (req, res) => {
    const product = PRODUCTS.find((p) => p.slug === req.params.slug) || PRODUCTS[0]
    const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)
    renderInertia(req, res, 'Product', {
      product,
      relatedProducts: related,
    })
  })

  app.get('/about', (req, res) => {
    renderInertia(req, res, 'About', {
      testimonials: TESTIMONIALS,
    })
  })

  app.get('/contact', (req, res) => {
    renderInertia(req, res, 'Contact', {})
  })

  app.get('/journal/:slug?', (req, res) => {
    const selectedSlug = req.params.slug || null
    const selectedPost = selectedSlug ? BLOG_POSTS.find((b) => b.slug === selectedSlug) || null : null
    renderInertia(req, res, 'Journal', {
      blogPosts: BLOG_POSTS,
      selectedPost,
    })
  })

  // Render Home safely for any unmatched route (avoids redirect loops on Vercel rewrites)
  app.use((req, res) => {
    renderInertia(req, res, 'Home', homeProps())
  })

  return app
}

// Default export for Vercel Serverless Functions
const app = createApp()
export default app

// Run local server only when executed directly (`node server.js`), never inside Vercel Functions
const isDirectRun =
  !isVercel && process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isDirectRun) {
  ;(async () => {
    if (!isProd) {
      const { createServer: createViteServer } = await import('vite')
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'custom',
      })
      const devApp = createApp({ vite })
      devApp.listen(PORT, () => {
        console.log(`Adhira Boutique (Vue 3 + Inertia.js dev) running at http://localhost:${PORT}`)
      })
    } else {
      app.listen(PORT, () => {
        console.log(`Adhira Boutique (Vue 3 + Inertia.js) running at http://localhost:${PORT}`)
      })
    }
  })()
}
