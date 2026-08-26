<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

interface FeatureRow {
  feature: string
  prerenderShield: string
  cloudflarePrerender: string
  rendertron: string
  leichiWaf: string
}

const featureRows = computed(() =>
  tm('competitorComparison.featureComparison.rows') as unknown as FeatureRow[],
)

const ADVANTAGE_ICONS = ['🔄', '🤖', '🔓', '🛡️', '⚡', '💾']

const advantages = computed(() =>
  (tm('competitorComparison.advantages.items') as unknown as { title: string; description: string }[])
    .map((item, index) => ({ ...item, icon: ADVANTAGE_ICONS[index] })),
)

interface MarketRow {
  type: string
  product: string
  security: string
  rendering: string
  gateway: string
  cost: string
}

const marketRows = computed(() =>
  (tm('competitorComparison.marketPositioning.rows') as unknown as MarketRow[]).map((row, index) => ({
    ...row,
    highlight: index === 0,
  })),
)

interface PerformanceRow {
  metric: string
  prerenderShield: string
  rendertron: string
  prerenderIo: string
}

const performanceRows = computed(() =>
  tm('competitorComparison.performance.rows') as unknown as PerformanceRow[],
)

interface SecurityRow {
  feature: string
  prerenderShield: string
  cloudflareWaf: string
  leichiWaf: string
}

const securityRows = computed(() =>
  tm('competitorComparison.security.rows') as unknown as SecurityRow[],
)

interface CostRow {
  plan: string
  annualCost: string
  deploymentComplexity: string
  maintenanceCost: string
}

const costRows = computed(() =>
  (tm('competitorComparison.cost.rows') as unknown as CostRow[]).map((row, index) => ({
    ...row,
    highlight: index === 0,
  })),
)

const SCENARIO_CARDS = [
  { key: 'suitable', icon: '✅' },
  { key: 'alternatives', icon: '🔄' },
]

const scenarioCards = SCENARIO_CARDS.map((card) => ({
  ...card,
  title: t(`competitorComparison.scenarios.cards.${card.key}.title`),
  items: tm(`competitorComparison.scenarios.cards.${card.key}.items`) as unknown as string[],
}))
</script>

<template>
  <div class="competitor-comparison">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">{{ t('competitorComparison.hero.title') }}</h1>
        <p class="page-subtitle">{{ t('competitorComparison.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">{{ t('competitorComparison.intro.text') }}</p>
        </div>
      </div>
    </section>

    <!-- Comparison Table -->
    <section class="comparison-table-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ t('competitorComparison.featureComparison.title') }}</h2>
        <div class="comparison-table-wrapper">
          <table class="comparison-table cyber-card">
            <thead>
              <tr>
                <th class="feature-header">{{ t('competitorComparison.featureComparison.headers.feature') }}</th>
                <th class="product-header prerender-shield">{{ t('competitorComparison.featureComparison.headers.prerenderShield') }}</th>
                <th class="product-header cloudflare">{{ t('competitorComparison.featureComparison.headers.cloudflarePrerender') }}</th>
                <th class="product-header selfBuilt">{{ t('competitorComparison.featureComparison.headers.rendertron') }}</th>
                <th class="product-header leichi">{{ t('competitorComparison.featureComparison.headers.leichiWaf') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in featureRows" :key="index" class="comparison-row">
                <td class="feature-cell">{{ item.feature }}</td>
                <td class="product-cell prerender-shield">{{ item.prerenderShield }}</td>
                <td class="product-cell cloudflare">{{ item.cloudflarePrerender }}</td>
                <td class="product-cell selfBuilt">{{ item.rendertron }}</td>
                <td class="product-cell leichi">{{ item.leichiWaf }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Core Advantages -->
    <section class="advantages-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ t('competitorComparison.advantages.title') }}</h2>
        <div class="advantages-grid">
          <div v-for="(advantage, index) in advantages" :key="index" class="advantage-card cyber-card">
            <div class="advantage-icon">{{ advantage.icon }}</div>
            <h3 class="advantage-title">{{ advantage.title }}</h3>
            <p class="advantage-description">{{ advantage.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Market Positioning Matrix -->
    <section class="market-positioning-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ t('competitorComparison.marketPositioning.title') }}</h2>
        <p class="section-description">{{ t('competitorComparison.marketPositioning.description') }}</p>
        <div class="comparison-table-wrapper">
          <table class="comparison-table cyber-card">
            <thead>
              <tr>
                <th class="feature-header">{{ t('competitorComparison.marketPositioning.headers.type') }}</th>
                <th class="feature-header">{{ t('competitorComparison.marketPositioning.headers.product') }}</th>
                <th class="feature-header">{{ t('competitorComparison.marketPositioning.headers.security') }}</th>
                <th class="feature-header">{{ t('competitorComparison.marketPositioning.headers.rendering') }}</th>
                <th class="feature-header">{{ t('competitorComparison.marketPositioning.headers.gateway') }}</th>
                <th class="feature-header">{{ t('competitorComparison.marketPositioning.headers.cost') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in marketRows" :key="index" class="comparison-row" :class="{ 'highlight-row': item.highlight }">
                <td class="feature-cell" :class="{ 'highlight-text': item.highlight }">{{ item.type }}</td>
                <td>{{ item.product }}</td>
                <td>{{ item.security }}</td>
                <td>{{ item.rendering }}</td>
                <td>{{ item.gateway }}</td>
                <td>{{ item.cost }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Performance Comparison -->
    <section class="performance-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ t('competitorComparison.performance.title') }}</h2>
        <p class="section-description">{{ t('competitorComparison.performance.description') }}</p>
        <div class="comparison-table-wrapper">
          <table class="comparison-table cyber-card">
            <thead>
              <tr>
                <th class="feature-header">{{ t('competitorComparison.performance.headers.metric') }}</th>
                <th class="product-header prerender-shield">{{ t('competitorComparison.performance.headers.prerenderShield') }}</th>
                <th class="product-header selfBuilt">{{ t('competitorComparison.performance.headers.rendertron') }}</th>
                <th class="product-header cloudflare">{{ t('competitorComparison.performance.headers.prerenderIo') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in performanceRows" :key="index" class="comparison-row">
                <td class="feature-cell">{{ item.metric }}</td>
                <td class="product-cell prerender-shield">{{ item.prerenderShield }}</td>
                <td class="product-cell selfBuilt">{{ item.rendertron }}</td>
                <td class="product-cell cloudflare">{{ item.prerenderIo }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Security Capability Comparison -->
    <section class="security-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ t('competitorComparison.security.title') }}</h2>
        <p class="section-description">{{ t('competitorComparison.security.description') }}</p>
        <div class="comparison-table-wrapper">
          <table class="comparison-table cyber-card">
            <thead>
              <tr>
                <th class="feature-header">{{ t('competitorComparison.security.headers.feature') }}</th>
                <th class="product-header prerender-shield">{{ t('competitorComparison.security.headers.prerenderShield') }}</th>
                <th class="product-header cloudflare">{{ t('competitorComparison.security.headers.cloudflareWaf') }}</th>
                <th class="product-header leichi">{{ t('competitorComparison.security.headers.leichiWaf') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in securityRows" :key="index" class="comparison-row">
                <td class="feature-cell">{{ item.feature }}</td>
                <td class="product-cell prerender-shield">{{ item.prerenderShield }}</td>
                <td class="product-cell cloudflare">{{ item.cloudflareWaf }}</td>
                <td class="product-cell leichi">{{ item.leichiWaf }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Cost Comparison -->
    <section class="cost-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ t('competitorComparison.cost.title') }}</h2>
        <p class="section-description">{{ t('competitorComparison.cost.description') }}</p>
        <div class="comparison-table-wrapper">
          <table class="comparison-table cyber-card">
            <thead>
              <tr>
                <th class="feature-header">{{ t('competitorComparison.cost.headers.plan') }}</th>
                <th class="feature-header">{{ t('competitorComparison.cost.headers.annualCost') }}</th>
                <th class="feature-header">{{ t('competitorComparison.cost.headers.deploymentComplexity') }}</th>
                <th class="feature-header">{{ t('competitorComparison.cost.headers.maintenanceCost') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in costRows" :key="index" class="comparison-row" :class="{ 'highlight-row': item.highlight }">
                <td class="feature-cell" :class="{ 'highlight-text': item.highlight }">{{ item.plan }}</td>
                <td :class="{ 'highlight-text': item.highlight }">{{ item.annualCost }}</td>
                <td>{{ item.deploymentComplexity }}</td>
                <td>{{ item.maintenanceCost }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Scenarios -->
    <section class="scenarios-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ t('competitorComparison.scenarios.title') }}</h2>
        <div class="scenarios-grid">
          <div v-for="(scenario, index) in scenarioCards" :key="index" class="scenario-card cyber-card">
            <div class="scenario-header">
              <span class="scenario-icon">{{ scenario.icon }}</span>
              <h3 class="scenario-title">{{ scenario.title }}</h3>
            </div>
            <ul class="scenario-list">
              <li v-for="(item, itemIndex) in scenario.items" :key="itemIndex" class="scenario-item">
                <span class="scenario-bullet">▶</span>
                <span class="scenario-text">{{ item }}</span>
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
          <h2 class="cta-title">{{ t('competitorComparison.cta.title') }}</h2>
          <p class="cta-description">{{ t('competitorComparison.cta.description') }}</p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              {{ t('competitorComparison.cta.deploy') }}
            </router-link>
            <a href="https://gitee.com/xhpmayun/prerender-shield" target="_blank" rel="noopener" class="cyber-button">
              {{ t('competitorComparison.cta.source') }}
            </a>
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
}

/* Section Description */
.section-description {
  font-size: 1.1rem;
  color: var(--text-secondary);
  text-align: center;
  max-width: 700px;
  margin: 0 auto 30px;
  line-height: 1.6;
}

/* Market Positioning Matrix */
.market-positioning-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

/* Performance Comparison */
.performance-section {
  padding: 60px 0;
}

/* Security Capability Comparison */
.security-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

/* Highlight Row */
.highlight-row {
  background: rgba(0, 255, 136, 0.08) !important;
}

.highlight-row:hover {
  background: rgba(0, 255, 136, 0.12) !important;
}

.highlight-text {
  color: var(--accent) !important;
  font-weight: bold;
}

/* Comparison Table */
.comparison-table-section {
  padding: 60px 0;
  overflow-x: auto;
}

.comparison-table-wrapper {
  overflow-x: auto;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 255, 136, 0.1);
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  overflow: hidden;
}

.comparison-table th,
.comparison-table td {
  padding: 15px 20px;
  text-align: left;
  border-bottom: 1px solid rgba(0, 255, 136, 0.2);
}

.comparison-table th:last-child,
.comparison-table td:last-child {
  border-right: none;
}

.comparison-table th {
  background: rgba(0, 255, 136, 0.1);
  font-weight: bold;
  color: var(--text-primary);
  position: sticky;
  top: 0;
  z-index: 10;
}

.feature-header {
  min-width: 200px;
  background: rgba(255, 0, 102, 0.1) !important;
  color: var(--accent-red) !important;
  font-weight: bold;
}

.product-header {
  min-width: 200px;
}

.product-header.prerender-shield {
  color: var(--accent);
  font-weight: bold;
}

.comparison-row:hover {
  background: rgba(0, 255, 136, 0.05);
}

.comparison-row:last-child td {
  border-bottom: none;
}

.product-cell.prerender-shield {
  color: var(--accent);
  font-weight: bold;
}

/* Core Advantages */
.advantages-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.advantage-card {
  text-align: center;
  transition: all 0.3s ease;
}

.advantage-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--accent);
}

.advantage-icon {
  font-size: 3rem;
  margin-bottom: 20px;
  color: var(--accent);
}

.advantage-title {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: var(--text-primary);
}

.advantage-description {
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Cost Comparison */
.cost-section {
  padding: 60px 0;
}

/* Scenarios */
.scenarios-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.scenarios-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.scenario-card {
  transition: all 0.3s ease;
}

.scenario-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--accent);
}

.scenario-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(0, 255, 136, 0.2);
}

.scenario-icon {
  font-size: 2rem;
  color: var(--accent);
}

.scenario-title {
  font-size: 1.3rem;
  margin: 0;
  color: var(--text-primary);
}

.scenario-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.scenario-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 15px;
  padding-left: 10px;
  border-left: 3px solid var(--accent);
  transition: all 0.3s ease;
}

.scenario-item:hover {
  border-left-color: var(--accent-red);
  padding-left: 15px;
  transform: translateX(5px);
}

.scenario-bullet {
  color: var(--accent);
  font-weight: bold;
  margin-top: 5px;
}

.scenario-text {
  color: var(--text-secondary);
  line-height: 1.6;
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
@media (max-width: 1200px) {
  .comparison-table-wrapper {
    overflow-x: auto;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }

  .advantages-grid,
  .scenarios-grid {
    grid-template-columns: 1fr;
  }

  .comparison-table th,
  .comparison-table td {
    padding: 12px 15px;
    font-size: 0.9rem;
  }

  .feature-header,
  .product-header {
    min-width: 150px;
  }

  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .comparison-table th,
  .comparison-table td {
    padding: 10px 8px;
    font-size: 0.85rem;
  }

  .feature-header,
  .product-header {
    min-width: 120px;
  }
}
</style>
