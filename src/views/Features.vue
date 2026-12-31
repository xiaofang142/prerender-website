<script setup lang="ts">
import AppIcon from '../components/AppIcon.vue'

interface FeatureModule {
  id: string
  icon: string
  code: string
}

// 模块顺序与代码路径（代码路径为仓库真实目录，不随语言变化）
const modules: FeatureModule[] = [
  { id: 'waf', icon: 'shield', code: 'internal/firewall · detectors' },
  { id: 'prerender', icon: 'render', code: 'internal/prerender · pool' },
  { id: 'cache', icon: 'database', code: 'internal/cache · prerender/cache' },
  { id: 'seo', icon: 'search', code: 'internal/seo · seo_injector' },
  { id: 'ssl', icon: 'lock', code: 'internal/ssl' },
  { id: 'monitoring', icon: 'chart', code: 'internal/monitoring · alerting' },
  { id: 'console', icon: 'terminal', code: 'web/src/pages · services' },
  { id: 'security', icon: 'lock', code: 'internal/auth · crypto · audit' },
  { id: 'deploy', icon: 'layers', code: 'install.sh · docker · deploy' },
]
</script>

<template>
  <div class="features-page">
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">02 — Modules</p>
        <h1 class="page-title gradient-text">{{ $t('features.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('features.hero.subtitle') }}</p>
      </div>
    </section>

    <section class="intro-section">
      <div class="container intro-grid">
        <p class="intro-lead">{{ $t('features.intro.line1') }}</p>
        <p class="intro-sub">{{ $t('features.intro.line2') }}</p>
      </div>
    </section>

    <section class="modules-section">
      <div class="container">
        <div class="modules-head">
          <h2 class="block-title">{{ $t('features.modulesTitle') }}</h2>
          <span class="modules-count">09 MODULES</span>
        </div>
        <div class="modules-grid">
          <article v-for="(feature, index) in modules" :key="feature.id" class="module-card">
            <header class="module-head">
              <div class="module-title-row">
                <span class="module-icon"><AppIcon :name="feature.icon" :size="19" /></span>
                <span class="module-index">{{ String(index + 1).padStart(2, '0') }}</span>
              </div>
              <div class="module-meta">
                <span class="module-group">{{ $t(`features.modules.${feature.id}.group`) }}</span>
                <span class="module-status">
                  <i class="status-dot" aria-hidden="true"></i>
                  {{ $t('features.status.implemented') }}
                </span>
              </div>
              <h3 class="module-title">{{ $t(`features.modules.${feature.id}.title`) }}</h3>
            </header>

            <p class="module-summary">{{ $t(`features.modules.${feature.id}.summary`) }}</p>

            <ul class="module-points">
              <li
                v-for="(detail, detailIndex) in ($tm(`features.modules.${feature.id}.points`) as unknown as string[])"
                :key="detailIndex"
              >
                <span class="point-dash" aria-hidden="true"></span>
                <span>{{ $t(detail) }}</span>
              </li>
            </ul>

            <footer class="module-code">
              <span class="code-label">{{ $t('features.codeLabel') }}</span>
              <code>{{ feature.code }}</code>
            </footer>
          </article>
        </div>
      </div>
    </section>

    <section class="boundary-section">
      <div class="container split-grid">
        <div class="split-intro">
          <p class="eyebrow">Boundaries</p>
          <h2 class="block-title">{{ $t('features.boundary.title') }}</h2>
          <p class="split-desc">{{ $t('features.boundary.desc') }}</p>
        </div>
        <ul class="boundary-list">
          <li
            v-for="(item, i) in ($tm('features.boundary.items') as unknown as string[])"
            :key="i"
            class="boundary-item"
          >
            <AppIcon name="alert" :size="16" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="selection-section">
      <div class="container">
        <div class="split-intro narrow">
          <p class="eyebrow">Decision Guide</p>
          <h2 class="block-title">{{ $t('features.selection.title') }}</h2>
          <p class="split-desc">{{ $t('features.selection.desc') }}</p>
        </div>
        <div class="table-panel">
          <table class="selection-table">
            <thead>
              <tr>
                <th>{{ $t('features.selection.scenarioHead') }}</th>
                <th>{{ $t('features.selection.recommendHead') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, index) in ($tm('features.selection.rows') as any[])" :key="index">
                <td>{{ $rt(row.scenario) }}</td>
                <td>{{ $rt(row.recommendation) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="selection-note">{{ $t('features.selection.note') }}</p>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <div class="cta-band">
          <div>
            <h2>{{ $t('features.cta.title') }}</h2>
            <p>{{ $t('features.cta.description') }}</p>
          </div>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button primary">{{ $t('features.cta.installButton') }}</router-link>
            <router-link to="/tech-doc" class="cyber-button">{{ $t('features.cta.docsButton') }}</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro-section { padding: 56px 0 8px; }
.intro-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 56px; align-items: start; }
.intro-lead { font-size: clamp(1.2rem, 2vw, 1.6rem); line-height: 1.45; letter-spacing: -0.025em; color: var(--text-primary); font-weight: 550; margin: 0; }
.intro-sub { font-size: 0.95rem; line-height: 1.8; color: var(--text-secondary); margin: 0; }

.block-title { font-size: clamp(1.5rem, 2.6vw, 2.05rem); letter-spacing: -0.03em; margin: 0; }

.modules-section { padding: 64px 0 80px; }
.modules-head { display: flex; align-items: baseline; justify-content: space-between; gap: 20px; padding-bottom: 18px; border-bottom: 1px solid var(--border-default); margin-bottom: 28px; }
.modules-count { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.14em; color: var(--text-tertiary); }

.modules-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.module-card {
  display: flex; flex-direction: column;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0) 40%), var(--bg-card);
  border: 1px solid var(--border-subtle); border-radius: 15px; padding: 24px;
  transition: border-color var(--transition-base), transform var(--transition-base);
}
.module-card:hover { border-color: var(--border-strong); transform: translateY(-2px); }

.module-title-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.module-icon {
  width: 38px; height: 38px; border-radius: 10px;
  display: inline-flex; align-items: center; justify-content: center;
  color: var(--accent); background: rgba(69, 227, 164, 0.07);
  border: 1px solid rgba(69, 227, 164, 0.16);
}
.module-index { font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-tertiary); }

.module-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.module-group { font-family: var(--font-mono); font-size: 0.64rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-tertiary); border: 1px solid var(--border-default); border-radius: 999px; padding: 2px 8px; }
.module-status { display: inline-flex; align-items: center; gap: 5px; font-size: 0.7rem; color: var(--accent); }
.status-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); display: inline-block; }

.module-title { font-size: 1.18rem; letter-spacing: -0.02em; margin-bottom: 10px; }
.module-summary { font-size: 0.87rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 16px; }

.module-points { list-style: none; margin: 0 0 20px; padding: 0; display: flex; flex-direction: column; gap: 9px; }
.module-points li { display: flex; gap: 9px; align-items: flex-start; font-size: 0.83rem; line-height: 1.6; color: var(--text-secondary); }
.point-dash { flex: 0 0 auto; width: 5px; height: 1px; background: var(--accent); margin-top: 9px; opacity: 0.8; }

.module-code { margin-top: auto; padding-top: 13px; border-top: 1px solid var(--border-subtle); display: flex; align-items: center; gap: 8px; min-width: 0; }
.code-label { font-family: var(--font-mono); font-size: 0.64rem; color: var(--text-tertiary); text-transform: uppercase; letter-spacing: 0.08em; flex: 0 0 auto; }
.module-code code { background: none; border: none; padding: 0; color: var(--text-tertiary); font-size: 0.7rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Boundary split */
.boundary-section { padding: 72px 0; border-top: 1px solid var(--border-subtle); background: rgba(5, 8, 12, 0.35); }
.split-grid { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: 64px; align-items: start; }
.split-intro.narrow { max-width: 720px; margin-bottom: 28px; }
.split-desc { margin: 14px 0 0; font-size: 0.93rem; line-height: 1.8; }
.boundary-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border-default); }
.boundary-item {
  display: flex; align-items: flex-start; gap: 12px;
  padding: 15px 0; border-bottom: 1px solid var(--border-subtle);
  font-size: 0.9rem; line-height: 1.7; color: var(--text-secondary);
}
.boundary-item :deep(.app-icon) { color: var(--accent-amber); margin-top: 4px; opacity: 0.9; }

/* Selection */
.selection-section { padding: 76px 0; border-top: 1px solid var(--border-subtle); }
.table-panel { border: 1px solid var(--border-default); border-radius: 14px; overflow: hidden; background: var(--bg-card); }
.selection-table th { background: rgba(255, 255, 255, 0.02); }
.selection-table td { padding: 16px 20px; line-height: 1.65; }
.selection-table td:first-child { color: var(--text-primary); width: 46%; }
.selection-note { margin-top: 20px; font-size: 0.82rem; line-height: 1.7; color: var(--text-tertiary); max-width: 820px; }

/* CTA */
.cta-section { padding: 0 0 80px; }
.cta-band {
  display: flex; align-items: center; justify-content: space-between; gap: 32px; flex-wrap: wrap;
  padding: 32px 36px; border: 1px solid var(--border-default); border-radius: 18px;
  background:
    radial-gradient(420px 180px at 12% 0%, rgba(69, 227, 164, 0.08), transparent 70%),
    var(--bg-card);
}
.cta-band h2 { font-size: 1.5rem; letter-spacing: -0.03em; margin-bottom: 6px; }
.cta-band p { margin: 0; font-size: 0.92rem; }
.cta-actions { display: flex; gap: 12px; flex-wrap: wrap; }

@media (max-width: 1024px) {
  .intro-grid { grid-template-columns: 1fr; gap: 18px; }
  .modules-grid { grid-template-columns: repeat(2, 1fr); }
  .split-grid { grid-template-columns: 1fr; gap: 28px; }
}
@media (max-width: 768px) {
  .intro-section { padding: 40px 0 0; }
  .modules-section { padding: 44px 0 56px; }
  .modules-grid { grid-template-columns: 1fr; }
  .boundary-section, .selection-section { padding: 52px 0; }
  .cta-band { padding: 24px 20px; }
  .selection-table td { padding: 12px 14px; font-size: 0.84rem; }
}
</style>
