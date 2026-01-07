<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  // 添加进入动画
  const elements = document.querySelectorAll('.animate-on-scroll')
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__fadeInUp')
      }
    })
  })
  
  elements.forEach(el => observer.observe(el))
})
</script>

<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title animate-on-scroll">
          Prerender Shield
          <span class="title-glow">🛡️</span>
        </h1>
        <p class="hero-subtitle animate-on-scroll">
          企业级 Web 应用中间件 - 一体化安全防护与 SEO 优化解决方案
        </p>
        <p class="hero-description animate-on-scroll">
          将 OWASP Top 10 安全防护与智能渲染预热功能深度集成，专为解决前后端分离架构下的 SEO 优化和安全防护痛点而设计。
        </p>
        <div class="hero-actions animate-on-scroll">
          <button class="cyber-button primary large">立即开始</button>
          <button class="cyber-button secondary large">查看文档</button>
        </div>
      </div>
      <div class="hero-visual">
        <div class="cyber-grid"></div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="container">
        <h2 class="section-title">核心特性</h2>
        <div class="features-grid">
          <div v-for="feature in features" :key="feature.title" class="feature-card cyber-card animate-on-scroll">
            <div class="feature-icon">{{ feature.icon }}</div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison Section -->
    <section class="comparison-section">
      <div class="container">
        <h2 class="section-title">市场对比优势</h2>
        <div class="comparison-table cyber-card animate-on-scroll">
          <table>
            <thead>
              <tr>
                <th>功能特性</th>
                <th>Prerender Shield</th>
                <th>传统方案组合</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in comparison" :key="item.feature">
                <td>{{ item.feature }}</td>
                <td class="advantage">{{ item.prerenderShield }}</td>
                <td class="disadvantage">{{ item.traditional }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
export default {
  data() {
    return {
      features: [
        {
          icon: '🔒',
          title: '企业级安全防护',
          description: '全面防护 OWASP Top 10 威胁，实时威胁检测与拦截'
        },
        {
          icon: '🚀',
          title: '智能渲染预热',
          description: '自动识别爬虫请求，高性能 Headless Chromium 渲染引擎'
        },
        {
          icon: '🔄',
          title: '智能流量路由',
          description: '按需渲染，避免资源浪费，支持多级缓存优化'
        },
        {
          icon: '📊',
          title: '现代化管理',
          description: '实时监控仪表板，可视化配置管理，详细审计日志'
        }
      ],
      comparison: [
        {
          feature: '一体化解决方案',
          prerenderShield: '✅ 一套系统解决',
          traditional: '❌ 需要多个组件组合'
        },
        {
          feature: '成本效益',
          prerenderShield: '💰 开源免费',
          traditional: '💸 年费数千美元'
        },
        {
          feature: '部署复杂度',
          prerenderShield: '⚡ 一键部署',
          traditional: '🔧 配置复杂分散'
        },
        {
          feature: '数据安全',
          prerenderShield: '🔐 私有化部署',
          traditional: '🌐 依赖第三方服务'
        }
      ]
    }
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
}

.hero-section {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
}

.hero-content {
  flex: 1;
  max-width: 600px;
}

.hero-title {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, var(--cyber-primary), var(--cyber-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.title-glow {
  text-shadow: 0 0 30px var(--cyber-primary);
}

.hero-subtitle {
  font-size: 1.5rem;
  color: var(--cyber-text-secondary);
  margin-bottom: 1rem;
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
}

.cyber-button.large {
  padding: 1rem 2rem;
  font-size: 1.1rem;
}

.cyber-button.secondary {
  background: transparent;
  border: 2px solid var(--cyber-primary);
  color: var(--cyber-primary);
}

.hero-visual {
  flex: 1;
  position: relative;
  height: 400px;
}

.cyber-grid {
  width: 100%;
  height: 100%;
  background: 
    linear-gradient(90deg, transparent 79px, rgba(0, 255, 136, 0.1) 81px, transparent 82px),
    linear-gradient(transparent 79px, rgba(0, 255, 136, 0.1) 81px, transparent 82px);
  background-size: 82px 82px;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% { background-position: 0 0; }
  100% { background-position: 82px 82px; }
}

.features-section {
  padding: 4rem 2rem;
  background: rgba(5, 5, 8, 0.5);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  background: linear-gradient(45deg, var(--cyber-primary), var(--cyber-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.feature-card {
  text-align: center;