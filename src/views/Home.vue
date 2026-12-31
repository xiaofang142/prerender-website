<script setup lang="ts">
import { ref } from 'vue'

const stats = ref([
  { icon: '🛡️', number: '15', key: 'wafDetectors' },
  { icon: '🧩', number: '17', key: 'consolePages' },
  { icon: '🔔', number: '6', key: 'alertChannels' },
  { icon: '🤖', number: '8', key: 'aiCrawlers' },
  { icon: '🌐', number: '4', key: 'languages' },
  { icon: '📦', number: 'v3.1.0', key: 'currentVersion' },
])

const features = ref([
  { icon: '🛡️', id: 'waf' },
  { icon: '🚀', id: 'prerender' },
  { icon: '🔄', id: 'routing' },
  { icon: '📜', id: 'auditLog' },
  { icon: '🔒', id: 'configEncryption' },
  { icon: '🌐', id: 'ssl' },
  { icon: '🤖', id: 'aeo' },
  { icon: '📊', id: 'seo' },
  { icon: '🔧', id: 'selfHosted' },
])

const useCases = ref([
  { icon: '🏢', id: 'enterprise' },
  { icon: '🛒', id: 'ecommerce' },
  { icon: '☁️', id: 'saas' },
  { icon: '📰', id: 'cms' },
])

const techStack = ref([
  { name: 'Go 1.25', color: '#00ADD8' },
  { name: 'React 18 + TS', color: '#61DAFB' },
  { name: 'Chromium', color: '#4285F4' },
  { name: 'Redis', color: '#DC382D' },
  { name: 'Docker', color: '#2496ED' },
  { name: 'K8s', color: '#326CE5' },
  { name: 'Prometheus', color: '#E6522C' },
])

const cloudFirewallGuide = ref([
  { platform: 'aliyun', ports: '9597, 9598', link: 'https://help.aliyun.com/document_detail/25471.html' },
  { platform: 'tencent', ports: '9597, 9598', link: 'https://cloud.tencent.com/document/product/213/39739' },
  { platform: 'aws', ports: '9597, 9598', link: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html' },
])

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
    <!-- Hero: 大标题 + 一键安装命令 -->
    <section class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-content">
        <p class="hero-badge">{{ $t('home.hero.badge') }}</p>
        <h1 class="hero-title">
          <span class="gradient-text">Prerender Shield</span>
        </h1>
        <p class="hero-subtitle">{{ $t('home.hero.subtitle') }}</p>

        <div class="install-box">
          <p class="install-label">{{ $t('home.hero.installLabel') }}</p>
          <div class="install-command">
            <code>curl -fsSL https://prerender.websitetool.cn/install.sh | bash</code>
            <button class="copy-btn" :class="{ done: copied }" @click="copyCommand">{{ copied ? $t('home.hero.copied') : $t('home.hero.copy') }}</button>
          </div>
          <p class="install-hint">{{ $t('home.hero.installHint') }}</p>
        </div>

        <div class="hero-actions">
          <router-link to="/installation" class="cyber-button primary">{{ $t('home.hero.deployGuide') }}</router-link>
          <a href="https://github.com/xiaofang142/PrerenderShield" target="_blank" rel="noopener" class="cyber-button secondary">{{ $t('home.hero.github') }}</a>
          <router-link to="/changelog" class="cyber-button secondary">{{ $t('home.hero.changelog') }}</router-link>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div v-for="s in stats" :key="s.key" class="stat-item">
            <div class="stat-number cyber-glow">{{ s.number }}</div>
            <div class="stat-label">{{ $t(`home.stats.${s.key}`) }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="features-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('home.featuresSection.title') }}</h2>
        <p class="section-desc">
          <router-link to="/features" class="features-more-link">{{ $t('home.hero.featuresAnchor') }} →</router-link>
        </p>
        <div class="features-grid">
          <div v-for="(f, i) in features" :key="i" class="feature-card">
            <div class="feature-icon">{{ f.icon }}</div>
            <h3>{{ $t(`home.features.${f.id}.title`) }}</h3>
            <p>{{ $t(`home.features.${f.id}.desc`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 适用场景 -->
    <section class="usecases-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('home.useCasesSection.title') }}</h2>
        <p class="section-desc">{{ $t('home.useCasesSection.desc') }}</p>
        <div class="usecases-grid">
          <div v-for="(uc, i) in useCases" :key="i" class="usecase-card">
            <div class="usecase-icon">{{ uc.icon }}</div>
            <h3>{{ $t(`home.useCases.${uc.id}.title`) }}</h3>
            <p>{{ $t(`home.useCases.${uc.id}.desc`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 技术栈 -->
    <section class="techstack-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('home.techStackSection.title') }}</h2>
        <p class="section-desc">{{ $t('home.techStackSection.desc') }}</p>
        <div class="tech-badges">
          <span v-for="tech in techStack" :key="tech.name" class="tech-badge" :style="{ borderColor: tech.color, color: tech.color }">
            {{ tech.name }}
          </span>
        </div>
        <div class="version-info">
          {{ $t('home.techStackSection.versionInfo') }}
        </div>
      </div>
    </section>

    <!-- 安装后: 防火墙配置 -->
    <section class="firewall-section">
      <div class="container">
        <h2 class="section-title gradient-text">{{ $t('home.firewall.title') }}</h2>
        <p class="section-desc">{{ $t('home.firewall.desc') }}</p>

        <div class="port-table">
          <div class="port-row header">
            <span>{{ $t('home.firewall.table.port') }}</span><span>{{ $t('home.firewall.table.service') }}</span><span>{{ $t('home.firewall.table.description') }}</span>
          </div>
          <div class="port-row">
            <span class="port-num">9597</span><span>{{ $t('home.firewall.table.consoleService') }}</span><span>{{ $t('home.firewall.table.consoleDesc') }}</span>
          </div>
          <div class="port-row">
            <span class="port-num">9598</span><span>{{ $t('home.firewall.table.apiService') }}</span><span>{{ $t('home.firewall.table.apiDesc') }}</span>
          </div>
          <div class="port-row">
            <span class="port-num">6379</span><span>{{ $t('home.firewall.table.redisService') }}</span><span>{{ $t('home.firewall.table.redisDesc') }}</span>
          </div>
        </div>

        <h3 class="subsection-title">{{ $t('home.firewall.cloudTitle') }}</h3>
        <div class="cloud-guides">
          <div v-for="g in cloudFirewallGuide" :key="g.platform" class="cloud-card">
            <h4>{{ $t(`home.firewall.clouds.${g.platform}.platform`) }}</h4>
            <p>{{ $t(`home.firewall.clouds.${g.platform}.desc`) }}</p>
            <p class="port-info">{{ $t('home.firewall.openPorts') }} <strong>{{ g.ports }}</strong></p>
            <a :href="g.link" target="_blank" class="doc-link">{{ $t('home.firewall.viewDocs') }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-card">
          <h2>{{ $t('home.cta.title') }}</h2>
          <p>{{ $t('home.cta.desc') }}</p>
          <div class="install-command large">
            <code>curl -fsSL https://prerender.websitetool.cn/install.sh | bash</code>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  min-height: 70vh; display: flex; align-items: center; justify-content: center;
  padding: 80px 20px; text-align: center; position: relative; overflow: hidden;
}
.hero-glow {
  position: absolute; inset: 0; pointer-events: none;
  background:
    radial-gradient(ellipse 60% 50% at 50% 0%, rgba(0, 255, 200, 0.08), transparent 70%),
    radial-gradient(ellipse 40% 40% at 80% 30%, rgba(60, 130, 246, 0.06), transparent 70%);
}
.hero-content { position: relative; }
.hero-badge {
  display: inline-block; font-size: 0.8rem; color: var(--accent);
  border: 1px solid var(--accent-dim); border-radius: 999px;
  padding: 4px 16px; margin-bottom: 20px; letter-spacing: 1px;
  background: rgba(0, 255, 200, 0.05);
}
.hero-title { font-size: 3.5rem; margin-bottom: 16px; }
.hero-subtitle { font-size: 1.3rem; color: var(--text-secondary); margin-bottom: 40px; }

.install-box {
  background: rgba(0, 255, 136, 0.08); border: 1px solid var(--accent);
  border-radius: 12px; padding: 24px; max-width: 700px; margin: 0 auto 32px;
}
.install-label { font-size: 0.9rem; color: var(--accent); margin-bottom: 12px; text-transform: uppercase; letter-spacing: 2px; }
.install-command {
  display: flex; align-items: center; gap: 12px;
  background: rgba(0,0,0,0.6); border-radius: 8px; padding: 14px 20px;
}
.install-command code {
  flex: 1; min-width: 0; font-size: 0.85rem; color: var(--accent);
  font-family: var(--font-mono); text-align: left; word-break: break-all;
}
.copy-btn {
  background: var(--accent); color: #04121a; border: none;
  padding: 6px 16px; border-radius: 4px; cursor: pointer; font-weight: bold;
  transition: all 0.3s; white-space: nowrap;
}
.copy-btn:hover { box-shadow: 0 0 15px var(--accent-dim); }
.copy-btn.done { background: var(--accent-green, #35c98e); }
.install-hint { font-size: 0.85rem; color: var(--text-secondary); margin-top: 10px; }

.hero-actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

/* Stats */
.stats-section { padding: 60px 0; background: rgba(0,0,0,0.3); }
.stats-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 20px; text-align: center; }
.stat-number { font-size: 2.4rem; font-weight: bold; font-family: var(--font-mono); color: var(--accent); }
.stat-label { font-size: 0.85rem; color: var(--text-secondary); margin-top: 4px; }

/* Features */
.features-section { padding: 80px 0; }
.features-more-link { color: var(--accent); text-decoration: none; font-size: 0.95rem; }
.features-more-link:hover { text-decoration: underline; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; }
.feature-card {
  background: rgba(26,26,46,0.8); border: 1px solid rgba(0,255,136,0.2);
  border-radius: 8px; padding: 32px 24px; text-align: center; transition: all 0.3s;
}
.feature-card:hover { border-color: var(--accent); box-shadow: 0 0 20px rgba(0,255,136,0.3); transform: translateY(-4px); }
.feature-icon { font-size: 3rem; margin-bottom: 16px; }
.feature-card h3 { font-size: 1.2rem; margin-bottom: 10px; color: var(--text-primary); }
.feature-card p { font-size: 0.95rem; color: var(--text-secondary); line-height: 1.5; }

/* Use Cases */
.usecases-section { padding: 80px 0; background: rgba(0,0,0,0.2); }
.usecases-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; }
.usecase-card {
  background: rgba(26,26,46,0.8); border: 1px solid rgba(0,255,136,0.2);
  border-radius: 8px; padding: 32px 24px; text-align: center; transition: all 0.3s;
}
.usecase-card:hover { border-color: var(--accent); box-shadow: 0 0 20px rgba(0,255,136,0.3); transform: translateY(-4px); }
.usecase-icon { font-size: 3rem; margin-bottom: 16px; }
.usecase-card h3 { font-size: 1.2rem; margin-bottom: 10px; color: var(--text-primary); }
.usecase-card p { font-size: 0.95rem; color: var(--text-secondary); line-height: 1.5; }

/* Tech Stack */
.techstack-section { padding: 80px 0; }
.tech-badges { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; margin-bottom: 32px; }
.tech-badge {
  display: inline-block; padding: 8px 20px; border-radius: 20px;
  font-size: 0.95rem; font-weight: 600; letter-spacing: 0.5px;
  border: 2px solid; background: rgba(0,0,0,0.3); transition: all 0.3s;
}
.tech-badge:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
.version-info {
  text-align: center; font-size: 0.95rem; color: var(--text-secondary);
  padding: 16px; border-top: 1px solid rgba(0,255,136,0.15); margin-top: 16px;
}

/* Firewall Guide */
.firewall-section { padding: 80px 0; background: rgba(0,0,0,0.2); }
.section-title { font-size: 2.2rem; text-align: center; margin-bottom: 16px; font-weight: bold; }
.section-desc { text-align: center; color: var(--text-secondary); margin-bottom: 40px; font-size: 1.1rem; }
.subsection-title { font-size: 1.4rem; margin: 48px 0 24px; color: var(--text-primary); }

.port-table { margin-bottom: 40px; }
.port-row { display: grid; grid-template-columns: 120px 1fr 2fr; gap: 16px; padding: 14px 20px; border-bottom: 1px solid rgba(0,255,136,0.15); }
.port-row.header { color: var(--accent); font-weight: bold; border-bottom: 2px solid var(--accent); }
.port-num { font-weight: bold; color: var(--accent); font-family: monospace; font-size: 1.1rem; }

.cloud-guides { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
.cloud-card {
  background: rgba(26,26,46,0.8); border: 1px solid rgba(0,255,136,0.2);
  border-radius: 8px; padding: 24px; transition: all 0.3s;
}
.cloud-card:hover { border-color: var(--accent); }
.cloud-card h4 { font-size: 1.2rem; margin-bottom: 12px; color: var(--accent); }
.cloud-card p { font-size: 0.95rem; color: var(--text-secondary); margin-bottom: 8px; line-height: 1.6; }
.port-info { margin-top: 12px; }
.doc-link { color: var(--accent-red); font-size: 0.9rem; display: inline-block; margin-top: 8px; }

/* CTA */
.cta-section { padding: 80px 0; text-align: center; }
.cta-card {
  max-width: 700px; margin: 0 auto; padding: 48px 32px;
  background: rgba(26,26,46,0.8); border: 1px solid var(--accent-dim);
  border-radius: 16px; box-shadow: 0 0 60px rgba(0, 255, 200, 0.06);
}
.cta-card h2 { font-size: 2rem; margin-bottom: 12px; }
.cta-card p { color: var(--text-secondary); margin-bottom: 24px; }
.install-command.large code { font-size: 1.05rem; }

@media (max-width: 768px) {
  .hero-title { font-size: 2.5rem; }
  .stats-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .stat-number { font-size: 1.6rem; }
  .port-row { grid-template-columns: 1fr 1fr; font-size: 0.9rem; }
  .install-command { flex-direction: column; }
  .install-command code { text-align: center; }
}
</style>
