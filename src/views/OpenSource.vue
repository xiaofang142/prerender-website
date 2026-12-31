<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const promises = computed(() => {
  const ids = ['noPaywall', 'unlimitedSites', 'noLicenseCheck', 'mit', 'auditable', 'selfHosted']
  return ids.map((id) => ({
    id,
    title: t(`openSource.promises.${id}.title`),
    desc: t(`openSource.promises.${id}.desc`),
  }))
})

const buildSteps = computed(() =>
  [0, 1, 2, 3].map((i) => ({
    label: t(`openSource.build.steps.${i}.label`),
    command: t(`openSource.build.steps.${i}.command`),
    note: t(`openSource.build.steps.${i}.note`),
  })),
)

const repos = [
  { name: 'GitHub', url: 'https://github.com/xiaofang142/PrerenderShield' },
  { name: 'Gitee', url: 'https://gitee.com/xhpmayun/prerender-shield' },
]
</script>

<template>
  <div class="open-source-page">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">{{ $t('openSource.hero.eyebrow') }}</p>
        <h1 class="page-title gradient-text">{{ $t('openSource.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('openSource.hero.subtitle') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('openSource.promisesTitle') }}</h2>
        <div class="promise-grid">
          <article v-for="p in promises" :key="p.id" class="cyber-card promise-card">
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section dark">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('openSource.build.title') }}</h2>
        <p class="section-desc">{{ $t('openSource.build.desc') }}</p>
        <div class="build-list">
          <div v-for="(step, i) in buildSteps" :key="i" class="cyber-card build-step">
            <div class="step-head">
              <span class="step-index">{{ i + 1 }}</span>
              <h3>{{ step.label }}</h3>
            </div>
            <pre class="step-command"><code>{{ step.command }}</code></pre>
            <p class="step-note">{{ step.note }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('openSource.repos.title') }}</h2>
        <div class="repos">
          <a v-for="r in repos" :key="r.name" :href="r.url" target="_blank" rel="noopener" class="cyber-card repo-card">
            <h3>{{ r.name }}</h3>
            <code>{{ r.url }}</code>
          </a>
        </div>
        <p class="repo-note">{{ $t('openSource.repos.note') }}</p>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <div class="cyber-card">
          <h2 class="cta-title">{{ $t('openSource.cta.title') }}</h2>
          <p class="cta-desc">{{ $t('openSource.cta.desc') }}</p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">{{ $t('openSource.cta.installButton') }}</router-link>
            <a href="https://github.com/xiaofang142/PrerenderShield" target="_blank" rel="noopener" class="cyber-button">{{ $t('openSource.cta.repoButton') }}</a>
          </div>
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
.eyebrow {
  font-size: 0.8rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 12px;
}
.page-title {
  font-size: 3rem;
  margin-bottom: 15px;
  font-weight: bold;
}
.page-subtitle {
  font-size: 1.15rem;
  color: var(--text-secondary);
  max-width: 720px;
  margin: 0 auto;
}
.section {
  padding: 56px 0;
}
.section.dark {
  background: rgba(0, 0, 0, 0.2);
}
.section-title {
  font-size: 2.2rem;
  text-align: center;
  margin-bottom: 16px;
  font-weight: bold;
}
.section-desc {
  text-align: center;
  color: var(--text-secondary);
  max-width: 760px;
  margin: 0 auto 32px;
  line-height: 1.7;
}
.promise-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 22px;
  margin-top: 28px;
}
.promise-card h3 {
  font-size: 1.2rem;
  color: var(--text-primary);
  margin-bottom: 10px;
}
.promise-card p {
  color: var(--text-secondary);
  line-height: 1.7;
  font-size: 0.95rem;
}
.build-list {
  display: grid;
  gap: 18px;
  max-width: 860px;
  margin: 0 auto;
}
.build-step {
  padding: 22px 24px;
}
.step-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.step-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px solid var(--accent-dim);
  color: var(--accent);
  font-size: 0.85rem;
  font-family: var(--font-mono, monospace);
}
.step-head h3 {
  margin: 0;
  font-size: 1.08rem;
  color: var(--text-primary);
}
.step-command {
  margin: 0 0 10px;
  padding: 12px 14px;
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  overflow-x: auto;
}
.step-command code {
  font-family: var(--font-mono, monospace);
  font-size: 0.86rem;
  color: var(--accent);
}
.step-note {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
}
.repos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 22px;
  margin-top: 28px;
}
.repo-card {
  display: block;
  text-decoration: none;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.repo-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}
.repo-card h3 {
  margin-bottom: 8px;
  color: var(--text-primary);
}
.repo-card code {
  color: var(--accent);
  font-family: var(--font-mono, monospace);
  font-size: 0.85rem;
  word-break: break-all;
}
.repo-note {
  margin-top: 20px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 0.92rem;
}
.cta-section {
  padding: 56px 0;
}
.cta-title {
  font-size: 2rem;
  margin-bottom: 14px;
  text-align: center;
}
.cta-desc {
  color: var(--text-secondary);
  text-align: center;
  line-height: 1.7;
  max-width: 720px;
  margin: 0 auto 26px;
}
.cta-actions {
  display: flex;
  gap: 18px;
  justify-content: center;
  flex-wrap: wrap;
}
@media (max-width: 768px) {
  .page-title { font-size: 2.4rem; }
  .section-title { font-size: 1.8rem; }
  .cta-actions { flex-direction: column; align-items: center; }
}
</style>
