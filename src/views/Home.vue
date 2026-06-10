<script setup lang="ts">
import { ref } from 'vue'

const stats = ref([
  { icon: '✅', number: '高', label: '渲染成功率' },
  { icon: '⚡', number: '快', label: '响应速度' },
  { icon: '🔄', number: '强', label: '并发能力' },
  { icon: '🛡️', number: '0', label: '已知安全漏洞' }
])

const features = ref([
  { icon: '🛡️', title: 'OWASP Top 10 防护', desc: 'SQL注入、XSS、CSRF等全面防护' },
  { icon: '🚀', title: '智能渲染预热', desc: 'Headless Chromium 引擎，自动缓存预热' },
  { icon: '🔄', title: '智能流量路由', desc: '自动识别爬虫，按需渲染' },
  { icon: '🔧', title: '开源自托管', desc: '私有化部署，数据完全自主可控' },
])

const cloudFirewallGuide = ref([
  { platform: '阿里云', desc: '登录ECS控制台 → 安全组 → 添加入方向规则', ports: '9597, 9598', link: 'https://help.aliyun.com/document_detail/25471.html' },
  { platform: '腾讯云', desc: '登录CVM控制台 → 安全组 → 添加入站规则', ports: '9597, 9598', link: 'https://cloud.tencent.com/document/product/213/39739' },
  { platform: 'AWS', desc: 'EC2控制台 → 安全组 → 添加入站规则', ports: '9597, 9598', link: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html' },
])

function copyCommand() {
  navigator.clipboard.writeText('curl -fsSL https://prerender.websitetool.cn/install.sh | bash').then(() => {
    alert('已复制安装命令！')
  })
}
</script>

<template>
  <div class="home">
    <!-- Hero: 大标题 + 一键安装命令 -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="gradient-text">Prerender Shield</span>
        </h1>
        <p class="hero-subtitle">企业级 WAF 防火墙 + 智能渲染预热 — 一体化 Web 中间件</p>

        <div class="install-box">
          <p class="install-label">🚀 一键安装</p>
          <div class="install-command">
            <code>curl -fsSL https://prerender.websitetool.cn/install.sh | bash</code>
            <button class="copy-btn" @click="copyCommand">复制</button>
          </div>
          <p class="install-hint">支持 Linux / macOS · 自动检测 Docker / 源码 / 二进制</p>
        </div>

        <div class="hero-actions">
          <router-link to="/installation" class="cyber-button">查看部署指南 →</router-link>
          <a href="#features" class="cyber-button secondary">功能介绍</a>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div v-for="s in stats" :key="s.label" class="stat-item">
            <div class="stat-number cyber-glow">{{ s.number }}</div>
            <div class="stat-label">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="features-section">
      <div class="container">
        <h2 class="section-title gradient-text">核心功能</h2>
        <div class="features-grid">
          <div v-for="(f, i) in features" :key="i" class="feature-card">
            <div class="feature-icon">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 安装后: 防火墙配置 -->
    <section class="firewall-section">
      <div class="container">
        <h2 class="section-title gradient-text">安装后配置 — 防火墙 / 安全组</h2>
        <p class="section-desc">安装完成后，需在服务器防火墙或云平台安全组中开放以下端口：</p>

        <div class="port-table">
          <div class="port-row header">
            <span>端口</span><span>服务</span><span>说明</span>
          </div>
          <div class="port-row">
            <span class="port-num">9597</span><span>管理控制台</span><span>Web 管理界面，浏览器访问</span>
          </div>
          <div class="port-row">
            <span class="port-num">9598</span><span>API 服务</span><span>后端 REST API</span>
          </div>
          <div class="port-row">
            <span class="port-num">6379</span><span>Redis</span><span>内网即可，无需对外开放</span>
          </div>
        </div>

        <h3 class="subsection-title">主流云平台安全组配置</h3>
        <div class="cloud-guides">
          <div v-for="g in cloudFirewallGuide" :key="g.platform" class="cloud-card">
            <h4>{{ g.platform }}</h4>
            <p>{{ g.desc }}</p>
            <p class="port-info">开放端口: <strong>{{ g.ports }}</strong></p>
            <a :href="g.link" target="_blank" class="doc-link">查看官方文档 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-card">
          <h2>立即开始使用</h2>
          <p>复制命令到服务器终端，一分钟完成部署</p>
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
  padding: 80px 20px; text-align: center;
}
.hero-title { font-size: 3.5rem; margin-bottom: 16px; }
.hero-subtitle { font-size: 1.3rem; color: var(--cyber-text-secondary); margin-bottom: 40px; }

.install-box {
  background: rgba(0, 255, 136, 0.08); border: 1px solid var(--cyber-primary);
  border-radius: 12px; padding: 24px; max-width: 700px; margin: 0 auto 32px;
}
.install-label { font-size: 0.9rem; color: var(--cyber-primary); margin-bottom: 12px; text-transform: uppercase; letter-spacing: 2px; }
.install-command {
  display: flex; align-items: center; gap: 12px;
  background: rgba(0,0,0,0.6); border-radius: 8px; padding: 14px 20px;
}
.install-command code {
  flex: 1; font-size: 0.95rem; color: var(--cyber-primary);
  font-family: 'Courier New', monospace; text-align: left;
}
.copy-btn {
  background: var(--cyber-primary); color: #000; border: none;
  padding: 6px 16px; border-radius: 4px; cursor: pointer; font-weight: bold;
  transition: all 0.3s;
}
.copy-btn:hover { box-shadow: 0 0 15px var(--cyber-primary); }
.install-hint { font-size: 0.85rem; color: var(--cyber-text-secondary); margin-top: 10px; }

.hero-actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

/* Stats */
.stats-section { padding: 60px 0; background: rgba(0,0,0,0.3); }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: center; }
.stat-number { font-size: 2.8rem; font-weight: bold; }

/* Features */
.features-section { padding: 80px 0; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; }
.feature-card {
  background: rgba(26,26,46,0.8); border: 1px solid rgba(0,255,136,0.2);
  border-radius: 8px; padding: 32px 24px; text-align: center; transition: all 0.3s;
}
.feature-card:hover { border-color: var(--cyber-primary); box-shadow: 0 0 20px rgba(0,255,136,0.3); transform: translateY(-4px); }
.feature-icon { font-size: 3rem; margin-bottom: 16px; }
.feature-card h3 { font-size: 1.2rem; margin-bottom: 10px; color: var(--cyber-text-primary); }
.feature-card p { font-size: 0.95rem; color: var(--cyber-text-secondary); line-height: 1.5; }

/* Firewall Guide */
.firewall-section { padding: 80px 0; background: rgba(0,0,0,0.2); }
.section-title { font-size: 2.2rem; text-align: center; margin-bottom: 16px; font-weight: bold; }
.section-desc { text-align: center; color: var(--cyber-text-secondary); margin-bottom: 40px; font-size: 1.1rem; }
.subsection-title { font-size: 1.4rem; margin: 48px 0 24px; color: var(--cyber-text-primary); }

.port-table { margin-bottom: 40px; }
.port-row { display: grid; grid-template-columns: 120px 1fr 2fr; gap: 16px; padding: 14px 20px; border-bottom: 1px solid rgba(0,255,136,0.15); }
.port-row.header { color: var(--cyber-primary); font-weight: bold; border-bottom: 2px solid var(--cyber-primary); }
.port-num { font-weight: bold; color: var(--cyber-primary); font-family: monospace; font-size: 1.1rem; }

.cloud-guides { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
.cloud-card {
  background: rgba(26,26,46,0.8); border: 1px solid rgba(0,255,136,0.2);
  border-radius: 8px; padding: 24px; transition: all 0.3s;
}
.cloud-card:hover { border-color: var(--cyber-primary); }
.cloud-card h4 { font-size: 1.2rem; margin-bottom: 12px; color: var(--cyber-primary); }
.cloud-card p { font-size: 0.95rem; color: var(--cyber-text-secondary); margin-bottom: 8px; line-height: 1.6; }
.port-info { margin-top: 12px; }
.doc-link { color: var(--cyber-accent); font-size: 0.9rem; display: inline-block; margin-top: 8px; }

/* CTA */
.cta-section { padding: 80px 0; text-align: center; }
.cta-card { max-width: 700px; margin: 0 auto; }
.cta-card h2 { font-size: 2rem; margin-bottom: 12px; }
.cta-card p { color: var(--cyber-text-secondary); margin-bottom: 24px; }
.install-command.large code { font-size: 1.05rem; }

@media (max-width: 768px) {
  .hero-title { font-size: 2.5rem; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .port-row { grid-template-columns: 1fr 1fr; font-size: 0.9rem; }
  .install-command { flex-direction: column; }
  .install-command code { text-align: center; }
}
</style>
