import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import PainPoints from '../views/PainPoints.vue'
import TechPrinciple from '../views/TechPrinciple.vue'
import CompetitorComparison from '../views/CompetitorComparison.vue'
import Features from '../views/Features.vue'
import TechDoc from '../views/TechDoc.vue'
import Installation from '../views/Installation.vue'
import Article from '../views/Article.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: {
        title: 'Prerender Shield - 企业级 Web 应用中间件 | 安全防护 + SEO 优化',
        keywords: '预渲染, SEO优化, Web安全, WAF防火墙, OWASP防护, 爬虫识别, 前后端分离',
        description: 'Prerender Shield 是一款企业级 Web 应用中间件，提供安全防护与预渲染功能。一体化解决前后端分离架构下的 SEO 优化和安全防护需求。'
      }
    },
    {
      path: '/pain-points',
      name: 'pain-points',
      component: PainPoints,
      meta: {
        title: '行业痛点 - Prerender Shield',
        keywords: '前后端分离痛点, SPA SEO问题, Web安全威胁, 渲染性能问题',
        description: '深入分析前后端分离架构下的 SEO 挑战和安全风险，包括爬虫兼容性、安全防护缺失、技术栈碎片化等问题。'
      }
    },
    {
      path: '/tech-principle',
      name: 'tech-principle',
      component: TechPrinciple,
      meta: {
        title: '技术原理 - Prerender Shield',
        keywords: '预渲染技术, Headless Chromium, 智能路由, 渲染引擎原理',
        description: '了解 Prerender Shield 的核心技术原理，包括 Headless Chromium 渲染、智能流量路由、实例池管理等。'
      }
    },
    {
      path: '/article/:id',
      name: 'article',
      component: Article,
      meta: {
        title: '文章详情 - Prerender Shield',
        keywords: '预渲染, SEO优化, Web安全',
        description: 'Prerender Shield 技术文章，详细解析预渲染技术、安全防护、SEO 优化等话题。'
      }
    },
    {
      path: '/competitor-comparison',
      name: 'competitor-comparison',
      component: CompetitorComparison,
      meta: {
        title: '竞品对比 - Prerender Shield',
        keywords: 'Prerender.io对比, Cloudflare对比, WAF方案对比, 预渲染服务对比',
        description: 'Prerender Shield 与 Prerender.io、Cloudflare 等竞品的详细对比，展示在功能、性能、成本等方面的优势。'
      }
    },
    {
      path: '/features',
      name: 'features',
      component: Features,
      meta: {
        title: '功能特性 - Prerender Shield',
        keywords: 'OWASP防护, 爬虫识别, 多级缓存, 规则引擎, 威胁检测',
        description: 'Prerender Shield 提供 OWASP Top 10 防护、智能爬虫识别、多级缓存优化、自定义规则引擎等企业级功能特性。'
      }
    },
    {
      path: '/tech-doc',
      name: 'tech-doc',
      component: TechDoc,
      meta: {
        title: '技术文档 - Prerender Shield',
        keywords: 'API文档, 配置说明, 部署指南, 开发文档',
        description: 'Prerender Shield 完整技术文档，包括架构说明、API参考、配置指南、部署教程等。'
      }
    },
    {
      path: '/installation',
      name: 'installation',
      component: Installation,
      meta: {
        title: '安装指南 - Prerender Shield',
        keywords: '安装部署, Docker部署, 一键安装, 环境配置',
        description: 'Prerender Shield 安装部署指南，支持 Docker、脚本安装等多种方式，快速开始使用。'
      }
    }
  ]
})

router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title as string
  }
  
  let keywords = to.meta.keywords as string | undefined
  let description = to.meta.description as string | undefined
  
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
  
  next()
})

export default router
