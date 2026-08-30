<script setup lang="ts">
interface FeatureCard {
  id: string
  icon: string
}

const securityFeatures: FeatureCard[] = [
  { id: 'owasp', icon: '🛡️' },
  { id: 'threatDetection', icon: '⚡' },
  { id: 'ruleEngine', icon: '🔧' },
  { id: 'auditLog', icon: '📋' },
  { id: 'multiChannelAlerts', icon: '🔔' }
]

const renderingFeatures: FeatureCard[] = [
  { id: 'prerender', icon: '🎨' },
  { id: 'botDetection', icon: '🤖' },
  { id: 'redisCache', icon: '💾' },
  { id: 'warmup', icon: '🔥' },
  { id: 'requestCoalescing', icon: '🔗' },
  { id: 'cacheHitStats', icon: '📊' },
  { id: 'aeoSupport', icon: '🧠' }
]

const otherFeatures: FeatureCard[] = [
  { id: 'trafficRouting', icon: '🔀' },
  { id: 'openSource', icon: '🔓' },
  { id: 'goBinary', icon: '🚀' },
  { id: 'admin', icon: '⚙️' },
  { id: 'seoEngine', icon: '🔍' },
  { id: 'geoip', icon: '🌍' },
  { id: 'sslTls', icon: '🔒' }
]
</script>

<template>
  <div class="features-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">{{ $t('features.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('features.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- Introduction -->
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

    <!-- Security Features -->
    <section class="security-features-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('features.sections.security') }}</h2>
        <div class="features-grid">
          <div v-for="(feature, index) in securityFeatures" :key="index" class="feature-card cyber-card">
            <div class="feature-header">
              <div class="feature-icon">{{ feature.icon }}</div>
              <h3 class="feature-title">{{ $t(`features.cards.security.${feature.id}.title`) }}</h3>
            </div>
            <p class="feature-description">{{ $t(`features.cards.security.${feature.id}.description`) }}</p>
            <ul class="feature-details">
              <li v-for="(detail, detailIndex) in ($tm(`features.cards.security.${feature.id}.details`) as unknown as string[])" :key="detailIndex" class="feature-detail-item">
                <span class="detail-bullet">▶</span>
                <span class="detail-text">{{ detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Rendering Features -->
    <section class="rendering-features-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('features.sections.rendering') }}</h2>
        <div class="features-grid">
          <div v-for="(feature, index) in renderingFeatures" :key="index" class="feature-card cyber-card">
            <div class="feature-header">
              <div class="feature-icon">{{ feature.icon }}</div>
              <h3 class="feature-title">{{ $t(`features.cards.rendering.${feature.id}.title`) }}</h3>
            </div>
            <p class="feature-description">{{ $t(`features.cards.rendering.${feature.id}.description`) }}</p>
            <ul class="feature-details">
              <li v-for="(detail, detailIndex) in ($tm(`features.cards.rendering.${feature.id}.details`) as unknown as string[])" :key="detailIndex" class="feature-detail-item">
                <span class="detail-bullet">▶</span>
                <span class="detail-text">{{ detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 技术选型边界：动态渲染 vs SSR/SSG（诚实披露 Google 官方建议） -->
    <section class="boundary-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('features.sections.boundary') }}</h2>
        <div class="cyber-card boundary-card">
          <p class="boundary-desc">{{ $t('features.boundary.desc') }}</p>
          <div class="boundary-table-wrap">
            <table class="boundary-table">
              <thead>
                <tr>
                  <th>{{ $t('features.boundary.scenarioHead') }}</th>
                  <th>{{ $t('features.boundary.recommendHead') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, index) in ($tm('features.boundary.rows') as any[])" :key="index">
                  <td>{{ $rt(row.scenario) }}</td>
                  <td>{{ $rt(row.recommendation) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="boundary-note">{{ $t('features.boundary.note') }}</p>
        </div>
      </div>
    </section>

    <!-- Other Features -->
    <section class="other-features-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('features.sections.other') }}</h2>
        <div class="features-grid">
          <div v-for="(feature, index) in otherFeatures" :key="index" class="feature-card cyber-card">
            <div class="feature-header">
              <div class="feature-icon">{{ feature.icon }}</div>
              <h3 class="feature-title">{{ $t(`features.cards.other.${feature.id}.title`) }}</h3>
            </div>
            <p class="feature-description">{{ $t(`features.cards.other.${feature.id}.description`) }}</p>
            <ul class="feature-details">
              <li v-for="(detail, detailIndex) in ($tm(`features.cards.other.${feature.id}.details`) as unknown as string[])" :key="detailIndex" class="feature-detail-item">
                <span class="detail-bullet">▶</span>
                <span class="detail-text">{{ detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cyber-card">
          <h2 class="cta-title">{{ $t('features.cta.title') }}</h2>
          <p class="cta-description">
            {{ $t('features.cta.description') }}
          </p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              {{ $t('features.cta.installButton') }}
            </router-link>
            <router-link to="/tech-doc" class="cyber-button">
              {{ $t('features.cta.docsButton') }}
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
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
  margin-bottom: 20px;
}

.intro-text:last-child {
  margin-bottom: 0;
}

/* Features Sections */
.security-features-section,
.rendering-features-section,
.other-features-section {
  padding: 60px 0;
}

/* Boundary Section（技术选型边界） */
.boundary-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.boundary-card {
  padding: 32px;
}

.boundary-desc {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 24px;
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

.security-features-section,
.other-features-section {
  background: rgba(0, 0, 0, 0.2);
}

.section-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 40px;
  font-weight: bold;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.feature-card {
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--accent);
}

.feature-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(0, 255, 136, 0.2);
}

.feature-icon {
  font-size: 2.5rem;
  color: var(--accent);
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 50%;
}

.feature-title {
  font-size: 1.4rem;
  margin: 0;
  color: var(--text-primary);
}

.feature-description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 25px;
}

.feature-details {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-detail-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 15px;
  padding-left: 10px;
  border-left: 3px solid var(--accent);
  transition: all 0.3s ease;
}

.feature-detail-item:hover {
  border-left-color: var(--accent-red);
  padding-left: 15px;
  transform: translateX(5px);
}

.detail-bullet {
  color: var(--accent);
  font-weight: bold;
  margin-top: 5px;
}

.detail-text {
  color: var(--text-secondary);
  line-height: 1.5;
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

/* Responsive Design */
@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }

  .boundary-table th,
  .boundary-table td {
    padding: 8px 10px;
    font-size: 0.9rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .feature-header {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
  
  .feature-icon {
    margin-bottom: 10px;
  }
  
  .feature-detail-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .detail-bullet {
    margin-top: 0;
  }
  
  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 1.8rem;
  }
  
  .feature-card {
    padding: 1.5rem;
  }
}
</style>
