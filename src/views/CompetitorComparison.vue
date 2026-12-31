<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '../components/AppIcon.vue'

const { t, tm } = useI18n()

type CellKind = 'ok' | 'no' | 'warn' | 'plain'

interface Cell {
  kind: CellKind
  text: string
}

/** 把 i18n 里的 ✅/❌/⚠️ 前缀拆成状态类型 + 文案，模板用统一线性图标渲染 */
function toCell(raw: unknown): Cell {
  const s = String(raw ?? '').trim()
  if (s.startsWith('✅')) return { kind: 'ok', text: s.replace(/^✅\s*/, '') }
  if (s.startsWith('❌')) return { kind: 'no', text: s.replace(/^❌\s*/, '') }
  if (s.startsWith('⚠️')) return { kind: 'warn', text: s.replace(/^⚠️?\s*/, '') }
  if (s.startsWith('⚠')) return { kind: 'warn', text: s.replace(/^⚠\s*/, '') }
  return { kind: 'plain', text: s }
}

function cellIcon(kind: CellKind): string {
  if (kind === 'ok') return 'check'
  if (kind === 'no') return 'x'
  return 'alert'
}

interface FeatureRow {
  feature: string
  prerenderShield: string
  cloudflarePrerender: string
  rendertron: string
  leichiWaf: string
}

const featureRows = computed(() =>
  (tm('competitorComparison.featureComparison.rows') as unknown as FeatureRow[]).map((row) => ({
    feature: row.feature,
    us: toCell(row.prerenderShield),
    cloudflare: toCell(row.cloudflarePrerender),
    rendertron: toCell(row.rendertron),
    leichi: toCell(row.leichiWaf),
  })),
)

const ADVANTAGE_ICONS = ['route', 'search', 'code', 'shield', 'zap', 'database']

const advantages = computed(() =>
  (tm('competitorComparison.advantages.items') as unknown as { title: string; description: string }[])
    .map((item, index) => ({ ...item, icon: ADVANTAGE_ICONS[index] || 'shield' })),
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
    type: row.type,
    product: toCell(row.product),
    security: toCell(row.security),
    rendering: toCell(row.rendering),
    gateway: toCell(row.gateway),
    cost: toCell(row.cost),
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
  (tm('competitorComparison.performance.rows') as unknown as PerformanceRow[]).map((row) => ({
    metric: row.metric,
    us: toCell(row.prerenderShield),
    rendertron: toCell(row.rendertron),
    prerenderIo: toCell(row.prerenderIo),
  })),
)

interface SecurityRow {
  feature: string
  prerenderShield: string
  cloudflareWaf: string
  leichiWaf: string
}

const securityRows = computed(() =>
  (tm('competitorComparison.security.rows') as unknown as SecurityRow[]).map((row) => ({
    feature: row.feature,
    us: toCell(row.prerenderShield),
    cloudflare: toCell(row.cloudflareWaf),
    leichi: toCell(row.leichiWaf),
  })),
)

interface CostRow {
  plan: string
  annualCost: string
  deploymentComplexity: string
  maintenanceCost: string
}

const costRows = computed(() =>
  (tm('competitorComparison.cost.rows') as unknown as CostRow[]).map((row, index) => ({
    plan: row.plan,
    annualCost: row.annualCost,
    deploymentComplexity: row.deploymentComplexity,
    maintenanceCost: row.maintenanceCost,
    highlight: index === 0,
  })),
)

const scenarioCards = computed(() =>
  [
    { key: 'suitable', icon: 'check', tone: 'ok' },
    { key: 'alternatives', icon: 'route', tone: 'plain' },
  ].map((card) => ({
    ...card,
    title: t(`competitorComparison.scenarios.cards.${card.key}.title`),
    items: tm(`competitorComparison.scenarios.cards.${card.key}.items`) as unknown as string[],
  })),
)
</script>

<template>
  <div class="comparison-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">03 — Comparison</p>
        <h1 class="page-title gradient-text">{{ t('competitorComparison.hero.title') }}</h1>
        <p class="page-subtitle">{{ t('competitorComparison.hero.subtitle') }}</p>
      </div>
    </section>

    <!-- Intro -->
    <section class="intro-section">
      <div class="container">
        <p class="lead">{{ t('competitorComparison.intro.text') }}</p>
      </div>
    </section>

    <!-- Feature matrix -->
    <section class="block">
      <div class="container">
        <div class="block-head">
          <div>
            <p class="eyebrow">Matrix</p>
            <h2 class="block-title">{{ t('competitorComparison.featureComparison.title') }}</h2>
          </div>
        </div>
        <div class="table-panel">
          <div class="table-scroll">
            <table class="cmp-table">
              <thead>
                <tr>
                  <th class="col-feature">{{ t('competitorComparison.featureComparison.headers.feature') }}</th>
                  <th class="col-us">
                    {{ t('competitorComparison.featureComparison.headers.prerenderShield') }}
                    <span class="us-dot" aria-hidden="true"></span>
                  </th>
                  <th>{{ t('competitorComparison.featureComparison.headers.cloudflarePrerender') }}</th>
                  <th>{{ t('competitorComparison.featureComparison.headers.rendertron') }}</th>
                  <th>{{ t('competitorComparison.featureComparison.headers.leichiWaf') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in featureRows" :key="i">
                  <td class="col-feature">{{ row.feature }}</td>
                  <td class="col-us">
                    <span class="cell" :class="`cell-${row.us.kind}`">
                      <AppIcon :name="cellIcon(row.us.kind)" :size="15" />
                      <span>{{ row.us.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.cloudflare.kind}`">
                      <AppIcon :name="cellIcon(row.cloudflare.kind)" :size="15" />
                      <span>{{ row.cloudflare.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.rendertron.kind}`">
                      <AppIcon :name="cellIcon(row.rendertron.kind)" :size="15" />
                      <span>{{ row.rendertron.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.leichi.kind}`">
                      <AppIcon :name="cellIcon(row.leichi.kind)" :size="15" />
                      <span>{{ row.leichi.text }}</span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Advantages -->
    <section class="block block-tint">
      <div class="container">
        <div class="block-head">
          <div>
            <p class="eyebrow">Why it wins</p>
            <h2 class="block-title">{{ t('competitorComparison.advantages.title') }}</h2>
          </div>
        </div>
        <div class="advantages-grid">
          <article v-for="(adv, index) in advantages" :key="index" class="advantage-card">
            <div class="adv-top">
              <span class="adv-icon"><AppIcon :name="adv.icon" :size="18" /></span>
              <span class="adv-num">{{ String(index + 1).padStart(2, '0') }}</span>
            </div>
            <h3>{{ adv.title }}</h3>
            <p>{{ adv.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Market positioning -->
    <section class="block">
      <div class="container">
        <div class="block-head">
          <div>
            <p class="eyebrow">Positioning</p>
            <h2 class="block-title">{{ t('competitorComparison.marketPositioning.title') }}</h2>
            <p class="block-desc">{{ t('competitorComparison.marketPositioning.description') }}</p>
          </div>
        </div>
        <div class="table-panel">
          <div class="table-scroll">
            <table class="cmp-table">
              <thead>
                <tr>
                  <th class="col-feature">{{ t('competitorComparison.marketPositioning.headers.type') }}</th>
                  <th>{{ t('competitorComparison.marketPositioning.headers.product') }}</th>
                  <th>{{ t('competitorComparison.marketPositioning.headers.security') }}</th>
                  <th>{{ t('competitorComparison.marketPositioning.headers.rendering') }}</th>
                  <th>{{ t('competitorComparison.marketPositioning.headers.gateway') }}</th>
                  <th>{{ t('competitorComparison.marketPositioning.headers.cost') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in marketRows" :key="i" :class="{ 'row-us': row.highlight }">
                  <td class="col-feature">{{ row.type }}</td>
                  <td>
                    <span class="cell" :class="`cell-${row.product.kind}`">
                      <AppIcon v-if="row.product.kind !== 'plain'" :name="cellIcon(row.product.kind)" :size="15" />
                      <span>{{ row.product.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.security.kind}`">
                      <AppIcon v-if="row.security.kind !== 'plain'" :name="cellIcon(row.security.kind)" :size="15" />
                      <span>{{ row.security.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.rendering.kind}`">
                      <AppIcon v-if="row.rendering.kind !== 'plain'" :name="cellIcon(row.rendering.kind)" :size="15" />
                      <span>{{ row.rendering.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.gateway.kind}`">
                      <AppIcon v-if="row.gateway.kind !== 'plain'" :name="cellIcon(row.gateway.kind)" :size="15" />
                      <span>{{ row.gateway.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.cost.kind}`">
                      <AppIcon v-if="row.cost.kind !== 'plain'" :name="cellIcon(row.cost.kind)" :size="15" />
                      <span>{{ row.cost.text }}</span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Performance -->
    <section class="block block-tint">
      <div class="container">
        <div class="block-head">
          <div>
            <p class="eyebrow">Performance</p>
            <h2 class="block-title">{{ t('competitorComparison.performance.title') }}</h2>
            <p class="block-desc">{{ t('competitorComparison.performance.description') }}</p>
          </div>
        </div>
        <div class="table-panel">
          <div class="table-scroll">
            <table class="cmp-table">
              <thead>
                <tr>
                  <th class="col-feature">{{ t('competitorComparison.performance.headers.metric') }}</th>
                  <th class="col-us">
                    {{ t('competitorComparison.performance.headers.prerenderShield') }}
                    <span class="us-dot" aria-hidden="true"></span>
                  </th>
                  <th>{{ t('competitorComparison.performance.headers.rendertron') }}</th>
                  <th>{{ t('competitorComparison.performance.headers.prerenderIo') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in performanceRows" :key="i">
                  <td class="col-feature">{{ row.metric }}</td>
                  <td class="col-us">
                    <span class="cell" :class="`cell-${row.us.kind}`">
                      <AppIcon v-if="row.us.kind !== 'plain'" :name="cellIcon(row.us.kind)" :size="15" />
                      <span>{{ row.us.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.rendertron.kind}`">
                      <AppIcon v-if="row.rendertron.kind !== 'plain'" :name="cellIcon(row.rendertron.kind)" :size="15" />
                      <span>{{ row.rendertron.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.prerenderIo.kind}`">
                      <AppIcon v-if="row.prerenderIo.kind !== 'plain'" :name="cellIcon(row.prerenderIo.kind)" :size="15" />
                      <span>{{ row.prerenderIo.text }}</span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Security -->
    <section class="block">
      <div class="container">
        <div class="block-head">
          <div>
            <p class="eyebrow">Security</p>
            <h2 class="block-title">{{ t('competitorComparison.security.title') }}</h2>
            <p class="block-desc">{{ t('competitorComparison.security.description') }}</p>
          </div>
        </div>
        <div class="table-panel">
          <div class="table-scroll">
            <table class="cmp-table">
              <thead>
                <tr>
                  <th class="col-feature">{{ t('competitorComparison.security.headers.feature') }}</th>
                  <th class="col-us">
                    {{ t('competitorComparison.security.headers.prerenderShield') }}
                    <span class="us-dot" aria-hidden="true"></span>
                  </th>
                  <th>{{ t('competitorComparison.security.headers.cloudflareWaf') }}</th>
                  <th>{{ t('competitorComparison.security.headers.leichiWaf') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in securityRows" :key="i">
                  <td class="col-feature">{{ row.feature }}</td>
                  <td class="col-us">
                    <span class="cell" :class="`cell-${row.us.kind}`">
                      <AppIcon v-if="row.us.kind !== 'plain'" :name="cellIcon(row.us.kind)" :size="15" />
                      <span>{{ row.us.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.cloudflare.kind}`">
                      <AppIcon v-if="row.cloudflare.kind !== 'plain'" :name="cellIcon(row.cloudflare.kind)" :size="15" />
                      <span>{{ row.cloudflare.text }}</span>
                    </span>
                  </td>
                  <td>
                    <span class="cell" :class="`cell-${row.leichi.kind}`">
                      <AppIcon v-if="row.leichi.kind !== 'plain'" :name="cellIcon(row.leichi.kind)" :size="15" />
                      <span>{{ row.leichi.text }}</span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Cost -->
    <section class="block block-tint">
      <div class="container">
        <div class="block-head">
          <div>
            <p class="eyebrow">Cost</p>
            <h2 class="block-title">{{ t('competitorComparison.cost.title') }}</h2>
            <p class="block-desc">{{ t('competitorComparison.cost.description') }}</p>
          </div>
        </div>
        <div class="table-panel">
          <div class="table-scroll">
            <table class="cmp-table">
              <thead>
                <tr>
                  <th class="col-feature">{{ t('competitorComparison.cost.headers.plan') }}</th>
                  <th>{{ t('competitorComparison.cost.headers.annualCost') }}</th>
                  <th>{{ t('competitorComparison.cost.headers.deploymentComplexity') }}</th>
                  <th>{{ t('competitorComparison.cost.headers.maintenanceCost') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in costRows" :key="i" :class="{ 'row-us': row.highlight }">
                  <td class="col-feature">{{ row.plan }}</td>
                  <td :class="{ 'cell-ok': row.highlight }">{{ row.annualCost }}</td>
                  <td>{{ row.deploymentComplexity }}</td>
                  <td>{{ row.maintenanceCost }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Scenarios -->
    <section class="block">
      <div class="container">
        <div class="block-head">
          <div>
            <p class="eyebrow">Fit</p>
            <h2 class="block-title">{{ t('competitorComparison.scenarios.title') }}</h2>
          </div>
        </div>
        <div class="scenarios-grid">
          <article v-for="(scenario, i) in scenarioCards" :key="i" class="scenario-card">
            <div class="scenario-head">
              <span class="scenario-icon" :class="`tone-${scenario.tone}`">
                <AppIcon :name="scenario.icon" :size="18" />
              </span>
              <h3>{{ scenario.title }}</h3>
            </div>
            <ul class="scenario-list">
              <li v-for="(item, j) in scenario.items" :key="j">
                <span class="scenario-dash" aria-hidden="true"></span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-band">
          <div>
            <h2>{{ t('competitorComparison.cta.title') }}</h2>
            <p>{{ t('competitorComparison.cta.description') }}</p>
          </div>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button primary">
              {{ t('competitorComparison.cta.deploy') }}
              <AppIcon name="arrow" :size="15" />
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
/* ─── Intro ─── */
.intro-section { padding: 52px 0 8px; }
.lead {
  max-width: 860px; margin: 0;
  font-size: clamp(1.08rem, 1.7vw, 1.32rem);
  line-height: 1.7; letter-spacing: -0.015em; color: var(--text-secondary);
}

/* ─── Sections ─── */
.block { padding: 64px 0; }
.block-tint { background: rgba(5, 8, 12, 0.35); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); }
.block-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; margin-bottom: 28px; }
.block-title { font-size: clamp(1.55rem, 2.7vw, 2.15rem); letter-spacing: -0.03em; margin: 0; }
.block-desc { margin: 12px 0 0; max-width: 680px; font-size: 0.92rem; line-height: 1.75; }

/* ─── Tables ─── */
.table-panel { border: 1px solid var(--border-default); border-radius: 14px; overflow: hidden; background: var(--bg-card); }
.table-scroll { overflow-x: auto; }
.cmp-table { min-width: 760px; border-collapse: separate; border-spacing: 0; }
.cmp-table th {
  position: sticky; top: 0; z-index: 2;
  background: var(--bg-elevated); color: var(--text-tertiary);
  font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500;
  letter-spacing: 0.1em; text-transform: uppercase;
  padding: 14px 18px; white-space: nowrap;
  border-bottom: 1px solid var(--border-default);
}
.cmp-table td { padding: 15px 18px; border-bottom: 1px solid var(--border-subtle); vertical-align: top; font-size: 0.87rem; line-height: 1.6; color: var(--text-secondary); }
.cmp-table tbody tr:last-child td { border-bottom: none; }
.cmp-table tbody tr:hover td { background: rgba(255, 255, 255, 0.018); }
.col-feature {
  position: sticky; left: 0; z-index: 1; min-width: 200px;
  background: var(--bg-card); color: var(--text-primary) !important;
  font-weight: 500;
}
.cmp-table th.col-feature { z-index: 3; background: var(--bg-elevated); color: var(--text-tertiary) !important; }
.cmp-table tbody tr:hover td.col-feature { background: #10151f; }

.col-us {
  background: rgba(69, 227, 164, 0.045);
  box-shadow: inset 1px 0 0 rgba(69, 227, 164, 0.16), inset -1px 0 0 rgba(69, 227, 164, 0.16);
}
.cmp-table th.col-us { color: var(--accent); background: rgba(69, 227, 164, 0.075); }
.cmp-table tbody tr:hover td.col-us { background: rgba(69, 227, 164, 0.075); }
.cmp-table th.col-us, .cmp-table td.col-us { min-width: 230px; }
.us-dot { display: inline-block; width: 5px; height: 5px; border-radius: 50%; background: var(--accent); margin-left: 7px; vertical-align: middle; }

.row-us td { background: rgba(69, 227, 164, 0.045); }
.row-us td.col-feature { color: var(--accent) !important; }
.row-us:hover td { background: rgba(69, 227, 164, 0.075) !important; }

.cell { display: inline-flex; align-items: flex-start; gap: 8px; }
.cell :deep(.app-icon) { margin-top: 3px; flex: 0 0 auto; }
.cell-ok :deep(.app-icon) { color: var(--accent); }
.cell-no :deep(.app-icon) { color: var(--text-tertiary); opacity: 0.75; }
.cell-warn :deep(.app-icon) { color: var(--accent-amber); }
.col-us .cell-ok { color: var(--text-primary); }
.cell-ok { color: var(--text-primary); }

/* ─── Advantages ─── */
.advantages-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border-subtle); border: 1px solid var(--border-subtle); border-radius: 16px; overflow: hidden; }
.advantage-card { background: var(--bg-card); padding: 26px 24px 28px; transition: background var(--transition-base); }
.advantage-card:hover { background: var(--bg-elevated); }
.adv-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.adv-icon {
  width: 38px; height: 38px; border-radius: 10px;
  display: inline-flex; align-items: center; justify-content: center;
  color: var(--accent); background: rgba(69, 227, 164, 0.07);
  border: 1px solid rgba(69, 227, 164, 0.16);
}
.adv-num { font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-tertiary); }
.advantage-card h3 { font-size: 1.02rem; margin-bottom: 8px; }
.advantage-card p { font-size: 0.87rem; line-height: 1.7; margin: 0; }

/* ─── Scenarios ─── */
.scenarios-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
.scenario-card { border: 1px solid var(--border-default); border-radius: 16px; padding: 28px; background: var(--bg-card); }
.scenario-head { display: flex; align-items: center; gap: 12px; padding-bottom: 18px; margin-bottom: 18px; border-bottom: 1px solid var(--border-subtle); }
.scenario-icon {
  width: 36px; height: 36px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center;
  border: 1px solid var(--border-default); color: var(--text-secondary);
}
.scenario-icon.tone-ok { color: var(--accent); border-color: rgba(69, 227, 164, 0.28); background: rgba(69, 227, 164, 0.06); }
.scenario-head h3 { margin: 0; font-size: 1.1rem; letter-spacing: -0.02em; }
.scenario-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.scenario-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 0.9rem; line-height: 1.7; color: var(--text-secondary); }
.scenario-dash { flex: 0 0 auto; width: 10px; height: 1px; background: var(--accent); margin-top: 11px; opacity: 0.8; }

/* ─── CTA ─── */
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
  .advantages-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .intro-section { padding: 36px 0 0; }
  .block { padding: 46px 0; }
  .advantages-grid, .scenarios-grid { grid-template-columns: 1fr; }
  .cta-band { padding: 24px 20px; }
  .col-feature { min-width: 150px; }
  .cmp-table th, .cmp-table td { padding: 12px 14px; }
}
</style>
