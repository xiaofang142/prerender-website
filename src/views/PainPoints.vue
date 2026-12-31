<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '../components/AppIcon.vue'

const { t, tm } = useI18n()

interface PainPoint {
  id: number
  icon: string
  title: string
  problems: string[]
}

const pointMeta: { key: string; num: string }[] = [
  { key: 'crawler', num: '01' },
  { key: 'security', num: '02' },
  { key: 'fragmentation', num: '03' },
  { key: 'cost', num: '04' }
]

const painPoints = computed<PainPoint[]>(() =>
  pointMeta.map((meta, index) => ({
    id: index + 1,
    icon: meta.num,
    title: t(`painPoints.points.${meta.key}.title`),
    problems: tm(`painPoints.points.${meta.key}.problems`) as unknown as string[]
  }))
)

const solutionHighlights = computed(() =>
  tm('painPoints.solution.highlights') as unknown as string[]
)

const comparisonTraditional = computed(() =>
  tm('painPoints.comparison.traditional.items') as unknown as string[]
)

const comparisonShield = computed(() =>
  tm('painPoints.comparison.shield.items') as unknown as string[]
)
</script>

<template>
  <div class="pain-points">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">{{ $t('painPoints.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('painPoints.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            {{ $t('painPoints.intro.para1') }}
          </p>
          <p class="intro-text">
            {{ $t('painPoints.intro.para2') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Pain Points Grid -->
    <section class="pain-points-grid-section">
      <div class="container">
        <div class="pain-points-grid">
          <div v-for="point in painPoints" :key="point.id" class="pain-point-card cyber-card">
            <div class="pain-point-header">
              <div class="pain-point-icon">{{ point.icon }}</div>
              <h2 class="pain-point-title">{{ point.title }}</h2>
            </div>
            <div class="pain-point-content">
              <ul class="problem-list">
                <li v-for="(problem, index) in point.problems" :key="index" class="problem-item">
                  <span class="problem-bullet" aria-hidden="true">—</span>
                  <span class="problem-text">{{ problem }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Solution Preview -->
    <section class="solution-preview-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('painPoints.solution.title') }}</h2>
        <div class="cyber-card">
          <h3 class="solution-title">{{ $t('painPoints.solution.valueProposition') }}</h3>
          <div class="solution-highlights">
            <div v-for="(highlight, index) in solutionHighlights" :key="index" class="highlight-item">
              <span class="highlight-icon"><AppIcon name="check" :size="16" /></span>
              <span class="highlight-text">{{ highlight }}</span>
            </div>
          </div>
          <div class="solution-cta">
            <router-link to="/features" class="cyber-button">
              {{ $t('painPoints.solution.cta') }}
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Comparison -->
    <section class="stats-comparison-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('painPoints.comparison.title') }}</h2>
        <div class="comparison-grid">
          <div class="comparison-item">
            <h3 class="comparison-title">{{ $t('painPoints.comparison.traditional.title') }}</h3>
            <ul class="comparison-list">
              <li v-for="(item, index) in comparisonTraditional" :key="index" class="comparison-point negative">{{ item }}</li>
            </ul>
          </div>
          <div class="comparison-divider"></div>
          <div class="comparison-item">
            <h3 class="comparison-title">{{ $t('painPoints.comparison.shield.title') }}</h3>
            <ul class="comparison-list">
              <li v-for="(item, index) in comparisonShield" :key="index" class="comparison-point positive">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.pain-points {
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
  margin-bottom: 20px;
}

/* Pain Points Grid */
.pain-points-grid-section {
  padding: 60px 0;
}

.pain-points-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.pain-point-card {
  transition: all 0.3s ease;
}

.pain-point-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--accent);
}

.pain-point-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.pain-point-icon {
  font-size: 2rem;
  color: var(--accent-red);
}

.pain-point-title {
  font-size: 1.5rem;
  margin: 0;
  color: var(--text-primary);
}

.problem-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.problem-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 15px;
  padding-left: 10px;
  border-left: 3px solid var(--accent-red);
  transition: all 0.3s ease;
}

.problem-item:hover {
  border-left-color: var(--accent);
  padding-left: 15px;
}

.problem-bullet {
  color: var(--accent-red);
  font-weight: bold;
  margin-top: 5px;
}

.problem-text {
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Solution Preview */
.solution-preview-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.solution-title {
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: var(--accent);
}

.solution-highlights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 15px;
  margin-bottom: 30px;
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background: rgba(69, 227, 164, 0.1);
  border: 1px solid rgba(69, 227, 164, 0.3);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.highlight-item:hover {
  background: rgba(69, 227, 164, 0.2);
  transform: translateX(5px);
}

.highlight-icon {
  color: var(--accent);
  font-weight: bold;
}

.highlight-text {
  color: var(--text-primary);
  line-height: 1.5;
}

.solution-cta {
  text-align: center;
  margin-top: 30px;
}

/* Stats Comparison */
.stats-comparison-section {
  padding: 60px 0;
}

.comparison-grid {
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  gap: 40px;
  margin-top: 40px;
}

.comparison-item {
  padding: 30px;
  background: rgba(26, 26, 46, 0.8);
  border: 1px solid var(--border-color);
  border-radius: 8px;
}

.comparison-title {
  font-size: 1.5rem;
  margin-bottom: 20px;
  text-align: center;
  color: var(--text-primary);
}

.comparison-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.comparison-point {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
  transition: all 0.3s ease;
  color: var(--text-primary);
}

.comparison-point.positive {
  background: rgba(69, 227, 164, 0.1);
  border: 1px solid rgba(69, 227, 164, 0.3);
}

.comparison-point.negative {
  background: rgba(242, 180, 92, 0.1);
  border: 1px solid rgba(242, 180, 92, 0.3);
}

.comparison-point:hover {
  transform: translateX(5px);
}

.comparison-divider {
  background: linear-gradient(to bottom, transparent, var(--accent), transparent);
  width: 1px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }
  
  .pain-points-grid {
    grid-template-columns: 1fr;
  }
  
  .solution-highlights {
    grid-template-columns: 1fr;
  }
  
  .comparison-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    gap: 20px;
  }
  
  .comparison-divider {
    width: 100%;
    height: 1px;
    background: linear-gradient(to right, transparent, var(--accent), transparent);
  }
}
</style>