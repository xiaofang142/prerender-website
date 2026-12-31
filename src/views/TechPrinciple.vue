<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '../components/AppIcon.vue'

const { t } = useI18n()

interface TechArticle {
  id: string
  icon: string
  date: string
  title: string
  subtitle: string
  category: string
  excerpt: string
}

const articleMeta: { id: string; icon: string; date: string }[] = [
  { id: 'prerender-tech', icon: 'render', date: '2026-01-02' },
  { id: 'crawler-identification', icon: 'search', date: '2026-01-05' },
  { id: 'smart-routing', icon: 'route', date: '2026-01-06' },
  { id: 'rendering-warming', icon: 'zap', date: '2026-01-07' },
  { id: 'headless-chromium', icon: 'layers', date: '2026-01-08' },
  { id: 'redis-cache', icon: 'database', date: '2026-01-09' }
]

const techArticles = computed<TechArticle[]>(() =>
  articleMeta.map((meta) => ({
    ...meta,
    title: t(`techPrinciple.articles.items.${meta.id}.title`),
    subtitle: t(`techPrinciple.articles.items.${meta.id}.subtitle`),
    category: t(`techPrinciple.articles.items.${meta.id}.category`),
    excerpt: t(`techPrinciple.articles.items.${meta.id}.excerpt`)
  }))
)
</script>

<template>
  <div class="tech-principle-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">{{ $t('techPrinciple.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('techPrinciple.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            {{ $t('techPrinciple.intro.text') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Articles Grid -->
    <section class="articles-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('techPrinciple.articles.title') }}</h2>
        <div class="articles-grid">
          <div v-for="article in techArticles" :key="article.id" class="article-card cyber-card">
            <div class="article-header">
              <span class="article-icon"><AppIcon :name="article.icon" :size="18" /></span>
              <span class="article-category">{{ article.category }}</span>
            </div>
            <h3 class="article-title">{{ article.title }}</h3>
            <p class="article-subtitle">{{ article.subtitle }}</p>
            <p class="article-excerpt">{{ article.excerpt }}</p>
            <div class="article-footer">
              <span class="article-date">{{ article.date }}</span>
              <router-link :to="`/article/${article.id}`" class="read-more">
                {{ $t('techPrinciple.articles.readMore') }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Sections -->
    <section class="related-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('techPrinciple.related.title') }}</h2>
        <div class="related-grid">
          <router-link to="/features" class="related-card cyber-card">
            <span class="related-icon"><AppIcon name="shield" :size="18" /></span>
            <h3 class="related-title">{{ $t('techPrinciple.related.features.title') }}</h3>
            <p class="related-desc">{{ $t('techPrinciple.related.features.desc') }}</p>
          </router-link>
          <router-link to="/tech-doc" class="related-card cyber-card">
            <span class="related-icon"><AppIcon name="book" :size="18" /></span>
            <h3 class="related-title">{{ $t('techPrinciple.related.docs.title') }}</h3>
            <p class="related-desc">{{ $t('techPrinciple.related.docs.desc') }}</p>
          </router-link>
          <router-link to="/installation" class="related-card cyber-card">
            <span class="related-icon"><AppIcon name="layers" :size="18" /></span>
            <h3 class="related-title">{{ $t('techPrinciple.related.installation.title') }}</h3>
            <p class="related-desc">{{ $t('techPrinciple.related.installation.desc') }}</p>
          </router-link>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cyber-card">
          <h2 class="cta-title">{{ $t('techPrinciple.cta.title') }}</h2>
          <p class="cta-description">
            {{ $t('techPrinciple.cta.description') }}
          </p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              {{ $t('techPrinciple.cta.install') }}
            </router-link>
            <a href="https://gitee.com/xhpmayun/prerender-shield" target="_blank" rel="noopener" class="cyber-button">
              {{ $t('techPrinciple.cta.source') }}
            </a>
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
  color: var(--text-secondary);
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
  color: var(--text-secondary);
  text-align: left;
  max-width: none;
  margin: 0;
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
  box-shadow: 0 0 30px rgba(69, 227, 164, 0.3);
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
  background: rgba(69, 227, 164, 0.1);
  border: 1px solid rgba(69, 227, 164, 0.3);
  border-radius: 20px;
  font-size: 12px;
  color: var(--accent);
}

.article-title {
  font-size: 1.4rem;
  margin-bottom: 8px;
  color: var(--text-primary);
}

.article-subtitle {
  font-size: 1rem;
  color: var(--accent-blue);
  margin-bottom: 15px;
}

.article-excerpt {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  flex-grow: 1;
  margin-bottom: 20px;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid rgba(69, 227, 164, 0.2);
}

.article-date {
  font-size: 13px;
  color: var(--text-secondary);
}

.read-more {
  color: var(--accent);
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
}

.read-more:hover {
  text-shadow: 0 0 10px var(--accent);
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
  box-shadow: 0 0 25px var(--accent);
}

.related-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 15px;
}

.related-title {
  font-size: 1.3rem;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.related-desc {
  font-size: 0.95rem;
  color: var(--text-secondary);
}

/* CTA Section */
.cta-section {
  padding: 60px 0;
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
