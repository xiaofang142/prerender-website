<script setup lang="ts">
import { ref } from 'vue'

const stats = ref([
  { number: '99.9%', label: '渲染成功率' },
  { number: '50ms', label: '平均响应时间' },
  { number: '10K+', label: '并发处理能力' },
  { number: '0', label: '安全漏洞' }
])

const coreAdvantages = ref([
  { icon: '🛡️', title: '企业级安全防护', description: '全面防护 OWASP Top 10 威胁，实时威胁检测与拦截' },
  { icon: '🚀', title: '智能渲染预热', description: '基于 Headless Chromium 的高性能渲染引擎，智能缓存策略' },
  { icon: '🔄', title: '智能流量路由', description: '自动识别爬虫请求，按需渲染，避免资源浪费' },
  { icon: '🔧', title: '开源自托管', description: '完全开源，支持私有化部署，数据完全自主可控' }
])

const keyFeatures = ref([
  { title: 'OWASP Top 10 防护', description: '全面防护注入攻击、XSS、CSRF 等常见 Web 安全威胁' },
  { title: '爬虫智能识别', description: '基于 User-Agent 和行为模式的智能爬虫识别' },
  { title: '多级缓存优化', description: '内存缓存 + Redis 缓存，支持分布式部署' },
  { title: '自定义规则引擎', description: '支持基于正则表达式的自定义防护规则' },
  { title: '实时威胁检测', description: '毫秒级响应，自动拦截恶意请求' },
  { title: '详细审计日志', description: '完整记录所有安全事件，支持溯源分析' }
])
</script>

<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="gradient-text">Prerender Shield</span>
          <br>
          <span class="hero-subtitle">企业级 Web 应用中间件</span>
        </h1>
        <p class="hero-description">
          一体化解决方案：安全防护 + SEO 优化，专为解决前后端分离架构下的痛点而设计
        </p>
        <div class="hero-actions">
          <router-link to="/installation" class="cyber-button">
            立即开始
          </router-link>
          <router-link to="/features" class="cyber-button">
            了解更多
          </router-link>
        </div>
      </div>
      <div class="hero-visual">
        <div class="cyber-cube"></div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div v-for="stat in stats" :key="stat.label" class="stat-item">
            <div class="stat-number cyber-glow">{{ stat.number }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Advantages -->
    <section class="advantages-section">
      <div class="container">
        <h2 class="section-title gradient-text">核心优势</h2>
        <div class="advantages-grid">
          <div v-for="(advantage, index) in coreAdvantages" :key="index" class="advantage-card cyber-card">
            <div class="advantage-icon">{{ advantage.icon }}</div>
            <h3 class="advantage-title">{{ advantage.title }}</h3>
            <p class="advantage-description">{{ advantage.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Features -->
    <section class="features-section">
      <div class="container">
        <h2 class="section-title gradient-text">功能特性</h2>
        <div class="features-grid">
          <div v-for="(feature, index) in keyFeatures" :key="index" class="feature-item">
            <div class="feature-icon">▶</div>
            <div class="feature-content">
              <h4 class="feature-title">{{ feature.title }}</h4>
              <p class="feature-description">{{ feature.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="tech-stack-section">
      <div class="container">
        <h2 class="section-title gradient-text">技术栈</h2>
        <div class="tech-stack-grid">
          <div class="tech-item cyber-card">
            <h3 class="tech-title">后端</h3>
            <p class="tech-description">Go 1.20+（高性能、高并发、内存安全）</p>
          </div>
          <div class="tech-item cyber-card">
            <h3 class="tech-title">前端</h3>
            <p class="tech-description">React 18 + TypeScript + Ant Design</p>
          </div>
          <div class="tech-item cyber-card">
            <h3 class="tech-title">渲染引擎</h3>
            <p class="tech-description">Headless Chromium + Puppeteer</p>
          </div>
          <div class="tech-item cyber-card">
            <h3 class="tech-title">缓存系统</h3>
            <p class="tech-description">Redis（高性能内存数据库）</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content cyber-card">
          <h2 class="cta-title">准备好提升你的 Web 应用安全性和 SEO 了吗？</h2>
          <p class="cta-description">立即开始使用 Prerender Shield，体验一体化的安全防护与 SEO 优化解决方案</p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              快速开始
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
.home {
  padding-top: 0;
}

/* Hero Section */
.hero {
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
}

.hero-content {
  max-width: 800px;
}

.hero-title {
  font-size: 3.5rem;
  margin-bottom: 20px;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: var(--cyber-text-secondary);
}

.hero-description {
  font-size: 1.2rem;
  margin-bottom: 30px;
  color: var(--cyber-text-secondary);
  max-width: 100%;
}

.hero-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-visual {
  margin-top: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.cyber-cube {
  width: 250px;
  height: 250px;
  background: conic-gradient(from 45deg, var(--cyber-primary), var(--cyber-secondary), var(--cyber-accent), var(--cyber-primary));
  border-radius: 20px;
  animation: rotate 10s linear infinite;
  position: relative;
  box-shadow: 0 0 50px rgba(0, 255, 136, 0.3);
}

.cyber-cube::before {
  content: '';
  position: absolute;
  inset: 10px;
  background: var(--cyber-bg-dark);
  border-radius: 15px;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Stats Section */
.stats-section {
  padding: 80px 0;
  background: rgba(0, 0, 0, 0.3);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-label {
  color: var(--cyber-text-secondary);
  font-size: 1.1em;
}

/* Section Titles */
.section-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 40px;
  font-weight: bold;
}

/* Advantages Section */
.advantages-section {
  padding: 80px 0;
}

.advantages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.advantage-card {
  text-align: center;
}

.advantage-icon {
  font-size: 3rem;
  margin-bottom: 20px;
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

/* Features Section */
.features-section {
  padding: 80px 0;
  background: rgba(0, 0, 0, 0.2);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 20px;
  background: rgba(26, 26, 46, 0.5);
  border: 1px solid rgba(0, 255, 136, 0.2);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.feature-item:hover {
  border-color: var(--cyber-primary);
  box-shadow: 0 0 15px rgba(0, 255, 136, 0.3);
  transform: translateY(-2px);
}

.feature-icon {
  color: var(--cyber-primary);
  font-size: 1.5rem;
  margin-top: 5px;
}

.feature-title {
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: var(--cyber-text-primary);
}

.feature-description {
  color: var(--cyber-text-secondary);
  line-height: 1.5;
}

/* Tech Stack Section */
.tech-stack-section {
  padding: 80px 0;
}

.tech-stack-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.tech-item {
  text-align: center;
}

.tech-title {
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: var(--cyber-primary);
}

.tech-description {
  color: var(--cyber-text-secondary);
  line-height: 1.6;
}

/* CTA Section */
.cta-section {
  padding: 80px 0;
  background: rgba(0, 0, 0, 0.3);
}

.cta-content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.cta-title {
  font-size: 2rem;
  margin-bottom: 20px;
  color: var(--cyber-text-primary);
}

.cta-description {
  font-size: 1.1rem;
  margin-bottom: 30px;
  color: var(--cyber-text-secondary);
  line-height: 1.6;
}

.cta-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding: 40px 20px;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-visual {
    margin-top: 40px;
  }
  
  .cyber-cube {
    width: 250px;
    height: 250px;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .advantages-grid {
    grid-template-columns: 1fr;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .tech-stack-grid {
    grid-template-columns: 1fr;
  }
  
  .hero-actions,
  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>