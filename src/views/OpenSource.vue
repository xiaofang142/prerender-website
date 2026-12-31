<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '../components/AppIcon.vue'

const { t } = useI18n()

const promises = computed(() => {
  const ids = ['noPaywall', 'unlimitedSites', 'noLicenseCheck', 'mit', 'auditable', 'selfHosted']
  return ids.map((id, i) => ({
    id,
    num: String(i + 1).padStart(2, '0'),
    title: t(`openSource.promises.${id}.title`),
    desc: t(`openSource.promises.${id}.desc`),
  }))
})

const buildSteps = computed(() =>
  [0, 1, 2, 3].map((i) => ({
    num: String(i + 1).padStart(2, '0'),
    label: t(`openSource.build.steps.${i}.label`),
    command: t(`openSource.build.steps.${i}.command`),
    note: t(`openSource.build.steps.${i}.note`),
  })),
)

const repos = [
  { name: 'GitHub', url: 'https://github.com/xiaofang142/PrerenderShield', note: 'Primary · Issues · PRs' },
  { name: 'Gitee', url: 'https://gitee.com/xhpmayun/prerender-shield', note: 'Mirror · 国内加速' },
]
</script>

<template>
  <div class="open-source-page">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">04 — Open Source</p>
        <h1 class="page-title gradient-text">{{ t('openSource.hero.title') }}</h1>
        <p class="page-subtitle">{{ t('openSource.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- Promises -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">Commitments</p>
            <h2 class="section-heading">{{ t('openSource.promisesTitle') }}</h2>
          </div>
        </div>
        <div class="promise-grid">
          <article v-for="p in promises" :key="p.id" class="promise-card">
            <span class="promise-num">{{ p.num }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Build from source -->
    <section class="section section-tint">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">Build</p>
            <h2 class="section-heading">{{ t('openSource.build.title') }}</h2>
          </div>
          <div class="section-head-aside">
            <p>{{ t('openSource.build.desc') }}</p>
          </div>
        </div>
        <div class="build-grid">
          <article v-for="step in buildSteps" :key="step.num" class="build-card">
            <div class="build-head">
              <span class="build-num">{{ step.num }}</span>
              <h3>{{ step.label }}</h3>
            </div>
            <pre class="build-command"><code><span class="prompt">$</span> {{ step.command }}</code></pre>
            <p class="build-note">{{ step.note }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Repos -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">Repositories</p>
            <h2 class="section-heading">{{ t('openSource.repos.title') }}</h2>
          </div>
          <div class="section-head-aside">
            <p>{{ t('openSource.repos.note') }}</p>
          </div>
        </div>
        <div class="repos-grid">
          <a v-for="r in repos" :key="r.name" :href="r.url" target="_blank" rel="noopener" class="repo-card">
            <div class="repo-main">
              <span class="repo-icon"><AppIcon name="github" :size="20" /></span>
              <div>
                <h3>{{ r.name }}</h3>
                <code>{{ r.url.replace('https://', '') }}</code>
              </div>
            </div>
            <span class="repo-note">{{ r.note }}</span>
            <AppIcon name="arrow" :size="18" />
          </a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-band">
          <div>
            <h2>{{ t('openSource.cta.title') }}</h2>
            <p>{{ t('openSource.cta.desc') }}</p>
          </div>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button primary">
              {{ t('openSource.cta.installButton') }}
              <AppIcon name="arrow" :size="15" />
            </router-link>
            <a href="https://github.com/xiaofang142/PrerenderShield" target="_blank" rel="noopener" class="cyber-button">
              <AppIcon name="github" :size="15" />
              {{ t('openSource.cta.repoButton') }}
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.section { padding: 80px 0; }
.section-tint { background: rgba(5, 8, 12, 0.35); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); }
.section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; margin-bottom: 40px; }
.section-heading { font-size: clamp(1.6rem, 2.7vw, 2.2rem); letter-spacing: -0.03em; margin: 0; }
.section-head-aside { max-width: 360px; }
.section-head-aside p { margin: 0; font-size: 0.92rem; line-height: 1.7; }

.promise-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border-subtle); border: 1px solid var(--border-subtle); border-radius: 16px; overflow: hidden; }
.promise-card { background: var(--bg-card); padding: 28px 24px 30px; transition: background var(--transition-base); }
.promise-card:hover { background: var(--bg-elevated); }
.promise-num { display: block; font-family: var(--font-mono); font-size: 0.7rem; color: var(--accent); margin-bottom: 26px; }
.promise-card h3 { font-size: 1.08rem; margin-bottom: 10px; }
.promise-card p { font-size: 0.88rem; line-height: 1.75; margin: 0; }

.build-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.build-card { border: 1px solid var(--border-default); border-radius: 15px; padding: 24px; background: var(--bg-card); min-width: 0; }
.build-head { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.build-num {
  width: 28px; height: 28px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--font-mono); font-size: 0.68rem; color: var(--accent);
  border: 1px solid rgba(69, 227, 164, 0.22); background: rgba(69, 227, 164, 0.06);
}
.build-head h3 { margin: 0; font-size: 1rem; }
.build-command { margin: 0 0 12px; padding: 13px 15px; background: var(--bg-inset); border: 1px solid var(--border-subtle); border-radius: 9px; overflow-x: auto; min-width: 0; max-width: 100%; }
.build-command code { background: none; border: none; padding: 0; color: var(--text-primary); font-size: 0.8rem; white-space: nowrap; }
.build-command .prompt { color: var(--accent); margin-right: 4px; }
.build-note { margin: 0; font-size: 0.85rem; line-height: 1.65; color: var(--text-secondary); }

.repos-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.repo-card {
  display: flex; align-items: center; gap: 18px; padding: 22px 24px;
  border: 1px solid var(--border-default); border-radius: 15px; background: var(--bg-card);
  color: var(--text-primary); text-decoration: none;
  transition: border-color var(--transition-base), transform var(--transition-base), background var(--transition-base);
}
.repo-card:hover { border-color: var(--accent-dim); transform: translateY(-2px); background: var(--bg-elevated); color: var(--text-primary); }
.repo-main { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; }
.repo-icon {
  width: 42px; height: 42px; border-radius: 11px; display: inline-flex; align-items: center; justify-content: center;
  color: var(--text-primary); border: 1px solid var(--border-default); background: rgba(255, 255, 255, 0.03); flex: 0 0 auto;
}
.repo-card h3 { margin: 0 0 2px; font-size: 1rem; }
.repo-card code { background: none; border: none; padding: 0; font-size: 0.72rem; color: var(--text-tertiary); }
.repo-note { font-family: var(--font-mono); font-size: 0.64rem; color: var(--text-tertiary); white-space: nowrap; }
.repo-card :deep(.app-icon:last-child) { color: var(--text-tertiary); transition: transform var(--transition-fast), color var(--transition-fast); }
.repo-card:hover :deep(.app-icon:last-child) { color: var(--accent); transform: translateX(3px); }

.cta-section { padding: 0 0 80px; }
.cta-band {
  display: flex; align-items: center; justify-content: space-between; gap: 32px; flex-wrap: wrap;
  padding: 32px 36px; border: 1px solid var(--border-default); border-radius: 18px;
  background: radial-gradient(420px 180px at 12% 0%, rgba(69, 227, 164, 0.08), transparent 70%), var(--bg-card);
}
.cta-band h2 { font-size: 1.5rem; letter-spacing: -0.03em; margin-bottom: 6px; }
.cta-band p { margin: 0; font-size: 0.92rem; }
.cta-actions { display: flex; gap: 12px; flex-wrap: wrap; }

@media (max-width: 1024px) {
  .promise-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .section { padding: 52px 0; }
  .section-head { flex-direction: column; align-items: flex-start; gap: 12px; margin-bottom: 28px; }
  .promise-grid, .build-grid, .repos-grid { grid-template-columns: minmax(0, 1fr); }
  .repo-note { display: none; }
  .cta-band { padding: 24px 20px; }
}
</style>
