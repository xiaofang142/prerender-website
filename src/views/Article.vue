<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { articles, getArticle, type ArticleContent, type ArticleLocale } from '../data/articles'

const route = useRoute()
const { t, locale } = useI18n()

const articleId = computed(() => route.params.id as string || '')
const articleLocale = computed<ArticleLocale>(() => (locale.value === 'en' ? 'en' : 'zh'))



const articleExists = computed(() => {
  const id = articleId.value
  return !!articles[id as keyof typeof articles]
})

const article = computed<ArticleContent>(() => {
  const id = articleId.value
  return getArticle(id, articleLocale.value) || {
    title: t('common.articleNotFound'),
    subtitle: '',
    category: t('common.uncategorized'),
    content: `<p>${t('common.articleNotFoundDesc', { id })}</p><p>${t('common.articleNotFoundHint')}</p>`
  }
})

// 相关文章标题跟随当前语言，从文章数据动态取值
const articleDate = computed(() => articles[articleId.value]?.date ?? '')

const relatedIds = [
  'spa-seo',
  'prerender-tech',
  'security-threats',
  'system-requirements',
  'config-management'
]
const relatedArticles = computed(() => {
  const currentCategory = articles[articleId.value]?.[articleLocale.value].category
  // 同分类文章排在前面（稳定排序保持原有相对顺序）
  return relatedIds.map((id) => ({
    id,
    title: articles[id]?.[articleLocale.value].title ?? '',
    category: articles[id]?.[articleLocale.value].category ?? ''
  })).sort((a, b) =>
    Number(b.category === currentCategory) - Number(a.category === currentCategory)
  )
})

watch(article, (newArticle: typeof article.value) => {
  if (newArticle && newArticle.title) {
    document.title = articleExists.value
      ? `${newArticle.title} - Prerender Shield`
      : `${t('common.articleNotFound')} - Prerender Shield`
    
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
          <router-link to="/">{{ $t('nav.home') }}</router-link>
          <span>/</span>
          <router-link to="/tech-principle">{{ $t('nav.techPrinciple') }}</router-link>
          <span>/</span>
          <span class="current">{{ article.title }}</span>
        </div>
        <h1 class="page-title gradient-text">{{ article.title }}</h1>
        <p class="page-subtitle">{{ article.subtitle }}</p>
        <div class="article-meta">
          <span class="meta-item">{{ article.category }}</span>
          <span class="meta-item" v-if="articleDate">{{ articleDate }}</span>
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
              <h3 class="sidebar-title">{{ $t('common.relatedArticles') }}</h3>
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
          <h2 class="cta-title">{{ $t('common.ctaTitle') }}</h2>
          <p class="cta-description">{{ $t('common.ctaDescription') }}</p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              {{ $t('common.startInstall') }}
            </router-link>
            <a href="https://gitee.com/xhpmayun/prerender-shield" target="_blank" rel="noopener" class="cyber-button">
              {{ $t('common.viewSource') }}
            </a>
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
  color: var(--text-secondary);
}

.breadcrumb a {
  color: var(--accent);
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.breadcrumb .current {
  color: var(--text-secondary);
}

.page-title {
  font-size: 2.8rem;
  margin-bottom: 15px;
  font-weight: bold;
}

.page-subtitle {
  font-size: 1.2rem;
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.article-meta {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.meta-item {
  padding: 5px 15px;
  background: rgba(69, 227, 164, 0.1);
  border: 1px solid rgba(69, 227, 164, 0.3);
  border-radius: 20px;
  font-size: 14px;
  color: var(--text-secondary);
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
  color: var(--text-secondary);
}

.article-body h2 {
  font-size: 1.8rem;
  color: var(--text-primary);
  margin: 30px 0 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--accent);
}

.article-body h3 {
  font-size: 1.4rem;
  color: var(--text-primary);
  margin: 25px 0 15px;
}

.article-body h4 {
  font-size: 1.2rem;
  color: var(--accent);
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
  color: var(--accent);
}

.article-sidebar {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.sidebar-title {
  font-size: 1.2rem;
  color: var(--accent);
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(69, 227, 164, 0.3);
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
  border: 1px solid rgba(69, 227, 164, 0.2);
  border-radius: 8px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 14px;
}

.related-item:hover {
  background: rgba(69, 227, 164, 0.1);
  border-color: var(--accent);
  color: var(--accent);
  transform: translateX(5px);
}

.cta-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.cta-title {
  font-size: 2rem;
  margin-bottom: 20px;
  color: var(--text-primary);
  text-align: center;
}

.cta-description {
  font-size: 1.1rem;
  margin-bottom: 30px;
  color: var(--text-secondary);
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
