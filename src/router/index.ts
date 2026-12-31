import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router'
import i18n from '../i18n'

// 页面组件懒加载：首屏只加载 Home，其余按需拉取
const Home = () => import('../views/Home.vue')
const PainPoints = () => import('../views/PainPoints.vue')
const TechPrinciple = () => import('../views/TechPrinciple.vue')
const CompetitorComparison = () => import('../views/CompetitorComparison.vue')
const Features = () => import('../views/Features.vue')
const TechDoc = () => import('../views/TechDoc.vue')
const Installation = () => import('../views/Installation.vue')
const Article = () => import('../views/Article.vue')
const OpenSource = () => import('../views/OpenSource.vue')
const Changelog = () => import('../views/Changelog.vue')
const SeoEngine = () => import('../views/SeoEngine.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: { seoKey: 'home' }
    },
    {
      path: '/pain-points',
      name: 'pain-points',
      component: PainPoints,
      meta: { seoKey: 'painPoints' }
    },
    {
      path: '/tech-principle',
      name: 'tech-principle',
      component: TechPrinciple,
      meta: { seoKey: 'techPrinciple' }
    },
    {
      path: '/article/:id',
      name: 'article',
      component: Article,
      meta: { seoKey: 'article' }
    },
    {
      path: '/competitor-comparison',
      name: 'competitor-comparison',
      component: CompetitorComparison,
      meta: { seoKey: 'competitorComparison' }
    },
    {
      path: '/features',
      name: 'features',
      component: Features,
      meta: { seoKey: 'features' }
    },
    {
      path: '/tech-doc',
      name: 'tech-doc',
      component: TechDoc,
      meta: { seoKey: 'techDoc' }
    },
    {
      path: '/installation',
      name: 'installation',
      component: Installation,
      meta: { seoKey: 'installation' }
    },
    {
      path: '/open-source',
      name: 'open-source',
      component: OpenSource,
      meta: { seoKey: 'openSource' }
    },
    {
      path: '/changelog',
      name: 'changelog',
      component: Changelog,
      meta: { seoKey: 'changelog' }
    },
    {
      path: '/seo',
      name: 'seo-engine',
      component: SeoEngine,
      meta: { seoKey: 'seoEngine' }
    }
  ]
})

// 站点根地址：官网构建沿用生产域名，GitHub Pages 构建通过 VITE_SITE_URL 覆盖
const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://prerender.websitetool.cn'

/** 按当前 locale 从 i18n 取路由 SEO 文案并写入 document（路由切换与语言切换时都会调用） */
export function applyRouteMeta(to: RouteLocationNormalized) {
  const key = to.meta.seoKey as string | undefined
  const t = (path: string): string =>
    key ? (i18n.global.t as (k: string) => string)(`seo.${key}.${path}`) : ''

  const title = t('title')
  const keywords = t('keywords')
  const description = t('description')

  if (title) {
    document.title = title
  }

  const existingKeywords = document.querySelector('meta[name="keywords"]')
  const existingDescription = document.querySelector('meta[name="description"]')

  if (existingKeywords) {
    existingKeywords.setAttribute('content', keywords || '')
  } else {
    const metaKeywords = document.createElement('meta')
    metaKeywords.name = 'keywords'
    metaKeywords.content = keywords || ''
    document.head.appendChild(metaKeywords)
  }

  if (existingDescription) {
    existingDescription.setAttribute('content', description || '')
  } else {
    const metaDesc = document.createElement('meta')
    metaDesc.name = 'description'
    metaDesc.content = description || ''
    document.head.appendChild(metaDesc)
  }

  // Open Graph 标签随路由更新（分享/抓取展示）
  const ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle && title) ogTitle.setAttribute('content', title)
  const ogDesc = document.querySelector('meta[property="og:description"]')
  if (ogDesc && description) ogDesc.setAttribute('content', description)
  const ogUrl = document.querySelector('meta[property="og:url"]')
  const pageUrl = `${SITE_URL}${to.path}`
  if (ogUrl) ogUrl.setAttribute('content', pageUrl)

  // canonical 链接随路由更新，避免重复收录
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = pageUrl

  // hreflang 备用链接：告知搜索引擎 zh/en 双语版本对应关系（内容同 URL，语言由客户端协商）
  const hreflangs = [
    { lang: 'zh-CN', existing: true },
    { lang: 'en', existing: false },
    { lang: 'x-default', existing: false },
  ]
  for (const { lang } of hreflangs) {
    let link = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`) as HTMLLinkElement | null
    if (!link) {
      link = document.createElement('link')
      link.rel = 'alternate'
      link.setAttribute('hreflang', lang)
      document.head.appendChild(link)
    }
    link.href = pageUrl
  }
}

router.beforeEach((to, _from, next) => {
  // 旧定价页链接永久重定向到开源页
  if (to.path === '/pricing') {
    next('/open-source')
    return
  }
  applyRouteMeta(to)
  next()
})

export default router
