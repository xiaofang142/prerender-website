<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { t, tm } = useI18n()

interface ArchitectureComponent {
  title: string
  description: string
  tech: string
  responsibilities: string[]
}

interface V3Feature {
  title: string
  description: string
  details: string[]
}

interface TechStackCard {
  key: string
  title: string
  items: string[]
}

interface DeploymentOption {
  title: string
  description: string
  steps: string[]
  pros: string[]
  cons: string[]
  enhancements?: string[]
}

const architectureComponents = computed(
  () => tm('techDoc.components.items') as unknown as ArchitectureComponent[],
)

const v3Features = computed(
  () => tm('techDoc.v3.items') as unknown as V3Feature[],
)

const TECH_STACK_KEYS = ['backend', 'frontend', 'devops'] as const

const techStackCards = computed<TechStackCard[]>(() =>
  TECH_STACK_KEYS.map((key) => ({
    key,
    title: t(`techDoc.techStack.${key}.title`),
    items: tm(`techDoc.techStack.${key}.items`) as unknown as string[],
  })),
)

const deploymentOptions = computed(
  () => tm('techDoc.deployment.options') as unknown as DeploymentOption[],
)

const contributeSteps = computed(
  () => tm('techDoc.dev.contribute.steps') as unknown as string[],
)

const devDeps = computed(
  () => tm('techDoc.dev.setup.deps') as unknown as string[],
)
</script>

<template>
  <div class="tech-doc">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">{{ $t('techDoc.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('techDoc.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">{{ $t('techDoc.intro.text') }}</p>
        </div>
      </div>
    </section>

    <!-- Architecture Overview -->
    <section class="architecture-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('techDoc.architecture.title') }}</h2>
        <div class="cyber-card">
          <div class="architecture-diagram">
            <div class="architecture-layer">
              <h3 class="layer-title">{{ $t('techDoc.architecture.diagram.reverseProxy.title') }}</h3>
              <div class="layer-description">{{ $t('techDoc.architecture.diagram.reverseProxy.desc') }}</div>
            </div>
            <div class="architecture-connector">⬇️</div>
            <div class="architecture-layer">
              <h3 class="layer-title">{{ $t('techDoc.architecture.diagram.security.title') }}</h3>
              <div class="layer-description">{{ $t('techDoc.architecture.diagram.security.desc') }}</div>
            </div>
            <div class="architecture-connector">⬇️</div>
            <div class="architecture-layer">
              <h3 class="layer-title">{{ $t('techDoc.architecture.diagram.routing.title') }}</h3>
              <div class="layer-description">{{ $t('techDoc.architecture.diagram.routing.desc') }}</div>
            </div>
            <div class="architecture-connector">
              <div class="connector-branch">{{ $t('techDoc.architecture.diagram.branches.crawler') }} →</div>
              <div class="connector-branch">{{ $t('techDoc.architecture.diagram.branches.normal') }} →</div>
            </div>
            <div class="architecture-layer multi-layer">
              <div class="layer-subsection">
                <h3 class="layer-title">{{ $t('techDoc.architecture.diagram.renderEngine.title') }}</h3>
                <div class="layer-description">{{ $t('techDoc.architecture.diagram.renderEngine.desc') }}</div>
              </div>
              <div class="layer-subsection">
                <h3 class="layer-title">{{ $t('techDoc.architecture.diagram.directForward.title') }}</h3>
                <div class="layer-description">{{ $t('techDoc.architecture.diagram.directForward.desc') }}</div>
              </div>
            </div>
            <div class="architecture-connector">⬇️</div>
            <div class="architecture-layer">
              <h3 class="layer-title">{{ $t('techDoc.architecture.diagram.cache.title') }}</h3>
              <div class="layer-description">{{ $t('techDoc.architecture.diagram.cache.desc') }}</div>
            </div>
            <div class="architecture-connector">⬇️</div>
            <div class="architecture-layer">
              <h3 class="layer-title">{{ $t('techDoc.architecture.diagram.monitoring.title') }}</h3>
              <div class="layer-description">{{ $t('techDoc.architecture.diagram.monitoring.desc') }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Components -->
    <section class="components-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('techDoc.components.title') }}</h2>
        <div class="components-grid">
          <div v-for="(component, index) in architectureComponents" :key="index" class="component-card cyber-card">
            <h3 class="component-title">{{ component.title }}</h3>
            <p class="component-description">{{ component.description }}</p>
            <div class="component-tech">
              <span class="tech-label">{{ $t('techDoc.components.techLabel') }}</span>
              <span class="tech-value">{{ component.tech }}</span>
            </div>
            <div class="component-responsibilities">
              <h4 class="responsibilities-title">{{ $t('techDoc.components.responsibilitiesTitle') }}</h4>
              <ul class="responsibilities-list">
                <li v-for="(responsibility, respIndex) in component.responsibilities" :key="respIndex" class="responsibility-item">
                  <span class="resp-bullet" aria-hidden="true">—</span>
                  <span class="resp-text">{{ responsibility }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- v3.0 New Features -->
    <section class="v3-features-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('techDoc.v3.title') }}</h2>
        <div class="v3-features-grid">
          <div v-for="(feature, index) in v3Features" :key="index" class="v3-feature-card cyber-card">
            <h3 class="v3-feature-title">{{ feature.title }}</h3>
            <p class="v3-feature-description">{{ feature.description }}</p>
            <ul class="v3-feature-details">
              <li v-for="(detail, dIndex) in feature.details" :key="dIndex" class="v3-detail-item">
                <span class="v3-detail-bullet">▸</span>
                <span class="v3-detail-text">{{ detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="tech-stack-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('techDoc.techStack.title') }}</h2>
        <div class="tech-stack-grid">
          <div v-for="card in techStackCards" :key="card.key" class="tech-stack-card cyber-card">
            <h3 class="tech-stack-title">{{ card.title }}</h3>
            <ul class="tech-list">
              <li v-for="(tech, index) in card.items" :key="index" class="tech-item">
                <span class="tech-icon" aria-hidden="true">✓</span>
                <span class="tech-text">{{ tech }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Deployment Options -->
    <section class="deployment-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('techDoc.deployment.title') }}</h2>
        <div class="deployment-grid">
          <div v-for="(option, index) in deploymentOptions" :key="index" class="deployment-card cyber-card">
            <h3 class="deployment-title">{{ option.title }}</h3>
            <p class="deployment-description">{{ option.description }}</p>

            <div class="deployment-section">
              <h4 class="deployment-subtitle">{{ $t('techDoc.deployment.stepsLabel') }}</h4>
              <ol class="deployment-steps">
                <li v-for="(step, stepIndex) in option.steps" :key="stepIndex" class="step-item">
                  <span class="step-number">{{ stepIndex + 1 }}</span>
                  <span class="step-text">{{ step }}</span>
                </li>
              </ol>
            </div>

            <div class="pros-cons">
              <div class="pros">
                <h4 class="pros-cons-title">{{ $t('techDoc.deployment.prosLabel') }}</h4>
                <ul class="pros-list">
                  <li v-for="(pro, proIndex) in option.pros" :key="proIndex" class="pro-item">
                    <span class="pro-icon" aria-hidden="true">✓</span>
                    <span class="pro-text">{{ pro }}</span>
                  </li>
                </ul>
              </div>
              <div class="cons">
                <h4 class="pros-cons-title">{{ $t('techDoc.deployment.consLabel') }}</h4>
                <ul class="cons-list">
                  <li v-for="(con, conIndex) in option.cons" :key="conIndex" class="con-item">
                    <span class="con-icon" aria-hidden="true">✕</span>
                    <span class="con-text">{{ con }}</span>
                  </li>
                </ul>
              </div>
            </div>
            <div v-if="option.enhancements" class="deployment-enhancements">
              <h4 class="enhancements-title">{{ $t('techDoc.deployment.enhancementsTitle') }}</h4>
              <ul class="enhancements-list">
                <li v-for="(enhancement, eIndex) in option.enhancements" :key="eIndex" class="enhancement-item">
                  <span class="enhancement-bullet" aria-hidden="true">+</span>
                  <span class="enhancement-text">{{ enhancement }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Development Guide -->
    <section class="development-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('techDoc.dev.sectionTitle') }}</h2>
        <div class="cyber-card">
          <div class="development-content">
            <h3 class="development-title">{{ $t('techDoc.dev.contribute.title') }}</h3>
            <p class="development-text">
              {{ $t('techDoc.dev.contribute.text') }}
            </p>
            <ol class="development-steps">
              <li v-for="(step, index) in contributeSteps" :key="index" class="dev-step">{{ step }}</li>
            </ol>

            <h3 class="development-title">{{ $t('techDoc.dev.setup.title') }}</h3>
            <p class="development-text">
              {{ $t('techDoc.dev.setup.text') }}
            </p>
            <ul class="dev-deps-list">
              <li v-for="(dep, index) in devDeps" :key="index" class="dev-deps-item">{{ dep }}</li>
            </ul>

            <h3 class="development-title">{{ $t('techDoc.dev.contact.title') }}</h3>
            <p class="development-text">
              {{ $t('techDoc.dev.contact.text') }}
            </p>
            <div class="contact-info">
              <p class="contact-item">GitHub: <a href="https://github.com/xiaofang142/PrerenderShield" target="_blank">Prerender Shield</a></p>
              <p class="contact-item">Gitee: <a href="https://gitee.com/xhpmayun/prerender-shield" target="_blank">Prerender Shield</a></p>
              <p class="contact-item">微信: xiao142000</p>
              <p class="contact-item">QQ: 1036698712</p>
              <p class="contact-item">QQ 群: 1029025630</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cyber-card">
          <h2 class="cta-title">{{ $t('techDoc.cta.title') }}</h2>
          <p class="cta-description">
            {{ $t('techDoc.cta.description') }}
          </p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              {{ $t('techDoc.cta.installButton') }}
            </router-link>
            <a href="https://gitee.com/xhpmayun/prerender-shield" target="_blank" rel="noopener" class="cyber-button">
              {{ $t('techDoc.cta.repoButton') }}
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped src="./techdoc.css"></style>
