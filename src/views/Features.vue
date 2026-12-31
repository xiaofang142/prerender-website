<script setup lang="ts">
interface FeatureModule {
  id: string
  icon: string
  code: string
}

// 模块顺序与代码路径（代码路径为仓库真实目录，不随语言变化）
const modules: FeatureModule[] = [
  { id: 'waf', icon: '🛡️', code: 'internal/firewall · internal/firewall/detectors' },
  { id: 'prerender', icon: '🎨', code: 'internal/prerender · internal/prerender/pool' },
  { id: 'cache', icon: '💾', code: 'internal/cache · internal/prerender/cache · internal/prerender/preheat' },
  { id: 'seo', icon: '🔍', code: 'internal/seo · internal/prerender/seo_injector.go' },
  { id: 'ssl', icon: '🔒', code: 'internal/ssl' },
  { id: 'monitoring', icon: '📊', code: 'internal/monitoring · internal/monitoring/alerting' },
  { id: 'console', icon: '⚙️', code: 'web/src/pages · web/src/services' },
  { id: 'security', icon: '🔐', code: 'internal/auth · internal/crypto · internal/audit · internal/config' },
  { id: 'deploy', icon: '🚀', code: 'install.sh · docker/ · deploy/ · cmd/api' }
]
</script>

<template>
  <div class="features-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">{{ $t('features.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('features.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- 说明 -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            {{ $t('features.intro.line1') }}<br>
            {{ $t('features.intro.line2') }}
          </p>
        </div>
      </div>
    </section>

    <!-- 模块清单 -->
    <section class="modules-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('features.modulesTitle') }}</h2>
        <div class="modules-grid">
          <article v-for="feature in modules" :key="feature.id" class="feature-card cyber-card">
            <div class="feature-header">
              <div class="feature-icon" aria-hidden="true">{{ feature.icon }}</div>
              <div class="feature-heading">
                <div class="feature-meta">
                  <span class="group-badge">{{ $t(`features.modules.${feature.id}.group`) }}</span>
                  <span class="status-badge">{{ $t('features.status.implemented') }}</span>
                </div>
                <h3 class="feature-title">{{ $t(`features.modules.${feature.id}.title`) }}</h3>
              </div>
            </div>

            <p class="feature-description">{{ $t(`features.modules.${feature.id}.summary`) }}</p>

            <ul class="feature-details">
              <li
                v-for="(detail, detailIndex) in ($tm(`features.modules.${feature.id}.points`) as unknown as string[])"
                :key="detailIndex"
                class="feature-detail-item"
              >
                <span class="detail-bullet" aria-hidden="true">▸</span>
                <span class="detail-text">{{ detail }}</span>
              </li>
            </ul>

            <p class="feature-code">
              <span class="code-label">{{ $t('features.codeLabel') }}</span>
              <code>{{ feature.code }}</code>
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 实现边界（未包含或受条件约束的能力） -->
    <section class="boundary-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('features.boundary.title') }}</h2>
        <div class="cyber-card boundary-card">
          <p class="boundary-desc">{{ $t('features.boundary.desc') }}</p>
          <ul class="boundary-list">
            <li
              v-for="(item, i) in ($tm('features.boundary.items') as unknown as string[])"
              :key="i"
              class="boundary-item"
            >
              <span class="boundary-mark" aria-hidden="true">—</span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 技术选型边界：动态渲染 vs SSR/SSG -->
    <section class="selection-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('features.selection.title') }}</h2>
        <div class="cyber-card boundary-card">
          <p class="boundary-desc">{{ $t('features.selection.desc') }}</p>
          <div class="boundary-table-wrap">
            <table class="boundary-table">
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
          <p class="boundary-note">{{ $t('features.selection.note') }}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cyber-card">
          <h2 class="cta-title">{{ $t('features.cta.title') }}</h2>
          <p class="cta-description">{{ $t('features.cta.description') }}</p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">{{ $t('features.cta.installButton') }}</router-link>
            <router-link to="/tech-doc" class="cyber-button">{{ $t('features.cta.docsButton') }}</router-link>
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

.page-title {
  font-size: 3rem;
  margin-bottom: 15px;
  font-weight: bold;
}

.page-subtitle {
  font-size: 1.2rem;
  color: var(--text-secondary);
  max-width: 720px;
  margin: 0 auto;
}

.introduction-section {
  padding: 40px 0;
}

.intro-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 0;
}

.modules-section {
  padding: 40px 0 60px;
  background: rgba(0, 0, 0, 0.2);
}

.section-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 40px;
  font-weight: bold;
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
  gap: 28px;
}

.feature-card {
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 20px var(--accent-dim);
}

.feature-header {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(0, 255, 136, 0.2);
}

.feature-icon {
  flex: 0 0 auto;
  font-size: 1.9rem;
  color: var(--accent);
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 50%;
}

.feature-heading {
  min-width: 0;
}

.feature-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 6px;
}

.group-badge,
.status-badge {
  font-size: 0.72rem;
  line-height: 1.5;
  padding: 1px 9px;
  border-radius: 999px;
  white-space: nowrap;
}

.group-badge {
  color: var(--text-secondary);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.status-badge {
  color: var(--accent);
  border: 1px solid var(--accent-dim);
  background: rgba(0, 255, 136, 0.08);
}

.feature-title {
  font-size: 1.3rem;
  margin: 0;
  color: var(--text-primary);
}

.feature-description {
  font-size: 1rem;
  line-height: 1.65;
  color: var(--text-secondary);
  margin-bottom: 18px;
}

.feature-details {
  list-style: none;
  padding: 0;
  margin: 0 0 18px;
}

.feature-detail-item {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin-bottom: 10px;
  line-height: 1.55;
}

.detail-bullet {
  color: var(--accent);
  font-weight: bold;
  flex: 0 0 auto;
}

.detail-text {
  color: var(--text-secondary);
  font-size: 0.94rem;
}

.feature-code {
  margin: auto 0 0;
  padding-top: 12px;
  border-top: 1px dashed rgba(0, 255, 136, 0.18);
  font-size: 0.82rem;
  color: var(--text-secondary);
  word-break: break-all;
}

.code-label {
  margin-right: 8px;
  color: var(--accent);
  opacity: 0.9;
}

.feature-code code {
  font-family: var(--font-mono, monospace);
  color: var(--text-secondary);
}

.boundary-section,
.selection-section {
  padding: 60px 0;
}

.selection-section {
  background: rgba(0, 0, 0, 0.2);
}

.boundary-card {
  padding: 32px;
}

.boundary-desc {
  font-size: 1.02rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.boundary-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.boundary-item {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  line-height: 1.7;
  color: var(--text-secondary);
  border-bottom: 1px solid rgba(0, 255, 136, 0.12);
}

.boundary-item:last-child {
  border-bottom: none;
}

.boundary-mark {
  color: var(--accent-red, #ff5c7a);
  flex: 0 0 auto;
}

.boundary-table-wrap {
  overflow-x: auto;
}

.boundary-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.98rem;
}

.boundary-table th,
.boundary-table td {
  border: 1px solid rgba(0, 255, 136, 0.25);
  padding: 12px 16px;
  text-align: left;
  line-height: 1.6;
}

.boundary-table th {
  color: var(--accent);
  background: rgba(0, 255, 136, 0.08);
  white-space: nowrap;
}

.boundary-table td {
  color: var(--text-secondary);
}

.boundary-note {
  margin-top: 24px;
  font-size: 0.9rem;
  color: var(--text-secondary);
  opacity: 0.85;
  line-height: 1.7;
}

.cta-section {
  padding: 60px 0;
}

.cta-title {
  font-size: 2rem;
  margin-bottom: 16px;
  color: var(--text-primary);
  text-align: center;
}

.cta-description {
  font-size: 1.05rem;
  margin-bottom: 28px;
  color: var(--text-secondary);
  text-align: center;
  line-height: 1.6;
  max-width: 800px;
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
    font-size: 2.4rem;
  }

  .section-title {
    font-size: 1.9rem;
  }

  .modules-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .feature-icon {
    width: 46px;
    height: 46px;
    font-size: 1.6rem;
  }

  .boundary-table th,
  .boundary-table td {
    padding: 8px 10px;
    font-size: 0.9rem;
  }

  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
