<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

// 版本发布与更新日志：与仓库 CHANGELOG / GitHub Releases 保持同一批事实
const GITHUB_RELEASES = 'https://github.com/xiaofang142/PrerenderShield/releases'

const { tm, rt } = useI18n()

interface ReleaseSection {
  title: string
  items: string[]
}

const sections = computed<ReleaseSection[]>(() => {
  const raw = tm('changelog.sections') as unknown as Array<{ title: string; items: string[] }>
  return raw.map((s) => ({
    title: String(rt(s.title as never)),
    items: s.items.map((it) => String(rt(it as never))),
  }))
})

const previous = computed<string[]>(() => {
  const raw = tm('changelog.previous') as unknown as string[]
  return raw.map((p) => String(rt(p as never)))
})
</script>

<template>
  <div class="changelog-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">{{ $t('changelog.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('changelog.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- 最新版本 -->
    <section class="release-section">
      <div class="container">
        <div class="cyber-card release-card">
          <div class="release-head">
            <span class="release-badge">{{ $t('changelog.latest') }}</span>
            <span class="release-version">{{ $t('changelog.version') }}</span>
            <span class="release-date">{{ $t('changelog.date') }}</span>
          </div>

          <div class="release-actions">
            <a :href="GITHUB_RELEASES" target="_blank" rel="noopener" class="cyber-button primary">
              {{ $t('changelog.githubButton') }}
            </a>
            <router-link to="/installation" class="cyber-button secondary">
              {{ $t('changelog.installButton') }}
            </router-link>
          </div>

          <div class="release-grid">
            <article v-for="(sec, i) in sections" :key="i" class="release-block">
              <h3 class="release-block-title">{{ sec.title }}</h3>
              <ul class="release-list">
                <li v-for="(item, j) in sec.items" :key="j">{{ item }}</li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- 历史版本 -->
    <section class="previous-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('changelog.previousTitle') }}</h2>
        <div class="cyber-card">
          <ul class="release-list previous-list">
            <li v-for="(p, i) in previous" :key="i">{{ p }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-hero {
  padding: 60px 0;
  text-align: center;
  background: rgba(0, 0, 0, 0.2);
}
.page-title { font-size: 3rem; margin-bottom: 15px; font-weight: bold; }
.page-subtitle { font-size: 1.2rem; color: var(--text-secondary); max-width: 720px; margin: 0 auto; }

.release-section { padding: 40px 0 20px; }
.release-card { padding: 28px; }
.release-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 18px; }
.release-badge {
  font-size: 0.75rem; letter-spacing: 1px; text-transform: uppercase;
  padding: 2px 10px; border: 1px solid var(--accent); color: var(--accent);
}
.release-version { font-size: 1.6rem; font-weight: bold; font-family: var(--font-mono, monospace); }
.release-date { color: var(--text-muted); font-size: 0.9rem; }
.release-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 24px; }

.release-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
}
.release-block { border-top: 1px solid var(--border-color); padding-top: 14px; }
.release-block-title { font-size: 1.05rem; margin-bottom: 10px; color: var(--text-primary); }
.release-list { margin: 0; padding-left: 18px; color: var(--text-secondary); line-height: 1.8; font-size: 0.92rem; }
.release-list li { margin-bottom: 4px; }

.previous-section { padding: 20px 0 60px; }
.previous-list { padding: 20px 24px 20px 40px; }

@media (max-width: 600px) {
  .page-title { font-size: 2rem; }
  .release-card { padding: 18px; }
}
</style>
