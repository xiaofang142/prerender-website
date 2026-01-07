<script setup lang="ts">
import { ref } from 'vue'

const securityFeatures = ref([
  {
    title: 'OWASP Top 10 全面防护',
    icon: '🛡️',
    description: '全面防护注入攻击、XSS、CSRF、不安全反序列化等常见 Web 安全威胁',
    details: [
      '注入攻击防护：SQL 注入、NoSQL 注入、命令注入检测与拦截',
      '跨站脚本防护：存储型 XSS、反射型 XSS、DOM XSS 检测与拦截',
      '跨站请求伪造防护：CSRF 令牌验证、Origin 检查',
      '不安全反序列化防护：类型安全检查、序列化白名单'
    ]
  },
  {
    title: '实时威胁检测',
    icon: '⚡',
    description: '毫秒级响应，自动拦截恶意请求，保护您的 Web 应用安全',
    details: [
      '实时监控：持续监控所有 HTTP 请求',
      '智能分析：基于规则和行为模式的威胁检测',
      '自动拦截：发现威胁立即拦截，保护应用安全',
      '告警通知：支持多种告警方式，及时通知安全事件'
    ]
  },
  {
    title: '自定义规则引擎',
    icon: '🔧',
    description: '支持基于正则表达式的自定义防护规则，满足您的个性化安全需求',
    details: [
      '灵活配置：支持多种规则类型和匹配模式',
      '规则优先级：支持设置规则优先级，精细控制防护策略',
      '实时生效：规则修改后立即生效，无需重启服务',
      '规则测试：提供规则测试工具，确保规则正确性'
    ]
  },
  {
    title: '详细审计日志',
    icon: '📋',
    description: '完整记录所有安全事件，支持溯源分析，满足合规需求',
    details: [
      '全量日志：记录所有请求和安全事件',
      '详细信息：包含请求来源、时间、类型、结果等完整信息',
      '日志查询：支持多维度查询和筛选',
      '日志导出：支持多种格式日志导出，方便分析和归档'
    ]
  }
])

const renderingFeatures = ref([
  {
    title: '智能预渲染',
    icon: '🎨',
    description: '基于 Headless Chromium 的高性能渲染引擎，确保渲染兼容性和速度',
    details: [
      '标准浏览器渲染：使用真实 Chromium 引擎，确保渲染结果与浏览器一致',
      '高性能：支持并发渲染，处理大量请求',
      '智能等待：等待页面完全渲染，包括异步数据加载',
      '资源优化：自动优化渲染结果，减小响应体积'
    ]
  },
  {
    title: '爬虫智能识别',
    icon: '🤖',
    description: '基于 User-Agent 和行为模式智能识别爬虫请求，提高资源利用率',
    details: [
      '爬虫数据库：内置常见搜索引擎爬虫 User-Agent 库',
      '行为分析：基于请求频率、路径模式的智能识别',
      '自定义规则：支持添加自定义爬虫识别规则',
      '白名单机制：支持设置爬虫白名单，精确控制渲染策略'
    ]
  },
  {
    title: '多级缓存优化',
    icon: '💾',
    description: '内存缓存 + Redis 缓存 + 本地文件缓存，提供高效的缓存策略',
    details: [
      '内存缓存：最快的缓存层，用于存储热点数据',
      'Redis 缓存：分布式缓存，支持集群部署，适合大规模应用',
      '本地文件缓存：持久化缓存，用于存储冷数据',
      '智能失效：基于内容哈希的缓存失效策略，确保缓存一致性'
    ]
  },
  {
    title: '预热机制',
    icon: '🔥',
    description: '支持 sitemap 解析和定时批量预热，提高爬虫抓取效率',
    details: [
      'Sitemap 解析：自动解析 sitemap.xml，批量预热页面',
      '定时任务：支持设置定时预热任务，自动更新缓存',
      '手动触发：支持手动触发预热，灵活控制',
      '并行预热：支持并行预热，提高预热效率'
    ]
  }
])

const otherFeatures = ref([
  {
    title: '智能流量路由',
    icon: '🔀',
    description: '根据请求类型自动路由，爬虫请求渲染处理，普通请求直接转发',
    details: [
      '自动分类：自动识别爬虫请求和普通用户请求',
      '智能路由：根据请求类型选择不同的处理方式',
      '负载均衡：支持多后端服务负载均衡',
      '健康检查：自动检测后端服务健康状态，确保服务可用性'
    ]
  },
  {
    title: '开源自托管',
    icon: '🔓',
    description: '完全开源，支持私有化部署，数据完全自主可控',
    details: [
      'MIT 许可证：完全开源，可自由修改和分发',
      '私有化部署：支持本地部署，数据不离开您的服务器',
      '自定义开发：提供完整的 API 和扩展接口，支持自定义开发',
      '社区支持：活跃的开源社区，持续更新和改进'
    ]
  },
  {
    title: '高性能架构',
    icon: '🚀',
    description: '基于 Go 语言开发，高性能、高并发、低内存消耗',
    details: [
      'Go 语言优势：高性能、高并发、内存安全',
      '异步处理：支持异步请求处理，提高并发能力',
      '资源池管理：Chromium 实例池管理，降低资源消耗',
      '优化算法：智能调度和优化算法，提高系统性能'
    ]
  },
  {
    title: '易于配置和管理',
    icon: '⚙️',
    description: '简单易用的配置界面，支持多种配置方式，降低运维成本',
    details: [
      'Web 管理界面：直观的 Web 界面，方便配置和管理',
      '配置文件：支持 YAML/JSON 配置文件，便于自动化部署',
      'API 接口：提供完整的 API 接口，支持自动化管理',
      '监控面板：实时监控系统状态和性能指标'
    ]
  }
])
</script>

<template>
  <div class="features-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">功能特性</h1>
        <p class="page-subtitle">深入了解 Prerender Shield 的强大功能</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            Prerender Shield 是一款集企业级安全防护与智能预渲染功能于一体的 Web 应用中间件。
            它采用先进的技术架构，为您的 Web 应用提供全方位的保护和优化。
          </p>
          <p class="intro-text">
            下面我们详细介绍 Prerender Shield 的核心功能，包括安全防护、智能预渲染、
            多级缓存优化、智能流量路由等。
          </p>
        </div>
      </div>
    </section>

    <!-- Security Features -->
    <section class="security-features-section">
      <div class="container">
        <h2 class="section-title gradient-text">企业级安全防护</h2>
        <div class="features-grid">
          <div v-for="(feature, index) in securityFeatures" :key="index" class="feature-card cyber-card">
            <div class="feature-header">
              <div class="feature-icon">{{ feature.icon }}</div>
              <h3 class="feature-title">{{ feature.title }}</h3>
            </div>
            <p class="feature-description">{{ feature.description }}</p>
            <ul class="feature-details">
              <li v-for="(detail, detailIndex) in feature.details" :key="detailIndex" class="feature-detail-item">
                <span class="detail-bullet">▶</span>
                <span class="detail-text">{{ detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Rendering Features -->
    <section class="rendering-features-section">
      <div class="container">
        <h2 class="section-title gradient-text">智能预渲染</h2>
        <div class="features-grid">
          <div v-for="(feature, index) in renderingFeatures" :key="index" class="feature-card cyber-card">
            <div class="feature-header">
              <div class="feature-icon">{{ feature.icon }}</div>
              <h3 class="feature-title">{{ feature.title }}</h3>
            </div>
            <p class="feature-description">{{ feature.description }}</p>
            <ul class="feature-details">
              <li v-for="(detail, detailIndex) in feature.details" :key="detailIndex" class="feature-detail-item">
                <span class="detail-bullet">▶</span>
                <span class="detail-text">{{ detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Other Features -->
    <section class="other-features-section">
      <div class="container">
        <h2 class="section-title gradient-text">其他核心功能</h2>
        <div class="features-grid">
          <div v-for="(feature, index) in otherFeatures" :key="index" class="feature-card cyber-card">
            <div class="feature-header">
              <div class="feature-icon">{{ feature.icon }}</div>
              <h3 class="feature-title">{{ feature.title }}</h3>
            </div>
            <p class="feature-description">{{ feature.description }}</p>
            <ul class="feature-details">
              <li v-for="(detail, detailIndex) in feature.details" :key="detailIndex" class="feature-detail-item">
                <span class="detail-bullet">▶</span>
                <span class="detail-text">{{ detail }}</span>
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
          <h2 class="cta-title">体验 Prerender Shield 的强大功能</h2>
          <p class="cta-description">
            立即部署 Prerender Shield，为您的 Web 应用提供企业级安全防护和 SEO 优化。
          </p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              开始安装
            </router-link>
            <router-link to="/tech-doc" class="cyber-button">
              查看技术文档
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
  margin-bottom: 20px;
}

.intro-text:last-child {
  margin-bottom: 0;
}

/* Features Sections */
.security-features-section,
.rendering-features-section,
.other-features-section {
  padding: 60px 0;
}

.security-features-section,
.other-features-section {
  background: rgba(0, 0, 0, 0.2);
}

.section-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 40px;
  font-weight: bold;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.feature-card {
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.feature-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(0, 255, 136, 0.2);
}

.feature-icon {
  font-size: 2.5rem;
  color: var(--cyber-primary);
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 50%;
}

.feature-title {
  font-size: 1.4rem;
  margin: 0;
  color: var(--cyber-text-primary);
}

.feature-description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
  margin-bottom: 25px;
}

.feature-details {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-detail-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 15px;
  padding-left: 10px;
  border-left: 3px solid var(--cyber-primary);
  transition: all 0.3s ease;
}

.feature-detail-item:hover {
  border-left-color: var(--cyber-accent);
  padding-left: 15px;
  transform: translateX(5px);
}

.detail-bullet {
  color: var(--cyber-primary);
  font-weight: bold;
  margin-top: 5px;
}

.detail-text {
  color: var(--cyber-text-secondary);
  line-height: 1.5;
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
@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .feature-header {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
  
  .feature-icon {
    margin-bottom: 10px;
  }
  
  .feature-detail-item {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .detail-bullet {
    margin-top: 0;
  }
  
  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 1.8rem;
  }
  
  .feature-card {
    padding: 1.5rem;
  }
}
</style>