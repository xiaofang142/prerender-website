<script setup lang="ts">
import { ref } from 'vue'

const techArticles = ref([
  {
    id: 'prerender-tech',
    title: '预渲染技术原理解析',
    subtitle: '如何实现高效的页面预渲染',
    icon: '🚀',
    category: '预渲染技术',
    date: '2026-01-02',
    excerpt: '预渲染是一种将动态Web应用在服务器端渲染为静态HTML的技术，目的是提高SEO效果和首屏加载速度。Prerender Shield采用Headless Chromium作为渲染引擎...'
  },
  {
    id: 'crawler-identification',
    title: '搜索引擎爬虫智能识别',
    subtitle: '如何准确识别和区分爬虫请求',
    icon: '🔍',
    category: '爬虫识别',
    date: '2026-01-05',
    excerpt: 'Prerender Shield采用多种技术智能识别搜索引擎爬虫，包括User-Agent分析、行为模式检测、IP反查、DNS验证等方法。支持Google、Bing、百度等主流搜索引擎...'
  },
  {
    id: 'smart-routing',
    title: '智能流量路由系统',
    subtitle: '按需渲染，智能分配请求',
    icon: '🔄',
    category: '智能路由',
    date: '2026-01-06',
    excerpt: 'Prerender Shield通过智能流量路由，实现资源的按需分配。爬虫请求会导向渲染预热，普通用户请求直接转发，API请求经过安全检查后转发或拦截...'
  },
  {
    id: 'rendering-warming',
    title: '页面渲染预热机制',
    subtitle: '主动预热，提升缓存命中率',
    icon: '🔥',
    category: '渲染预热',
    date: '2026-01-07',
    excerpt: 'Prerender Shield支持主动预热机制，提前渲染页面，提升缓存命中率。支持Sitemap解析、API预热、定时任务等多种预热方式...'
  },
  {
    id: 'headless-chromium',
    title: 'Headless Chromium渲染引擎',
    subtitle: '使用无头浏览器实现完美渲染',
    icon: '⚡',
    category: '技术文档',
    date: '2026-01-08',
    excerpt: 'Prerender Shield使用Headless Chromium作为渲染引擎，确保渲染结果与真实浏览器完全一致。支持实例池管理、并发控制、超时机制等优化...'
  },
  {
    id: 'redis-cache',
    title: 'Redis多级缓存系统',
    subtitle: '高性能缓存架构设计',
    icon: '💾',
    category: '技术文档',
    date: '2026-01-09',
    excerpt: 'Prerender Shield采用多级缓存架构，提供高效的缓存策略。包括内存缓存、Redis缓存、本地文件缓存三层，支持智能过期、条件更新、预热机制...'
  }
])
</script>

<template>
  <div class="tech-principle-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">技术原理</h1>
        <p class="page-subtitle">深入了解 Prerender Shield 的核心技术和工作原理</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            Prerender Shield 是一款集防火墙安全防护与预渲染功能于一体的企业级 Web 应用中间件。
            本章节将详细介绍其核心技术原理，包括智能爬虫识别、高效渲染引擎、多级缓存系统等关键技术的实现方式。
          </p>
        </div>
      </div>
    </section>

    <!-- Articles Grid -->
    <section class="articles-section">
      <div class="container">
        <h2 class="section-title gradient-text">技术文章</h2>
        <div class="articles-grid">
          <div v-for="article in techArticles" :key="article.id" class="article-card cyber-card">
            <div class="article-header">
              <span class="article-icon">{{ article.icon }}</span>
              <span class="article-category">{{ article.category }}</span>
            </div>
            <h3 class="article-title">{{ article.title }}</h3>
            <p class="article-subtitle">{{ article.subtitle }}</p>
            <p class="article-excerpt">{{ article.excerpt }}</p>
            <div class="article-footer">
              <span class="article-date">{{ article.date }}</span>
              <router-link :to="`/article/${article.id}`" class="read-more">
                阅读全文 →
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Sections -->
    <section class="related-section">
      <div class="container">
        <h2 class="section-title gradient-text">了解更多</h2>
        <div class="related-grid">
          <router-link to="/features" class="related-card cyber-card">
            <span class="related-icon">🛡️</span>
            <h3 class="related-title">功能特性</h3>
            <p class="related-desc">了解 Prerender Shield 的核心功能特性</p>
          </router-link>
          <router-link to="/tech-doc" class="related-card cyber-card">
            <span class="related-icon">📖</span>
            <h3 class="related-title">技术文档</h3>
            <p class="related-desc">查看详细的技术文档和架构设计</p>
          </router-link>
          <router-link to="/installation" class="related-card cyber-card">
            <span class="related-icon">⚙️</span>
            <h3 class="related-title">安装部署</h3>
            <p class="related-desc">了解如何快速安装和部署 Prerender Shield</p>
          </router-link>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cyber-card">
          <h2 class="cta-title">准备好体验 Prerender Shield 了吗？</h2>
          <p class="cta-description">
            深入了解技术原理后，立即部署 Prerender Shield，为您的 Web 应用提供企业级安全防护和 SEO 优化。
          </p>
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
.tech-principle-page {
  width: 100%;
}

/* Page Hero */
.page-hero {
  padding: 60px 0;
  text-align: center;
  background: rgba(0, 0, 0, 0.2);
}

.page-title {
  font-size: 3rem;
  margin-bottom: 15px;
  font-weight: bold;
}

.page-subtitle {
  font-size: 1.2rem;
  color: var(--cyber-text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

/* Introduction Section */
.introduction-section {
  padding: 40px 0;
}

.intro-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--cyber-text-secondary);
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

/* Articles Section */
.articles-section {
  padding: 60px 0;
}

.section-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 40px;
  font-weight: bold;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.article-card {
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.article-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 30px rgba(0, 255, 136, 0.3);
}

.article-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.article-icon {
  font-size: 2rem;
}

.article-category {
  padding: 5px 12px;
  background: rgba(0, 255, 136, 0.1);
  border: 1px solid rgba(0, 255, 136, 0.3);
  border-radius: 20px;
  font-size: 12px;
  color: var(--cyber-primary);
}

.article-title {
  font-size: 1.4rem;
  margin-bottom: 8px;
  color: var(--cyber-text-primary);
}

.article-subtitle {
  font-size: 1rem;
  color: var(--cyber-secondary);
  margin-bottom: 15px;
}

.article-excerpt {
  font-size: 0.95rem;
  color: var(--cyber-text-secondary);
  line-height: 1.6;
  flex-grow: 1;
  margin-bottom: 20px;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid rgba(0, 255, 136, 0.2);
}

.article-date {
  font-size: 13px;
  color: var(--cyber-text-secondary);
}

.read-more {
  color: var(--cyber-primary);
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
}

.read-more:hover {
  text-shadow: 0 0 10px var(--cyber-primary);
}

/* Related Section */
.related-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.related-card {
  text-align: center;
  text-decoration: none;
  transition: all 0.3s ease;
}

.related-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.related-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 15px;
}

.related-title {
  font-size: 1.3rem;
  color: var(--cyber-text-primary);
  margin-bottom: 10px;
}

.related-desc {
  font-size: 0.95rem;
  color: var(--cyber-text-secondary);
}

/* CTA Section */
.cta-section {
  padding: 60px 0;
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

@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }
  
  .articles-grid {
    grid-template-columns: 1fr;
  }
  
  .section-title {
    font-size: 2rem;
  }
}
</style>
