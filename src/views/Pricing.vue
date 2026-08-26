<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { computed, ref } from 'vue'

const { t, tm } = useI18n()

const showContact = ref(false)
const copied = ref(false)

const CONTACT_EMAIL = '1036698712@qq.com'

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = `mailto:${CONTACT_EMAIL}`
  }
}

const plans = computed(() => [
  {
    name: 'Free',
    price: '$0',
    subtitle: t('pricing.plans.free.subtitle'),
    highlight: true,
    features: tm('pricing.plans.free.features') as unknown as string[],
  },
  {
    name: 'Additional Site',
    price: '$99',
    suffix: t('pricing.plans.additional.suffix'),
    subtitle: t('pricing.plans.additional.subtitle'),
    highlight: false,
    features: tm('pricing.plans.additional.features') as unknown as string[],
  },
  {
    name: 'Private Source Deployment',
    price: '$9999',
    subtitle: t('pricing.plans.privateSource.subtitle'),
    highlight: false,
    features: tm('pricing.plans.privateSource.features') as unknown as string[],
  },
])

const faqs = computed(() =>
  [0, 1, 2, 3].map((i) => ({
    q: t(`pricing.faq.items.${i}.q`),
    a: t(`pricing.faq.items.${i}.a`),
  })),
)
</script>

<template>
  <div class="pricing-page">
    <section class="pricing-hero">
      <div class="container">
        <p class="eyebrow">Simple pricing</p>
        <h1 class="gradient-text">{{ $t('pricing.hero.title') }}</h1>
        <p class="subtitle">
          {{ $t('pricing.hero.subtitlePrefix') }}<strong>{{ $t('pricing.hero.siteFee') }}</strong>{{ $t('pricing.hero.subtitleMiddle') }}<strong>{{ $t('pricing.hero.sourceFee') }}</strong>{{ $t('pricing.hero.subtitleSuffix') }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="plans">
          <article v-for="plan in plans" :key="plan.name" class="plan-card" :class="{ highlight: plan.highlight }">
            <div class="plan-header">
              <h2>{{ plan.name }}</h2>
              <p>{{ plan.subtitle }}</p>
            </div>
            <div class="price">
              <span>{{ plan.price }}</span>
              <small v-if="plan.suffix">{{ plan.suffix }}</small>
            </div>
            <ul>
              <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
            </ul>
            <div class="plan-cta">
              <router-link v-if="plan.highlight" to="/installation" class="cyber-button">{{ $t('pricing.planCta.startFree') }}</router-link>
              <button v-else type="button" class="cyber-button" @click="showContact = true">{{ $t('pricing.planCta.contactSales') }}</button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section dark">
      <div class="container">
        <h2 class="section-title">{{ $t('pricing.delivery.title') }}</h2>
        <div class="delivery-grid">
          <div class="cyber-card">
            <h3>{{ $t('pricing.delivery.siteLicense.title') }}</h3>
            <p>{{ $t('pricing.delivery.siteLicense.desc') }}</p>
          </div>
          <div class="cyber-card">
            <h3>{{ $t('pricing.delivery.privateSource.title') }}</h3>
            <p>{{ $t('pricing.delivery.privateSource.desc') }}</p>
          </div>
          <div class="cyber-card">
            <h3>{{ $t('pricing.delivery.accountBilling.title') }}</h3>
            <p>{{ $t('pricing.delivery.accountBilling.desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">FAQ</h2>
        <div class="faq-list">
          <div v-for="item in faqs" :key="item.q" class="faq-item">
            <h3>{{ item.q }}</h3>
            <p>{{ item.a }}</p>
          </div>
        </div>      </div>
    </section>

    <!-- 联系购买弹层 -->
    <div v-if="showContact" class="contact-overlay" @click.self="showContact = false">
      <div class="contact-modal cyber-card">
        <h3>{{ $t('pricing.modal.title') }}</h3>
        <p>
          {{ $t('pricing.modal.body') }}
        </p>
        <p class="contact-line">{{ $t('pricing.modal.contactLine') }}</p>
        <div class="contact-actions">
          <a :href="`mailto:${CONTACT_EMAIL}`" class="cyber-button">{{ $t('pricing.modal.sendEmail') }}</a>
          <button type="button" class="cyber-button ghost" @click="copyEmail">
            {{ copied ? $t('pricing.modal.copied') : $t('pricing.modal.copyEmail') }}
          </button>
          <button type="button" class="cyber-button ghost" @click="showContact = false">{{ $t('pricing.modal.close') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pricing-hero {
  padding: 88px 0 48px;
  text-align: center;
}
.eyebrow {
  color: var(--accent);
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.pricing-hero h1 {
  max-width: 860px;
  margin: 0 auto 18px;
  font-size: 2.7rem;
}
.subtitle {
  max-width: 760px;
  margin: 0 auto;
  font-size: 1.05rem;
}
.section {
  padding: 56px 0;
}
.section.dark {
  background: rgba(0, 0, 0, 0.18);
}
.plans {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.plan-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 8px;
  padding: 26px;
}
.plan-card.highlight {
  border-color: var(--accent);
}
.plan-header p {
  min-height: 52px;
}
.price {
  margin: 22px 0;
}
.price span {
  font-size: 2.4rem;
  font-weight: 700;
  color: var(--text-primary);
}
.price small {
  color: var(--text-secondary);
}
ul {
  display: grid;
  gap: 10px;
  list-style: none;
}
li {
  color: var(--text-secondary);
}
li::before {
  content: '✓';
  color: var(--accent);
  margin-right: 8px;
}
.plan-cta {
  margin-top: 22px;
  display: flex;
  justify-content: center;
}
.contact-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}
.contact-modal {
  max-width: 480px;
  width: 100%;
  padding: 28px;
}
.contact-line {
  font-family: var(--font-mono);
  color: var(--text-secondary);
}
.contact-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}
.cyber-button.ghost {
  background: transparent;
  border: 1px solid var(--border-default);
}
.delivery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.faq-list {
  display: grid;
  gap: 14px;
  max-width: 860px;
  margin: 0 auto;
}
.faq-item {
  border-bottom: 1px solid var(--border-default);
  padding: 18px 0;
}
@media (max-width: 900px) {
  .plans,
  .delivery-grid {
    grid-template-columns: 1fr;
  }
  .pricing-hero h1 {
    font-size: 2rem;
  }
}
</style>
