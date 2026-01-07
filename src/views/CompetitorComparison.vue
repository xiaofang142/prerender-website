<script setup lang="ts">
import { ref } from 'vue'

const comparisonData = ref([
  {
    feature: '一体化解决方案',
    prerenderShield: '✅ 是',
    cloudflarePrerender: '❌ 否（需要多个服务组合）',
    rendertron: '❌ 否（仅预渲染）',
    leichiWaf: '❌ 否（仅安全防护）'
  },
  {
    feature: '企业级安全防护',
    prerenderShield: '✅ OWASP Top 10 全面防护',
    cloudflarePrerender: '✅ Cloudflare WAF',
    rendertron: '❌ 无',
    leichiWaf: '✅ 雷池 WAF'
  },
  {
    feature: '智能预渲染',
    prerenderShield: '✅ 基于 Headless Chromium',
    cloudflarePrerender: '✅ Prerender.io',
    rendertron: '✅ 基于 Headless Chromium',
    leichiWaf: '❌ 无'
  },
  {
    feature: '智能爬虫识别',
    prerenderShield: '✅ 基于 User-Agent 和行为模式',
    cloudflarePrerender: '✅ 基本识别',
    rendertron: '✅ 基本识别',
    leichiWaf: '❌ 无'
  },
  {
    feature: '多级缓存系统',
    prerenderShield: '✅ 内存 + Redis + 本地文件',
    cloudflarePrerender: '✅ Cloudflare CDN 缓存',
    rendertron: '✅ 基本缓存',
    leichiWaf: '❌ 无'
  },
  {
    feature: '开源自托管',
    prerenderShield: '✅ 完全开源，支持私有化部署',
    cloudflarePrerender: '❌ 闭源 SaaS',
    rendertron: '✅ 开源，但配置复杂',
    leichiWaf: '✅ 开源，但仅安全防护'
  },
  {
    feature: '成本结构',
    prerenderShield: '✅ 免费开源',
    cloudflarePrerender: '❌ 年费数千美元',
    rendertron: '✅ 免费开源，但需自行部署维护',
    leichiWaf: '✅ 开源免费，但需自行部署维护'
  },
  {
    feature: '配置复杂度',
    prerenderShield: '✅ 简单易用，统一配置',
    cloudflarePrerender: '❌ 复杂，需要多个服务配置',
    rendertron: '❌ 复杂，需要专业运维',
    leichiWaf: '❌ 复杂，需要专业运维'
  },
  {
    feature: '资源利用率',
    prerenderShield: '✅ 智能路由，按需渲染',
    cloudflarePrerender: '✅ 较好，但成本高',
    rendertron: '❌ 可能过度渲染，浪费资源',
    leichiWaf: '✅ 较好，但无预渲染'
  },
  {
    feature: '响应延迟',
    prerenderShield: '✅ 低延迟，本地部署',
    cloudflarePrerender: '✅ 较好，但依赖网络',
    rendertron: '❌ 可能较高，取决于部署',
    leichiWaf: '✅ 低延迟，本地部署'
  }
])

const coreAdvantages = ref([
  {
    title: '一体化设计',
    description: '将安全防护与预渲染功能深度集成，避免了多个服务组合的复杂性',
    icon: '🔄'
  },
  {
    title: '智能流量路由',
    description: '自动识别爬虫请求，按需渲染，提高资源利用率，降低成本',
    icon: '🤖'
  },
  {
    title: '开源自托管',
    description: '完全开源，支持私有化部署，数据完全自主可控，降低长期成本',
    icon: '🔓'
  },
  {
    title: '企业级安全',
    description: '全面防护 OWASP Top 10 威胁，提供实时威胁检测和详细审计日志',
    icon: '🛡️'
  },
  {
    title: '高性能渲染',
    description: '基于 Headless Chromium 的高性能渲染引擎，支持并发控制和实例池管理',
    icon: '⚡'
  },
  {
    title: '多级缓存优化',
    description: '内存缓存 + Redis 缓存 + 本地文件缓存，提供高效的缓存策略',
    icon: '💾'
  }
])

const scenarios = ref([
  {
    type: '适合使用 Prerender Shield 的场景',
    icon: '✅',
    items: [
      '前后端分离架构的企业级 Web 应用',
      '需要同时进行 SEO 优化和安全防护的网站',
      '对数据隐私要求高，需要私有化部署的场景',
      '希望降低运维成本，简化架构的团队',
      '需要高性能预渲染的大型网站'
    ]
  },
  {
    type: '适合其他解决方案的场景',
    icon: '🔄',
    items: [
      '仅需要简单预渲染的小型网站（Rendertron）',
      '仅需要安全防护的传统网站（雷池 WAF）',
      '不介意高成本且需要全球 CDN 的场景（Cloudflare WAF + Prerender.io）'
    ]
  }
])
</script>

<template>
  <div class="competitor-comparison">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">竞品对比</h1>
        <p class="page-subtitle">了解 Prerender Shield 与其他解决方案的优势对比</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            Prerender Shield 是一款创新的企业级 Web 应用中间件，将 OWASP Top 10 安全防护与智能渲染预热功能深度集成。
            与传统的多服务组合方案相比，Prerender Shield 提供了更简单、更高效、更经济的一体化解决方案。
          </p>
        </div>
      </div>
    </section>

    <!-- Comparison Table -->
    <section class="comparison-table-section">
      <div class="container">
        <h2 class="section-title gradient-text">功能对比表</h2>
        <div class="comparison-table-wrapper">
          <table class="comparison-table cyber-card">
            <thead>
              <tr>
                <th class="feature-header">功能特性</th>
                <th class="product-header prerender-shield">Prerender Shield</th>
                <th class="product-header cloudflare">Cloudflare WAF + Prerender.io</th>
                <th class="product-header rendertron">Rendertron</th>
                <th class="product-header leichi">雷池 WAF</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in comparisonData" :key="index" class="comparison-row">
                <td class="feature-cell">{{ item.feature }}</td>
                <td class="product-cell prerender-shield">{{ item.prerenderShield }}</td>
                <td class="product-cell cloudflare">{{ item.cloudflarePrerender }}</td>
                <td class="product-cell rendertron">{{ item.rendertron }}</td>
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
        <h2 class="section-title gradient-text">核心优势对比</h2>
        <div class="advantages-grid">
          <div v-for="(advantage, index) in coreAdvantages" :key="index" class="advantage-card cyber-card">
            <div class="advantage-icon">{{ advantage.icon }}</div>
            <h3 class="advantage-title">{{ advantage.title }}</h3>
            <p class="advantage-description">{{ advantage.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Cost Comparison -->
    <section class="cost-section">
      <div class="container">
        <h2 class="section-title gradient-text">成本对比</h2>
        <div class="cost-cards">
          <div class="cost-card cyber-card">
            <h3 class="cost-title">Prerender Shield</h3>
            <div class="cost-value gradient-text">免费开源</div>
            <div class="cost-details">
              <p>完全开源，支持私有化部署</p>
              <p>无订阅费用，仅需服务器成本</p>
              <p>适合长期使用，成本可控</p>
            </div>
          </div>
          <div class="cost-card cyber-card">
            <h3 class="cost-title">Cloudflare WAF + Prerender.io</h3>
            <div class="cost-value gradient-text">年费数千美元</div>
            <div class="cost-details">
              <p>Cloudflare Enterprise 套餐：$200+ 每月</p>
              <p>Prerender.io 企业版：$199+ 每月</p>
              <p>长期使用成本高昂</p>
            </div>
          </div>
          <div class="cost-card cyber-card">
            <h3 class="cost-title">Rendertron + 自建 WAF</h3>
            <div class="cost-value gradient-text">中等成本</div>
            <div class="cost-details">
              <p>Rendertron 开源免费</p>
              <p>需要自行部署和维护</p>
              <p>需要额外配置 WAF 服务</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Scenarios -->
    <section class="scenarios-section">
      <div class="container">
        <h2 class="section-title gradient-text">适用场景分析</h2>
        <div class="scenarios-grid">
          <div v-for="(scenario, index) in scenarios" :key="index" class="scenario-card cyber-card">
            <div class="scenario-header">
              <span class="scenario-icon">{{ scenario.icon }}</span>
              <h3 class="scenario-title">{{ scenario.type }}</h3>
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
          <h2 class="cta-title">为什么选择 Prerender Shield？</h2>
          <p class="cta-description">
            Prerender Shield 提供了一体化的解决方案，将企业级安全防护与智能预渲染功能深度集成，
            帮助您降低运维成本，提高 Web 应用的安全性和 SEO 表现。
          </p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              立即部署
            </router-link>
            <router-link to="https://gitee.com/xhpmayun/prerender-shield" target="_blank" class="cyber-button">
              查看源码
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
  color: var(--cyber-text-secondary);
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
  color: var(--cyber-text-secondary);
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
  color: var(--cyber-text-primary);
  position: sticky;
  top: 0;
  z-index: 10;
}

.feature-header {
  min-width: 200px;
  background: rgba(255, 0, 102, 0.1) !important;
  color: var(--cyber-accent) !important;
  font-weight: bold;
}

.product-header {
  min-width: 200px;
}

.product-header.prerender-shield {
  color: var(--cyber-primary);
  font-weight: bold;
}

.comparison-row:hover {
  background: rgba(0, 255, 136, 0.05);
}

.comparison-row:last-child td {
  border-bottom: none;
}

.product-cell.prerender-shield {
  color: var(--cyber-primary);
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
  box-shadow: 0 0 25px var(--cyber-primary);
}

.advantage-icon {
  font-size: 3rem;
  margin-bottom: 20px;
  color: var(--cyber-primary);
}

.advantage-title {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: var(--cyber-text-primary);
}

.advantage-description {
  color: var(--cyber-text-secondary);
  line-height: 1.6;
}

/* Cost Comparison */
.cost-section {
  padding: 60px 0;
}

.cost-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.cost-card {
  text-align: center;
  transition: all 0.3s ease;
}

.cost-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.cost-title {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: var(--cyber-text-primary);
}

.cost-value {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 20px;
}

.cost-details {
  color: var(--cyber-text-secondary);
  line-height: 1.6;
}

.cost-details p {
  margin-bottom: 10px;
}

.cost-details p:last-child {
  margin-bottom: 0;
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
  box-shadow: 0 0 25px var(--cyber-primary);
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
  color: var(--cyber-primary);
}

.scenario-title {
  font-size: 1.3rem;
  margin: 0;
  color: var(--cyber-text-primary);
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
  border-left: 3px solid var(--cyber-primary);
  transition: all 0.3s ease;
}

.scenario-item:hover {
  border-left-color: var(--cyber-accent);
  padding-left: 15px;
  transform: translateX(5px);
}

.scenario-bullet {
  color: var(--cyber-primary);
  font-weight: bold;
  margin-top: 5px;
}

.scenario-text {
  color: var(--cyber-text-secondary);
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  padding: 60px 0;
}

.cta-title {
  font-size: 2rem;
  margin-bottom: 20px;
  color: var(--cyber-text-primary);
  text-align: center;
}

.cta-description {
  font-size: 1.1rem;
  margin-bottom: 30px;
  color: var(--cyber-text-secondary);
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
  .cost-cards,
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
  
  .cost-value {
    font-size: 2rem;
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