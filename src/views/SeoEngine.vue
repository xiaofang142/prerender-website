<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const GITHUB_BENCH =
  'https://github.com/xiaofang142/PrerenderShield/blob/main/docs/benchmarks/waf-benchmark.md'

const { tm, rt } = useI18n()

interface ModuleItem { name: string; file: string; desc: string }
interface BenchRow { k: string; v: string }

const str = (v: unknown) => String(rt(v as never))

const modules = computed<ModuleItem[]>(() => {
  const raw = tm('seoEngine.modules') as unknown as ModuleItem[]
  return raw.map((m) => ({ name: str(m.name), file: str(m.file), desc: str(m.desc) }))
})

const endpoints = computed<string[]>(() => {
  const raw = tm('seoEngine.exampleEndpoints') as unknown as string[]
  return raw.map(str)
})

const selfProof = computed<string[]>(() => {
  const raw = tm('seoEngine.selfProof') as unknown as string[]
  return raw.map(str)
})

const benchRows = computed<BenchRow[]>(() => {
  const raw = tm('seoEngine.benchRows') as unknown as BenchRow[]
  return raw.map((r) => ({ k: str(r.k), v: str(r.v) }))
})

const boundary = computed<string[]>(() => {
  const raw = tm('seoEngine.boundary') as unknown as string[]
  return raw.map(str)
})

const sampleJsonLd = `{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Example Article",
  "datePublished": "2026-12-31",
  "author": { "@type": "Organization", "name": "Example" }
}`
</script>

<template>
  <div class="seo-page">
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">{{ $t('seoEngine.hero.title') }}</h1>
        <p class="page-subtitle">{{ $t('seoEngine.hero.subtitle') }}</p>
      </div>
    </section>

    <section class="seo-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('seoEngine.modulesTitle') }}</h2>
        <div class="cyber-card table-wrap">
          <table class="seo-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Code</th>
                <th>Capability</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in modules" :key="m.file">
                <td>{{ m.name }}</td>
                <td><code>{{ m.file }}</code></td>
                <td>{{ m.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="seo-section alt">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('seoEngine.exampleTitle') }}</h2>
        <div class="cyber-card">
          <p class="muted">{{ $t('seoEngine.exampleDesc') }}</p>
          <pre class="code-block"><code v-for="e in endpoints" :key="e" class="code-line">{{ e }}</code></pre>
          <p class="muted">{{ $t('seoEngine.exampleNote') }}</p>
          <pre class="code-block"><code>{{ sampleJsonLd }}</code></pre>
        </div>
      </div>
    </section>

    <section class="seo-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('seoEngine.selfProofTitle') }}</h2>
        <div class="cyber-card">
          <ul class="point-list">
            <li v-for="(p, i) in selfProof" :key="i">{{ p }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="seo-section alt">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('seoEngine.benchTitle') }}</h2>
        <div class="cyber-card">
          <table class="seo-table">
            <tbody>
              <tr v-for="r in benchRows" :key="r.k">
                <td class="bench-key">{{ r.k }}</td>
                <td><strong>{{ r.v }}</strong></td>
              </tr>
            </tbody>
          </table>
          <p class="muted">{{ $t('seoEngine.benchNote') }}</p>
          <pre class="code-block"><code>{{ $t('seoEngine.benchCmd') }}</code></pre>
          <p>
            <a :href="GITHUB_BENCH" target="_blank" rel="noopener" class="cyber-button small">
              {{ $t('seoEngine.benchLink') }}
            </a>
          </p>
        </div>
      </div>
    </section>

    <section class="seo-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('seoEngine.boundaryTitle') }}</h2>
        <div class="cyber-card">
          <ul class="point-list boundary">
            <li v-for="(b, i) in boundary" :key="i">{{ b }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-hero { padding: 60px 0; text-align: center; background: rgba(0, 0, 0, 0.2); }
.page-title { font-size: 3rem; margin-bottom: 15px; font-weight: bold; }
.page-subtitle { font-size: 1.2rem; color: var(--text-secondary); max-width: 720px; margin: 0 auto; }

.seo-section { padding: 36px 0; }
.seo-section.alt { background: rgba(0, 0, 0, 0.2); }
.section-title { font-size: 2rem; text-align: center; margin-bottom: 24px; font-weight: bold; }

.table-wrap { overflow-x: auto; }
.seo-table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
.seo-table th, .seo-table td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--border-color); vertical-align: top; }
.seo-table th { color: var(--text-muted); font-weight: 600; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; }
.seo-table code, .code-block code { font-family: var(--font-mono, monospace); color: var(--accent); }
.bench-key { color: var(--text-muted); width: 40%; }

.code-block { background: rgba(0, 0, 0, 0.45); border: 1px solid var(--border-color); padding: 14px 16px; overflow-x: auto; font-size: 0.85rem; line-height: 1.7; margin: 12px 0; }
.code-line { display: block; }

.muted { color: var(--text-secondary); font-size: 0.92rem; line-height: 1.8; }
.point-list { margin: 0; padding-left: 20px; color: var(--text-secondary); line-height: 1.9; }
.point-list.boundary li { margin-bottom: 6px; }

.cyber-button.small { font-size: 0.85rem; padding: 8px 16px; }

@media (max-width: 600px) {
  .page-title { font-size: 2rem; }
}
</style>
