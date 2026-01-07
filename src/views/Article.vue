<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const articleId = computed(() => route.params.id as string || '')

const articles = ref({
  'spa-seo': {
    title: '前后端分离架构下的SEO挑战',
    subtitle: 'SPA应用如何解决搜索引擎爬虫兼容性问题',
    category: 'SEO优化',
    date: '2026-01-01',
    content: `
      <h2>前后端分离架构的SEO困境</h2>
      <p>在现代化的Web开发中，前后端分离架构（SPA - 单页应用）已成为主流。React、Vue、Angular等框架带来了极佳的开发体验，但同时也带来了显著的SEO挑战。</p>
      
      <h3>爬虫兼容性问题</h3>
      <p>搜索引擎爬虫无法执行JavaScript，这意味着传统搜索引擎爬虫难以解析动态生成的内容。</p>
      <ul>
        <li>首屏加载延迟：SPA应用需要先加载JavaScript再渲染内容，影响爬虫抓取效率</li>
        <li>内容索引不完整：动态路由和异步加载的内容可能无法被完整索引</li>
        <li>元数据更新滞后：页面标题和描述等元数据可能无法及时更新</li>
      </ul>
      
      <h3>Prerender Shield的解决方案</h3>
      <p>Prerender Shield通过智能识别搜索引擎爬虫，自动将动态页面渲染为静态HTML返回，从根本上解决了这个问题。</p>
      
      <h3>实现原理</h3>
      <p>当检测到搜索引擎爬虫访问时，Prerender Shield会：</p>
      <ol>
        <li>拦截爬虫请求</li>
        <li>使用Headless Chromium渲染完整页面</li>
        <li>提取渲染后的HTML内容</li>
        <li>返回静态HTML给爬虫</li>
      </ol>
    `
  },
  'prerender-tech': {
    title: '预渲染技术原理解析',
    subtitle: '如何实现高效的页面预渲染',
    category: '预渲染技术',
    date: '2026-01-02',
    content: `
      <h2>预渲染技术概述</h2>
      <p>预渲染是一种将动态Web应用在服务器端渲染为静态HTML的技术，目的是提高SEO效果和首屏加载速度。</p>
      
      <h3>核心技术原理</h3>
      <p>Prerender Shield采用Headless Chromium作为渲染引擎，确保渲染结果与真实浏览器完全一致。</p>
      
      <h3>渲染流程</h3>
      <ol>
        <li><strong>请求拦截</strong>：识别搜索引擎爬虫请求</li>
        <li><strong>实例获取</strong>：从Chromium实例池获取可用实例</li>
        <li><strong>页面加载</strong>：使用Chromium加载目标页面</li>
        <li><strong>内容渲染</strong>：等待页面完全渲染，包括异步数据加载</li>
        <li><strong>HTML提取</strong>：提取渲染后的完整HTML内容</li>
        <li><strong>资源清理</strong>：释放Chromium实例资源</li>
      </ol>
      
      <h3>性能优化</h3>
      <p>Prerender Shield通过实例池管理、并发控制、智能缓存等技术，确保高性能渲染。</p>
    `
  },
  'security-threats': {
    title: 'OWASP Top 10安全威胁防护',
    subtitle: '企业级Web应用安全防护指南',
    category: '安全防护',
    date: '2026-01-03',
    content: `
      <h2>OWASP Top 10 安全威胁</h2>
      <p>OWASP Top 10是Web应用安全领域最重要的标准之一，列出了最常见和最危险的安全威胁。</p>
      
      <h3>主要威胁类型</h3>
      
      <h4>1. 注入攻击</h4>
      <p>通过正则匹配和语法分析，检测并拦截SQL注入、NoSQL注入和命令注入攻击。</p>
      
      <h4>2. 跨站脚本(XSS)</h4>
      <p>实现输入过滤和输出编码，防止存储型XSS、反射型XSS和DOM XSS攻击。</p>
      
      <h4>3. 跨站请求伪造(CSRF)</h4>
      <p>通过令牌验证和Origin检查，防止CSRF攻击。</p>
      
      <h4>4. 不安全反序列化</h4>
      <p>实现类型安全检查和序列化白名单，防止不安全反序列化攻击。</p>
      
      <h4>5. 敏感数据泄露</h4>
      <p>实现数据加密和安全头配置，防止敏感数据泄露。</p>
      
      <h3>Prerender Shield的防护能力</h3>
      <p>Prerender Shield提供企业级安全防护，全面覆盖OWASP Top 10威胁。</p>
    `
  },
  'waf-firewall': {
    title: 'WAF防火墙工作原理',
    subtitle: 'Web应用防火墙技术详解',
    category: 'WAF防火墙',
    date: '2026-01-04',
    content: `
      <h2>WAF防火墙概述</h2>
      <p>Web应用防火墙（WAF）是保护Web应用免受恶意攻击的安全系统。</p>
      
      <h3>核心功能</h3>
      <ul>
        <li><strong>请求过滤</strong>：过滤恶意请求和非法数据</li>
        <li><strong>攻击检测</strong>：实时检测各类Web攻击</li>
        <li><strong>访问控制</strong>：基于IP、地理位置的访问控制</li>
        <li><strong>日志审计</strong>：记录安全事件，支持溯源分析</li>
      </ul>
      
      <h3>Prerender Shield的WAF特性</h3>
      <p>Prerender Shield将WAF功能与预渲染深度集成，提供一体化安全解决方案。</p>
    `
  },
  'crawler-identification': {
    title: '搜索引擎爬虫智能识别',
    subtitle: '如何准确识别和区分爬虫请求',
    category: '爬虫识别',
    date: '2026-01-05',
    content: `
      <h2>爬虫识别技术</h2>
      <p>Prerender Shield采用多种技术智能识别搜索引擎爬虫。</p>
      
      <h3>识别方法</h3>
      <ol>
        <li><strong>User-Agent分析</strong>：识别Googlebot、Bingbot等知名爬虫</li>
        <li><strong>行为模式检测</strong>：基于请求频率、路径模式进行智能识别</li>
        <li><strong>IP反查</strong>：验证爬虫IP是否属于搜索引擎</li>
        <li><strong>DNS验证</strong>：通过DNS查询确认爬虫身份</li>
      </ol>
      
      <h3>支持的爬虫</h3>
      <p>支持Google、Bing、百度、360、搜狗等主流搜索引擎爬虫识别。</p>
    `
  },
  'smart-routing': {
    title: '智能流量路由系统',
    subtitle: '按需渲染，智能分配请求',
    category: '智能路由',
    date: '2026-01-06',
    content: `
      <h2>智能流量路由</h2>
      <p>Prerender Shield通过智能流量路由，实现资源的按需分配。</p>
      
      <h3>路由策略</h3>
      <ul>
        <li><strong>爬虫请求</strong> → 渲染预热 → 返回静态HTML</li>
        <li><strong>普通用户请求</strong> → 直接转发 → 原样响应</li>
        <li><strong>API请求</strong> → 安全检查 → 转发或拦截</li>
      </ul>
      
      <h3>优势</h3>
      <p>避免资源浪费，只对需要预渲染的请求进行渲染，提高系统效率。</p>
    `
  },
  'rendering-warming': {
    title: '页面渲染预热机制',
    subtitle: '主动预热，提升缓存命中率',
    category: '渲染预热',
    date: '2026-01-07',
    content: `
      <h2>渲染预热机制</h2>
      <p>Prerender Shield支持主动预热机制，提前渲染页面，提升缓存命中率。</p>
      
      <h3>预热方式</h3>
      <ol>
        <li><strong>Sitemap解析</strong>：自动解析sitemap.xml，批量预热</li>
        <li><strong>API预热</strong>：通过API接口主动触发预热</li>
        <li><strong>定时任务</strong>：配置定时预热任务</li>
      </ol>
      
      <h3>优势</h3>
      <p>确保页面在用户访问前已完成渲染，提升用户体验和SEO效果。</p>
    `
  },
  'headless-chromium': {
    title: 'Headless Chromium渲染引擎',
    subtitle: '使用无头浏览器实现完美渲染',
    category: '技术文档',
    date: '2026-01-08',
    content: `
      <h2>Headless Chromium</h2>
      <p>Prerender Shield使用Headless Chromium作为渲染引擎，确保渲染结果与真实浏览器完全一致。</p>
      
      <h3>技术特点</h3>
      <ul>
        <li><strong>标准浏览器引擎</strong>：使用Chrome内核，渲染结果完全一致</li>
        <li><strong>实例池管理</strong>：复用Chromium实例，降低内存消耗</li>
        <li><strong>并发控制</strong>：智能并发限制，防止资源耗尽</li>
        <li><strong>超时机制</strong>：可配置渲染超时，避免长时间阻塞</li>
      </ul>
      
      <h3>使用场景</h3>
      <p>适用于React、Vue、Angular等框架开发的前端应用。</p>
    `
  },
  'redis-cache': {
    title: 'Redis多级缓存系统',
    subtitle: '高性能缓存架构设计',
    category: '技术文档',
    date: '2026-01-09',
    content: `
      <h2>Redis缓存系统</h2>
      <p>Prerender Shield采用多级缓存架构，提供高效的缓存策略。</p>
      
      <h3>缓存层级</h3>
      <ol>
        <li><strong>内存缓存</strong>：L1缓存，最高速，容量有限</li>
        <li><strong>Redis缓存</strong>：L2缓存，支持分布式</li>
        <li><strong>本地文件缓存</strong>：L3缓存，持久化存储</li>
      </ol>
      
      <h3>缓存策略</h3>
      <ul>
        <li>智能过期：基于内容哈希的缓存失效策略</li>
        <li>条件更新：支持If-Modified-Since、ETag等HTTP缓存头</li>
        <li>预热机制：支持sitemap解析和定时批量预热</li>
      </ul>
    `
  },
  'open-source': {
    title: '开源自托管优势',
    subtitle: '完全自主可控的部署方案',
    category: '部署指南',
    date: '2026-01-10',
    content: `
      <h2>开源自托管</h2>
      <p>Prerender Shield完全开源，支持私有化部署，数据完全自主可控。</p>
      
      <h3>开源优势</h3>
      <ul>
        <li><strong>零成本</strong>：免费使用，无商业授权费用</li>
        <li><strong>完全可控</strong>：私有化部署，数据不出本地</li>
        <li><strong>定制灵活</strong>：可根据需求自由定制</li>
        <li><strong>社区支持</strong>：活跃的开源社区支持</li>
      </ul>
      
      <h3>部署方式</h3>
      <p>支持一键脚本安装，快速部署到您的服务器。</p>
    `
  }
})

const article = computed(() => {
  const id = articleId.value
  return articles.value[id as keyof typeof articles.value] || {
    title: '文章详情',
    subtitle: '',
    category: '未分类',
    date: '',
    content: '<p>文章内容加载中...</p>'
  }
})

const relatedArticles = ref([
  { id: 'spa-seo', title: '前后端分离架构下的SEO挑战' },
  { id: 'prerender-tech', title: '预渲染技术原理解析' },
  { id: 'security-threats', title: 'OWASP Top 10安全威胁防护' }
])

watch(article, (newArticle: typeof article.value) => {
  if (newArticle && newArticle.title) {
    document.title = `${newArticle.title} - Prerender Shield`
    
    const metaKeywords = document.querySelector('meta[name="keywords"]')
    const metaDescription = document.querySelector('meta[name="description"]')
    
    if (metaKeywords) {
      metaKeywords.setAttribute('content', `${newArticle.category}, ${newArticle.title}, Prerender Shield`)
    }
    if (metaDescription) {
      metaDescription.setAttribute('content', newArticle.subtitle || newArticle.title)
    }
  }
}, { immediate: true })
</script>

<template>
  <div class="article-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <router-link to="/">首页</router-link>
          <span>/</span>
          <router-link to="/tech-principle">技术原理</router-link>
          <span>/</span>
          <span class="current">{{ article.title }}</span>
        </div>
        <h1 class="page-title gradient-text">{{ article.title }}</h1>
        <p class="page-subtitle">{{ article.subtitle }}</p>
        <div class="article-meta">
          <span class="meta-item">{{ article.category }}</span>
          <span class="meta-item">{{ article.date }}</span>
        </div>
      </div>
    </section>

    <!-- Article Content -->
    <section class="article-content-section">
      <div class="container">
        <div class="article-layout">
          <div class="article-main">
            <div class="cyber-card article-card">
              <div class="article-body" v-html="article.content"></div>
            </div>
          </div>
          
          <aside class="article-sidebar">
            <div class="cyber-card">
              <h3 class="sidebar-title">相关文章</h3>
              <div class="related-list">
                <router-link 
                  v-for="related in relatedArticles" 
                  :key="related.id" 
                  :to="`/article/${related.id}`"
                  class="related-item"
                >
                  {{ related.title }}
                </router-link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cyber-card">
          <h2 class="cta-title">准备好使用 Prerender Shield 了吗？</h2>
          <p class="cta-description">立即部署 Prerender Shield，为您的 Web 应用提供企业级安全防护和 SEO 优化</p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              开始安装
            </router-link>
            <router-link to="https://gitee.com/xhpmayun/prerender-shield" target="_blank" class="cyber-button">
              查看源码
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.article-page {
  width: 100%;
}

.page-hero {
  padding: 60px 0 40px;
  background: rgba(0, 0, 0, 0.2);
  text-align: center;
}

.breadcrumb {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 30px;
  font-size: 14px;
  color: var(--cyber-text-secondary);
}

.breadcrumb a {
  color: var(--cyber-primary);
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.breadcrumb .current {
  color: var(--cyber-text-secondary);
}

.page-title {
  font-size: 2.8rem;
  margin-bottom: 15px;
  font-weight: bold;
}

.page-subtitle {
  font-size: 1.2rem;
  color: var(--cyber-text-secondary);
  margin-bottom: 20px;
}

.article-meta {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.meta-item {
  padding: 5px 15px;
  background: rgba(0, 255, 136, 0.1);
  border: 1px solid rgba(0, 255, 136, 0.3);
  border-radius: 20px;
  font-size: 14px;
  color: var(--cyber-text-secondary);
}

.article-content-section {
  padding: 60px 0;
}

.article-layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 40px;
}

.article-main {
  min-width: 0;
}

.article-card {
  padding: 40px;
}

.article-body {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--cyber-text-secondary);
}

.article-body h2 {
  font-size: 1.8rem;
  color: var(--cyber-text-primary);
  margin: 30px 0 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--cyber-primary);
}

.article-body h3 {
  font-size: 1.4rem;
  color: var(--cyber-text-primary);
  margin: 25px 0 15px;
}

.article-body h4 {
  font-size: 1.2rem;
  color: var(--cyber-primary);
  margin: 20px 0 10px;
}

.article-body p {
  margin-bottom: 15px;
}

.article-body ul,
.article-body ol {
  margin: 15px 0;
  padding-left: 30px;
}

.article-body li {
  margin-bottom: 10px;
}

.article-body strong {
  color: var(--cyber-primary);
}

.article-sidebar {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.sidebar-title {
  font-size: 1.2rem;
  color: var(--cyber-primary);
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(0, 255, 136, 0.3);
}

.related-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.related-item {
  display: block;
  padding: 12px 15px;
  background: rgba(26, 26, 46, 0.5);
  border: 1px solid rgba(0, 255, 136, 0.2);
  border-radius: 8px;
  color: var(--cyber-text-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 14px;
}

.related-item:hover {
  background: rgba(0, 255, 136, 0.1);
  border-color: var(--cyber-primary);
  color: var(--cyber-primary);
  transform: translateX(5px);
}

.cta-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.cta-title {
  font-size: 2rem;
  margin-bottom: 20px;
  color: var(--cyber-text-primary);
  text-align: center;
}

.cta-description {
  font-size: 1.1rem;
  margin-bottom: 30px;
  color: var(--cyber-text-secondary);
  text-align: center;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.cta-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

@media (max-width: 992px) {
  .article-layout {
    grid-template-columns: 1fr;
  }
  
  .article-sidebar {
    position: static;
    order: -1;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .article-card {
    padding: 25px;
  }
}
</style>
