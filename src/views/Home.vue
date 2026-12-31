<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '../components/AppIcon.vue'

const { tm } = useI18n()

const stats = ref([
  { number: '15', key: 'wafDetectors' },
  { number: '17', key: 'consolePages' },
  { number: '6', key: 'alertChannels' },
  { number: '8', key: 'aiCrawlers' },
  { number: '4', key: 'languages' },
  { number: 'v3.1.0', key: 'currentVersion' },
])

const features = ref([
  { icon: 'shield', id: 'waf' },
  { icon: 'render', id: 'prerender' },
  { icon: 'route', id: 'routing' },
  { icon: 'book', id: 'auditLog' },
  { icon: 'lock', id: 'configEncryption' },
  { icon: 'lock', id: 'ssl' },
  { icon: 'search', id: 'aeo' },
  { icon: 'chart', id: 'seo' },
  { icon: 'code', id: 'selfHosted' },
])

const useCases = ref([
  { num: '01', id: 'enterprise' },
  { num: '02', id: 'ecommerce' },
  { num: '03', id: 'saas' },
  { num: '04', id: 'cms' },
])

const techStack = ref([
  'Go 1.25', 'React 18 + TypeScript', 'Headless Chromium', 'Redis',
  'Docker', 'Kubernetes', 'Prometheus', 'OpenTelemetry',
])

const cloudFirewallGuide = ref([
  { platform: 'aliyun', ports: '9597, 9598', link: 'https://help.aliyun.com/document_detail/25471.html' },
  { platform: 'tencent', ports: '9597, 9598', link: 'https://cloud.tencent.com/document/product/213/39739' },
  { platform: 'aws', ports: '9597, 9598', link: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html' },
])

const workflowSteps = computed(
  () => tm('home.workflow.steps') as unknown as { tag: string; title: string; desc: string }[],
)

const copied = ref(false)

async function copyCommand() {
  const cmd = 'curl -fsSL https://prerender.websitetool.cn/install.sh | bash'
  try {
    await navigator.clipboard.writeText(cmd)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = cmd
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="hero-eyebrow">
            <span class="pulse-dot" aria-hidden="true"></span>
            {{ $t('home.hero.badge') }}
          </p>
          <h1 class="hero-title">
            <span class="gradient-text">{{ $t('home.hero.title') }}</span>
          </h1>
          <p class="hero-subtitle">{{ $t('home.hero.subtitle') }}</p>

          <div class="terminal">
            <div class="terminal-bar">
              <span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="term-name">prerender-shield · install</span>
            </div>
            <div class="terminal-body">
              <span class="term-prompt" aria-hidden="true">$</span>
              <code><span class="cmd-main">curl -fsSL https://prerender.websitetool.cn/install.sh</span><span class="cmd-tail"> | bash</span></code>
              <button class="copy-btn" :class="{ done: copied }" type="button" @click="copyCommand">
                <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
                <span>{{ copied ? $t('home.hero.copied') : $t('home.hero.copy') }}</span>
              </button>
            </div>
          </div>
          <p class="install-hint">{{ $t('home.hero.installHint') }}</p>

          <div class="hero-actions">
            <router-link to="/installation" class="cyber-button primary">
              {{ $t('home.hero.deployGuide') }}
            </router-link>
            <a href="https://github.com/xiaofang142/PrerenderShield" target="_blank" rel="noopener" class="cyber-button">
              <AppIcon name="github" :size="15" />
              {{ $t('home.hero.github') }}
            </a>
            <router-link to="/changelog" class="hero-link">{{ $t('home.hero.changelog') }} →</router-link>
          </div>
        </div>

        <!-- 产品可视化：请求处理流水线（功能性示意，非营销数字） -->
        <aside class="hero-panel" aria-hidden="true">
          <div class="panel">
            <div class="panel-head">
              <span class="panel-method">GET</span>
              <span class="panel-path">/product/42</span>
              <span class="panel-pill">200 OK</span>
            </div>
            <div class="panel-flow">
              <div class="flow-row">
                <span class="flow-idx">01</span>
                <div class="flow-main">
                  <strong>WAF</strong>
                  <span>SQLi · XSS · CC · GeoIP</span>
                </div>
                <span class="flow-state ok">pass</span>
              </div>
              <div class="flow-row">
                <span class="flow-idx">02</span>
                <div class="flow-main">
                  <strong>Bot Router</strong>
                  <span>UA: googlebot → CatSearch</span>
                </div>
                <span class="flow-state">render</span>
              </div>
              <div class="flow-row">
                <span class="flow-idx">03</span>
                <div class="flow-main">
                  <strong>Redis Cache</strong>
                  <span>key: site:default:…@desktop</span>
                </div>
                <span class="flow-state ok">HIT</span>
              </div>
              <div class="flow-row">
                <span class="flow-idx">04</span>
                <div class="flow-main">
                  <strong>Response</strong>
                  <span>ETag · gzip · full HTML</span>
                </div>
                <span class="flow-state ok">200</span>
              </div>
            </div>
            <div class="panel-foot">
              <div class="panel-metric"><span>detectors</span><strong>15</strong></div>
              <div class="panel-metric"><span>ai crawlers</span><strong>8</strong></div>
              <div class="panel-metric"><span>site limit</span><strong>∞</strong></div>
            </div>
          </div>
          <div class="panel-glow" aria-hidden="true"></div>
        </aside>
      </div>
    </section>

    <!-- Stats strip -->
    <section class="stats-strip">
      <div class="container">
        <div class="stats-grid">
          <div v-for="s in stats" :key="s.key" class="stat-item">
            <div class="stat-number">{{ s.number }}</div>
            <div class="stat-label">{{ $t(`home.stats.${s.key}`) }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">{{ $t('home.featuresSection.eyebrow') }}</p>
            <h2 class="section-heading">{{ $t('home.featuresSection.title') }}</h2>
          </div>
          <div class="section-head-aside">
            <p>{{ $t('home.featuresSection.desc') }}</p>
            <router-link to="/features" class="inline-link">{{ $t('home.hero.featuresAnchor') }} →</router-link>
          </div>
        </div>

        <div class="features-grid">
          <article v-for="(f, i) in features" :key="f.id" class="feature-card">
            <div class="feature-top">
              <span class="feature-icon"><AppIcon :name="f.icon" :size="19" /></span>
              <span class="feature-num">{{ String(i + 1).padStart(2, '0') }}</span>
            </div>
            <h3>{{ $t(`home.features.${f.id}.title`) }}</h3>
            <p>{{ $t(`home.features.${f.id}.desc`) }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Workflow -->
    <section class="section section-tint">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">{{ $t('home.workflow.eyebrow') }}</p>
            <h2 class="section-heading">{{ $t('home.workflow.title') }}</h2>
          </div>
          <div class="section-head-aside">
            <p>{{ $t('home.workflow.desc') }}</p>
          </div>
        </div>
        <ol class="workflow-grid">
          <li v-for="(step, i) in workflowSteps" :key="i" class="workflow-step">
            <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="step-tag">{{ step.tag }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.desc }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Use cases -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">{{ $t('home.useCasesSection.eyebrow') }}</p>
            <h2 class="section-heading">{{ $t('home.useCasesSection.title') }}</h2>
          </div>
          <div class="section-head-aside">
            <p>{{ $t('home.useCasesSection.desc') }}</p>
          </div>
        </div>
        <div class="usecases-grid">
          <div v-for="uc in useCases" :key="uc.id" class="usecase-card">
            <span class="usecase-num">{{ uc.num }}</span>
            <h3>{{ $t(`home.useCases.${uc.id}.title`) }}</h3>
            <p>{{ $t(`home.useCases.${uc.id}.desc`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Tech stack strip -->
    <section class="stack-strip">
      <div class="container stack-inner">
        <span class="stack-label">{{ $t('home.techStackSection.title') }}</span>
        <div class="stack-chips">
          <span v-for="tech in techStack" :key="tech" class="stack-chip">{{ tech }}</span>
        </div>
        <span class="stack-version">{{ $t('home.techStackSection.versionInfo') }}</span>
      </div>
    </section>

    <!-- Post-install firewall guide -->
    <section class="section">
      <div class="container firewall-grid">
        <div class="firewall-intro">
          <p class="eyebrow">04 — Network</p>
          <h2 class="section-heading">{{ $t('home.firewall.title') }}</h2>
          <p class="firewall-desc">{{ $t('home.firewall.desc') }}</p>
          <div class="cloud-list">
            <h3>{{ $t('home.firewall.cloudTitle') }}</h3>
            <div v-for="g in cloudFirewallGuide" :key="g.platform" class="cloud-row">
              <div class="cloud-main">
                <strong>{{ $t(`home.firewall.clouds.${g.platform}.platform`) }}</strong>
                <span>{{ $t(`home.firewall.clouds.${g.platform}.desc`) }}</span>
              </div>
              <a :href="g.link" target="_blank" rel="noopener" class="cloud-doc">{{ $t('home.firewall.viewDocs') }}</a>
            </div>
          </div>
        </div>

        <div class="port-panel">
          <div class="port-head">
            <span>{{ $t('home.firewall.table.port') }}</span>
            <span>{{ $t('home.firewall.table.service') }}</span>
            <span>{{ $t('home.firewall.table.description') }}</span>
          </div>
          <div class="port-row">
            <span class="port-num">9597</span>
            <span class="port-name">{{ $t('home.firewall.table.consoleService') }}</span>
            <span class="port-desc">{{ $t('home.firewall.table.consoleDesc') }}</span>
          </div>
          <div class="port-row">
            <span class="port-num">9598</span>
            <span class="port-name">{{ $t('home.firewall.table.apiService') }}</span>
            <span class="port-desc">{{ $t('home.firewall.table.apiDesc') }}</span>
          </div>
          <div class="port-row">
            <span class="port-num">6379</span>
            <span class="port-name">{{ $t('home.firewall.table.redisService') }}</span>
            <span class="port-desc">{{ $t('home.firewall.table.redisDesc') }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-card">
          <p class="eyebrow cta-eyebrow">05 — Deploy</p>
          <h2>{{ $t('home.cta.title') }}</h2>
          <p class="cta-desc">{{ $t('home.cta.desc') }}</p>
          <div class="terminal cta-terminal">
            <div class="terminal-body">
              <span class="term-prompt" aria-hidden="true">$</span>
              <code><span class="cmd-main">curl -fsSL https://prerender.websitetool.cn/install.sh</span><span class="cmd-tail"> | bash</span></code>
              <button class="copy-btn" :class="{ done: copied }" type="button" @click="copyCommand">
                <AppIcon :name="copied ? 'check' : 'copy'" :size="14" />
                <span>{{ copied ? $t('home.hero.copied') : $t('home.hero.copy') }}</span>
              </button>
            </div>
          </div>
          <div class="cta-links">
            <router-link to="/installation" class="inline-link">{{ $t('home.hero.deployGuide') }}</router-link>
            <router-link to="/open-source" class="inline-link">{{ $t('nav.openSource') }} →</router-link>
            <router-link to="/tech-doc" class="inline-link">{{ $t('nav.docs') }} →</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ─── Hero ─── */
.hero { padding: 88px 0 64px; }
.hero-grid {
  display: grid; grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  gap: 56px; align-items: center;
}
.hero-copy, .hero-panel { min-width: 0; }
.hero-eyebrow {
  display: inline-flex; align-items: center; gap: 9px;
  font-size: 0.74rem; font-family: var(--font-mono); letter-spacing: 0.12em;
  text-transform: uppercase; color: var(--text-secondary);
  border: 1px solid var(--border-default); border-radius: 999px;
  padding: 5px 13px; margin-bottom: 24px; background: rgba(255, 255, 255, 0.02);
}
.pulse-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 3px rgba(69, 227, 164, 0.16); }
.hero-title {
  font-size: clamp(2.5rem, 4.6vw, 4.05rem);
  line-height: 1.06; letter-spacing: -0.045em; font-weight: 700;
  margin-bottom: 22px; white-space: pre-line;
}
.hero-subtitle {
  font-size: 1.08rem; line-height: 1.75; color: var(--text-secondary);
  max-width: 520px; margin-bottom: 30px;
}

.terminal {
  background: var(--bg-inset);
  border: 1px solid var(--border-default);
  border-radius: 13px;
  overflow: hidden;
  max-width: 560px;
  box-shadow: 0 18px 40px -22px rgba(0, 0, 0, 0.7);
}
.terminal-bar {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 14px; border-bottom: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.02);
}
.term-dots { display: inline-flex; gap: 5px; }
.term-dots i { width: 7px; height: 7px; border-radius: 50%; background: rgba(255, 255, 255, 0.16); display: block; }
.term-dots i:first-child { background: rgba(255, 122, 144, 0.55); }
.term-dots i:nth-child(2) { background: rgba(242, 180, 92, 0.55); }
.term-dots i:nth-child(3) { background: rgba(69, 227, 164, 0.55); }
.term-name { font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-tertiary); letter-spacing: 0.04em; }
.terminal-body { display: flex; align-items: center; gap: 10px; padding: 14px 16px; }
.term-prompt { font-family: var(--font-mono); font-size: 0.82rem; color: var(--accent); flex: 0 0 auto; }
.terminal-body code {
  flex: 1; min-width: 0; background: none; border: none; padding: 0;
  color: var(--text-primary); font-size: 0.71rem; white-space: nowrap;
  overflow-x: auto; text-align: left; scrollbar-width: none;
}
.terminal-body code::-webkit-scrollbar { display: none; }
.copy-btn {
  display: inline-flex; align-items: center; gap: 6px; flex: 0 0 auto;
  background: rgba(255, 255, 255, 0.05); border: 1px solid var(--border-default);
  color: var(--text-secondary); font-size: 0.76rem; font-family: var(--font-body);
  padding: 6px 11px; border-radius: 7px; cursor: pointer;
  transition: border-color var(--transition-fast), color var(--transition-fast), background var(--transition-fast);
}
.copy-btn:hover { border-color: var(--border-strong); color: var(--text-primary); }
.copy-btn.done { color: var(--accent); border-color: var(--accent-dim); }
.install-hint { font-size: 0.82rem; color: var(--text-tertiary); margin: 12px 0 28px; }

.hero-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.hero-link { font-size: 0.86rem; color: var(--text-secondary); padding: 8px 4px; }
.hero-link:hover { color: var(--text-primary); }
.inline-link { color: var(--accent); font-size: 0.86rem; font-weight: 500; white-space: nowrap; }
.inline-link:hover { color: var(--accent-hover); }

/* Hero panel */
.hero-panel { position: relative; }
.panel {
  position: relative; z-index: 1;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.035), rgba(255, 255, 255, 0) 30%), var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: 16px; overflow: hidden;
  box-shadow: 0 30px 80px -40px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(69, 227, 164, 0.04);
}
.panel-glow {
  position: absolute; inset: 12% 0 -8% 20%; z-index: 0;
  background: radial-gradient(ellipse at center, rgba(69, 227, 164, 0.14), transparent 68%);
  filter: blur(24px); pointer-events: none;
}
.panel-head {
  display: flex; align-items: center; gap: 8px;
  padding: 13px 18px; border-bottom: 1px solid var(--border-subtle);
  font-family: var(--font-mono); font-size: 0.74rem;
}
.panel-method { color: var(--accent); font-weight: 600; }
.panel-path { color: var(--text-secondary); flex: 1; }
.panel-pill {
  color: var(--accent); border: 1px solid rgba(69, 227, 164, 0.3);
  background: rgba(69, 227, 164, 0.07); padding: 1px 8px; border-radius: 999px; font-size: 0.66rem;
}
.panel-flow { padding: 8px 0; }
.flow-row { display: flex; align-items: center; gap: 14px; padding: 13px 18px; border-bottom: 1px solid var(--border-subtle); }
.flow-row:last-child { border-bottom: none; }
.flow-idx { font-family: var(--font-mono); font-size: 0.66rem; color: var(--text-tertiary); width: 16px; }
.flow-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.flow-main strong { font-size: 0.86rem; font-weight: 600; letter-spacing: -0.01em; }
.flow-main span { font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.flow-state {
  font-family: var(--font-mono); font-size: 0.66rem; color: var(--text-secondary);
  border: 1px solid var(--border-default); border-radius: 6px; padding: 2px 8px;
}
.flow-state.ok { color: var(--accent); border-color: rgba(69, 227, 164, 0.26); background: rgba(69, 227, 164, 0.05); }
.panel-foot { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--border-subtle); background: rgba(255, 255, 255, 0.015); }
.panel-metric { padding: 13px 18px; display: flex; flex-direction: column; gap: 2px; border-right: 1px solid var(--border-subtle); }
.panel-metric:last-child { border-right: none; }
.panel-metric span { font-family: var(--font-mono); font-size: 0.64rem; color: var(--text-tertiary); text-transform: uppercase; letter-spacing: 0.08em; }
.panel-metric strong { font-family: var(--font-mono); font-size: 0.95rem; font-weight: 500; color: var(--text-primary); }

/* ─── Stats strip ─── */
.stats-strip { border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); background: rgba(5, 8, 12, 0.35); }
.stats-grid { display: grid; grid-template-columns: repeat(6, 1fr); }
.stat-item { padding: 26px 20px; border-right: 1px solid var(--border-subtle); }
.stat-item:first-child { padding-left: 0; }
.stat-item:last-child { border-right: none; }
.stat-number { font-family: var(--font-mono); font-size: 1.55rem; font-weight: 500; letter-spacing: -0.04em; color: var(--text-primary); line-height: 1.2; }
.stat-label { font-size: 0.76rem; color: var(--text-tertiary); margin-top: 6px; line-height: 1.4; }

/* ─── Sections ─── */
.section { padding: 88px 0; }
.section-tint { background: rgba(5, 8, 12, 0.35); border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); }
.section-head {
  display: flex; align-items: flex-end; justify-content: space-between; gap: 40px;
  margin-bottom: 44px;
}
.section-heading {
  font-size: clamp(1.65rem, 2.8vw, 2.35rem);
  letter-spacing: -0.035em; line-height: 1.12; margin: 0;
}
.section-head-aside { max-width: 360px; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
.section-head-aside p { margin: 0; font-size: 0.92rem; line-height: 1.7; color: var(--text-secondary); }

/* Features grid */
.features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border-subtle); border: 1px solid var(--border-subtle); border-radius: 16px; overflow: hidden; }
.feature-card { background: var(--bg-card); padding: 26px 24px 28px; transition: background var(--transition-base); }
.feature-card:hover { background: var(--bg-elevated); }
.feature-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 22px; }
.feature-icon {
  width: 38px; height: 38px; border-radius: 10px;
  display: inline-flex; align-items: center; justify-content: center;
  color: var(--accent); background: rgba(69, 227, 164, 0.07);
  border: 1px solid rgba(69, 227, 164, 0.16);
}
.feature-num { font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-tertiary); }
.feature-card h3 { font-size: 1.02rem; margin-bottom: 8px; letter-spacing: -0.015em; }
.feature-card p { font-size: 0.87rem; line-height: 1.7; color: var(--text-secondary); margin: 0; }

/* Workflow */
.workflow-grid { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border-top: 1px solid var(--border-default); }
.workflow-step { padding: 28px 24px 0 0; border-right: 1px solid var(--border-subtle); }
.workflow-step:last-child { border-right: none; }
.workflow-step:not(:first-child) { padding-left: 24px; }
.step-num { display: block; font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent); margin-bottom: 14px; }
.step-tag {
  display: inline-block; font-family: var(--font-mono); font-size: 0.64rem; letter-spacing: 0.1em;
  text-transform: uppercase; color: var(--text-tertiary);
  border: 1px solid var(--border-default); border-radius: 999px; padding: 2px 8px; margin-bottom: 12px;
}
.workflow-step h3 { font-size: 1rem; margin-bottom: 8px; }
.workflow-step p { font-size: 0.86rem; line-height: 1.7; margin: 0; }

/* Use cases */
.usecases-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.usecase-card {
  padding: 24px 22px; border: 1px solid var(--border-subtle); border-radius: 14px;
  background: rgba(255, 255, 255, 0.012); transition: border-color var(--transition-base), background var(--transition-base);
}
.usecase-card:hover { border-color: var(--border-strong); background: var(--bg-card); }
.usecase-num { font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-tertiary); display: block; margin-bottom: 22px; }
.usecase-card h3 { font-size: 1rem; margin-bottom: 8px; }
.usecase-card p { font-size: 0.86rem; line-height: 1.7; margin: 0; }

/* Tech stack strip */
.stack-strip { border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle); padding: 22px 0; background: rgba(5, 8, 12, 0.35); }
.stack-inner { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
.stack-label { font-family: var(--font-mono); font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.14em; color: var(--text-tertiary); }
.stack-chips { display: flex; flex-wrap: wrap; gap: 8px; flex: 1; }
.stack-chip {
  font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-secondary);
  border: 1px solid var(--border-subtle); border-radius: 999px; padding: 4px 11px;
  background: rgba(255, 255, 255, 0.018);
}
.stack-version { font-family: var(--font-mono); font-size: 0.68rem; color: var(--text-tertiary); white-space: nowrap; }

/* Firewall */
.firewall-grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 56px; align-items: start; }
.firewall-desc { font-size: 0.93rem; line-height: 1.75; margin: 12px 0 28px; }
.cloud-list h3 { font-size: 0.72rem; font-family: var(--font-mono); font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-tertiary); margin-bottom: 6px; }
.cloud-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 13px 0; border-bottom: 1px solid var(--border-subtle); }
.cloud-main { display: flex; flex-direction: column; gap: 2px; }
.cloud-main strong { font-size: 0.9rem; font-weight: 550; }
.cloud-main span { font-size: 0.82rem; color: var(--text-secondary); }
.cloud-doc { font-size: 0.78rem; color: var(--text-tertiary); white-space: nowrap; }
.cloud-doc:hover { color: var(--accent); }

.port-panel { border: 1px solid var(--border-default); border-radius: 14px; overflow: hidden; background: var(--bg-card); }
.port-head, .port-row { display: grid; grid-template-columns: 88px 1fr 1.5fr; gap: 16px; padding: 14px 18px; align-items: baseline; }
.port-head {
  font-family: var(--font-mono); font-size: 0.66rem; text-transform: uppercase; letter-spacing: 0.1em;
  color: var(--text-tertiary); border-bottom: 1px solid var(--border-default); background: rgba(255, 255, 255, 0.02);
}
.port-row { border-bottom: 1px solid var(--border-subtle); }
.port-row:last-child { border-bottom: none; }
.port-num { font-family: var(--font-mono); font-size: 0.86rem; color: var(--accent); }
.port-name { font-size: 0.88rem; color: var(--text-primary); }
.port-desc { font-size: 0.84rem; color: var(--text-secondary); }

/* CTA */
.cta-section { padding: 24px 0 88px; }
.cta-card {
  position: relative; text-align: center; padding: 56px 32px 48px;
  border: 1px solid var(--border-default); border-radius: 20px; overflow: hidden;
  background:
    radial-gradient(560px 220px at 50% 0%, rgba(69, 227, 164, 0.09), transparent 70%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0) 40%), var(--bg-card);
}
.cta-eyebrow { justify-content: center; }
.cta-card h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); letter-spacing: -0.035em; margin-bottom: 12px; }
.cta-desc { max-width: 520px; margin: 0 auto 28px; font-size: 0.95rem; }
.cta-terminal { margin: 0 auto; max-width: 560px; text-align: left; }
.cta-links { display: flex; justify-content: center; gap: 22px; flex-wrap: wrap; margin-top: 26px; }

@media (max-width: 1024px) {
  .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 44px; }
  .hero-panel { max-width: 560px; }
  .features-grid { grid-template-columns: repeat(2, 1fr); }
  .workflow-grid { grid-template-columns: repeat(2, 1fr); row-gap: 28px; }
  .workflow-step:nth-child(2) { border-right: none; }
  .usecases-grid { grid-template-columns: repeat(2, 1fr); }
  .firewall-grid { grid-template-columns: 1fr; gap: 36px; }
}
@media (max-width: 768px) {
  .hero { padding: 56px 0 44px; }
  .hero-subtitle { font-size: 0.98rem; margin-bottom: 24px; }
  .terminal-body { flex-wrap: wrap; row-gap: 10px; }
  .terminal-body code { flex: 1 1 100%; order: 3; white-space: normal; font-size: 0.6rem; line-height: 1.7; }
  .cmd-main { display: block; }
  .cmd-tail { display: block; }
  .cmd-tail::before { content: '  '; white-space: pre; }
  .copy-btn { margin-left: auto; }
  .stats-grid { grid-template-columns: repeat(3, 1fr); }
  .stat-item { padding: 16px 12px; border-bottom: 1px solid var(--border-subtle); }
  .stat-item:first-child { padding-left: 12px; }
  .stat-item:nth-child(3n) { border-right: none; }
  .stat-number { font-size: 1.25rem; }
  .section { padding: 60px 0; }
  .section-head { flex-direction: column; align-items: flex-start; gap: 14px; margin-bottom: 28px; }
  .features-grid { grid-template-columns: 1fr; }
  .workflow-grid { grid-template-columns: 1fr; row-gap: 0; border-top: none; }
  .workflow-step { border-right: none; border-top: 1px solid var(--border-default); padding: 22px 0 !important; }
  .usecases-grid { grid-template-columns: 1fr; }
  .port-head, .port-row { grid-template-columns: 64px 1fr; gap: 10px; }
  .port-desc { grid-column: 2; font-size: 0.8rem; }
  .port-head span:last-child { display: none; }
  .cta-card { padding: 38px 18px 32px; }
  .stack-version { width: 100%; }
}
</style>
