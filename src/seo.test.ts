/**
 * SEO 资产完整性守护测试。
 *
 * 背景: sitemap 曾缺失 2 篇已发布文章（人肉 diff 才发现）。
 * 此测试固化三向一致性: sitemap.xml ↔ articles 数据 ↔ 官网路由。
 */
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(__dirname, '..')
const SITE_URL = 'https://prerender.websitetool.cn'

function extractSitemapUrls(file: string): string[] {
  const raw = readFileSync(join(ROOT, 'public', file), 'utf-8')
  if (file.endsWith('.xml')) {
    return [...raw.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  }
  return raw
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('http'))
}

function articleIdsFromData(): string[] {
  const src = readFileSync(join(ROOT, 'src/data/articles.ts'), 'utf-8')
  return [...src.matchAll(/^\s*'([a-z0-9-]+)':\s*\{/gm)].map((m) => m[1])
}

function routePathsFromRouter(): string[] {
  const src = readFileSync(join(ROOT, 'src/router/index.ts'), 'utf-8')
  return [...src.matchAll(/path:\s*'([^']*)'/g)].map((m) => m[1]).filter((p) => !p.includes(':'))
}

describe('sitemap integrity', () => {
  const xmlUrls = extractSitemapUrls('sitemap.xml')
  const txtUrls = extractSitemapUrls('sitemap.txt')

  it('sitemap.xml and sitemap.txt list identical URLs', () => {
    expect(new Set(txtUrls)).toEqual(new Set(xmlUrls))
  })

  it('every article is listed in the sitemap', () => {
    const ids = articleIdsFromData()
    expect(ids.length).toBeGreaterThanOrEqual(12)
    for (const id of ids) {
      expect(xmlUrls, `article ${id} missing from sitemap`).toContain(`${SITE_URL}/article/${id}`)
    }
  })

  it('no stale article URLs in the sitemap', () => {
    const ids = new Set(articleIdsFromData())
    const stale = xmlUrls.filter((u) => {
      const m = u.match(/\/article\/([a-z0-9-]+)$/)
      return m && !ids.has(m[1])
    })
    expect(stale).toEqual([])
  })

  it('all static routes are covered by the sitemap', () => {
    for (const p of routePathsFromRouter()) {
      if (p === '/' || p === '') continue
      expect(xmlUrls, `route ${p} missing from sitemap`).toContain(`${SITE_URL}${p}`)
    }
  })

  it('robots.txt points to the sitemap file', () => {
    const robots = readFileSync(join(ROOT, 'public/robots.txt'), 'utf-8')
    expect(robots).toMatch(/^Sitemap:\s*https:\/\/prerender\.websitetool\.cn\/sitemap\.xml$/m)
  })
})


describe('structured data & SEO metadata guard (SEO-01/02)', () => {
  it('index.html ships Organization + WebSite JSON-LD', () => {
    const html = readFileSync(join(ROOT, 'index.html'), 'utf-8')
    const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    expect(m, 'JSON-LD script block missing').toBeTruthy()
    const data = JSON.parse(m![1])
    const nodes = (data['@graph'] || [data]) as Array<Record<string, unknown>>
    const types = nodes.map((n) => n['@type'])
    expect(types).toContain('Organization')
    expect(types).toContain('WebSite')
  })

  it('every routed page has seo title/description/keywords in zh and en', () => {
    const routerSrc = readFileSync(join(ROOT, 'src/router/index.ts'), 'utf-8')
    const pairs = [...routerSrc.matchAll(/path:\s*'([^']+)'[\s\S]{0,220}?seoKey:\s*'([^']+)'/g)]
      .map((m) => ({ path: m[1], key: m[2] }))
      .filter((p) => !p.path.includes(':'))
    expect(pairs.length).toBeGreaterThanOrEqual(10)
    for (const lang of ['zh', 'en']) {
      const seo = JSON.parse(readFileSync(join(ROOT, `src/i18n/locales/${lang}/seo.json`), 'utf-8'))
      for (const { path, key } of pairs) {
        const entry = seo[key]
        expect(entry, `${lang} seo.${key} missing (route ${path})`).toBeTruthy()
        expect(String(entry.title || '').trim().length, `${lang} seo.${key}.title empty`).toBeGreaterThan(0)
        expect(String(entry.description || '').trim().length, `${lang} seo.${key}.description empty`).toBeGreaterThan(0)
        expect(String(entry.keywords || '').trim().length, `${lang} seo.${key}.keywords empty`).toBeGreaterThan(0)
      }
    }
  })
})
