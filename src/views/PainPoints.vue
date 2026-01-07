<script setup lang="ts">
import { ref } from 'vue'

const painPoints = ref([
  {
    id: 1,
    title: '爬虫兼容性问题',
    icon: '🔍',
    problems: [
      '搜索引擎爬虫无法执行 JavaScript：传统搜索引擎爬虫难以解析动态生成的内容',
      '首屏加载延迟：SPA 应用需要先加载 JavaScript 再渲染内容，影响爬虫抓取效率',
      '内容索引不完整：动态路由和异步加载的内容可能无法被完整索引'
    ]
  },
  {
    id: 2,
    title: '安全防护缺失',
    icon: '🛡️',
    problems: [
      'API 暴露风险：前后端分离架构使得 API 接口直接暴露在外网',
      'OWASP Top 10 威胁：XSS、CSRF、SQL 注入等攻击面扩大',
      '缺乏统一防护：需要在多个层面配置安全策略，管理复杂'
    ]
  },
  {
    id: 3,
    title: '技术栈碎片化',
    icon: '🔄',
    problems: [
      '需要多个组件组合：WAF 防火墙 + 渲染预热服务 + 反向代理',
      '配置复杂分散：不同系统有不同的配置方式和监控界面',
      '运维成本高昂：需要维护多个服务的部署、监控和更新'
    ]
  },
  {
    id: 4,
    title: '成本与效率问题',
    icon: '💰',
    problems: [
      '商业服务费用高昂：Cloudflare WAF + Prerender.io 等组合年费可达数千美元',
      '资源利用不充分：单独部署的渲染服务可能对所有请求进行渲染，浪费计算资源',
      '响应延迟增加：多个中间件串联增加请求延迟'
    ]
  }
])

const solutionHighlights = ref([
  '一体化解决方案：安全防护 + SEO 优化，一套系统解决两个核心问题',
  '智能流量路由：自动识别爬虫请求，按需渲染，避免资源浪费',
  '开源自托管：完全开源，支持私有化部署，数据完全自主可控',
  '高性能渲染引擎：基于 Headless Chromium，确保渲染兼容性',
  '企业级安全防护：全面防护 OWASP Top 10 威胁'
])
</script>

<template>
  <div class="pain-points">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">行业痛点</h1>
        <p class="page-subtitle">深入分析前后端分离架构下的挑战与问题</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            在现代化的 Web 开发中，前后端分离架构（SPA - 单页应用）已成为主流，React、Vue、Angular 等框架带来了极佳的开发体验。然而，这种架构也带来了显著的 SEO 挑战和安全风险。
          </p>
          <p class="intro-text">
            Prerender Shield 正是为了解决这些问题而设计，它将企业级安全防护与智能渲染预热功能深度集成，为用户提供一站式的解决方案。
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
                  <span class="problem-bullet">▶</span>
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
        <h2 class="section-title gradient-text">Prerender Shield 解决方案</h2>
        <div class="cyber-card">
          <h3 class="solution-title">核心价值主张</h3>
          <div class="solution-highlights">
            <div v-for="(highlight, index) in solutionHighlights" :key="index" class="highlight-item">
              <span class="highlight-icon">✅</span>
              <span class="highlight-text">{{ highlight }}</span>
            </div>
          </div>
          <div class="solution-cta">
            <router-link to="/features" class="cyber-button">
              了解更多功能
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Comparison -->
    <section class="stats-comparison-section">
      <div class="container">
        <h2 class="section-title gradient-text">传统方案 vs Prerender Shield</h2>
        <div class="comparison-grid">
          <div class="comparison-item">
            <h3 class="comparison-title">传统方案</h3>
            <ul class="comparison-list">
              <li class="comparison-point negative">多个独立服务组合</li>
              <li class="comparison-point negative">配置复杂分散</li>
              <li class="comparison-point negative">高成本（年费数千美元）</li>
              <li class="comparison-point negative">资源利用率低</li>
              <li class="comparison-point negative">响应延迟高</li>
            </ul>
          </div>
          <div class="comparison-divider"></div>
          <div class="comparison-item">
            <h3 class="comparison-title">Prerender Shield</h3>
            <ul class="comparison-list">
              <li class="comparison-point positive">一体化解决方案</li>
              <li class="comparison-point positive">统一配置管理</li>
              <li class="comparison-point positive">开源免费</li>
              <li class="comparison-point positive">智能资源调度</li>
              <li class="comparison-point positive">低延迟响应</li>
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
  box-shadow: 0 0 25px var(--cyber-primary);
}

.pain-point-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.pain-point-icon {
  font-size: 2rem;
  color: var(--cyber-accent);
}

.pain-point-title {
  font-size: 1.5rem;
  margin: 0;
  color: var(--cyber-text-primary);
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
  border-left: 3px solid var(--cyber-accent);
  transition: all 0.3s ease;
}

.problem-item:hover {
  border-left-color: var(--cyber-primary);
  padding-left: 15px;
}

.problem-bullet {
  color: var(--cyber-accent);
  font-weight: bold;
  margin-top: 5px;
}

.problem-text {
  color: var(--cyber-text-secondary);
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
  color: var(--cyber-primary);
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
  background: rgba(0, 255, 136, 0.1);
  border: 1px solid rgba(0, 255, 136, 0.3);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.highlight-item:hover {
  background: rgba(0, 255, 136, 0.2);
  transform: translateX(5px);
}

.highlight-icon {
  color: var(--cyber-primary);
  font-weight: bold;
}

.highlight-text {
  color: var(--cyber-text-primary);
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
  border: var(--cyber-border);
  border-radius: 8px;
}

.comparison-title {
  font-size: 1.5rem;
  margin-bottom: 20px;
  text-align: center;
  color: var(--cyber-text-primary);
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
  color: var(--cyber-text-primary);
}

.comparison-point.positive {
  background: rgba(0, 255, 136, 0.1);
  border: 1px solid rgba(0, 255, 136, 0.3);
}

.comparison-point.negative {
  background: rgba(255, 0, 102, 0.1);
  border: 1px solid rgba(255, 0, 102, 0.3);
}

.comparison-point:hover {
  transform: translateX(5px);
}

.comparison-divider {
  background: linear-gradient(to bottom, transparent, var(--cyber-primary), transparent);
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
    background: linear-gradient(to right, transparent, var(--cyber-primary), transparent);
  }
}
</style>