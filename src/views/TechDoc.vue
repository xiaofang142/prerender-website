<script setup lang="ts">
import { ref } from 'vue'

const architectureComponents = ref([
  {
    title: '反向代理层',
    description: '接收所有 HTTP 请求，进行初步的请求处理和路由转发',
    tech: 'Go 语言实现的高性能 HTTP 服务器',
    responsibilities: [
      '请求接收和解析',
      '初步的请求过滤',
      '请求路由和转发',
      '响应处理和返回'
    ]
  },
  {
    title: '安全防护层',
    description: '对请求进行 OWASP Top 10 安全威胁检测和防护',
    tech: '基于正则表达式和语法分析的威胁检测引擎',
    responsibilities: [
      '注入攻击检测与拦截',
      'XSS 攻击检测与拦截',
      'CSRF 攻击检测与拦截',
      '不安全反序列化检测与拦截',
      '自定义规则匹配'
    ]
  },
  {
    title: '智能路由层',
    description: '根据请求类型和安全检测结果，智能路由请求',
    tech: '基于 User-Agent 和行为模式的智能识别系统',
    responsibilities: [
      '爬虫请求识别',
      '流量分类和路由',
      '负载均衡',
      '后端服务健康检查'
    ]
  },
  {
    title: '渲染引擎层',
    description: '对爬虫请求进行预渲染处理，生成静态 HTML 内容',
    tech: 'Headless Chromium + Puppeteer',
    responsibilities: [
      'Chromium 实例池管理',
      '页面加载和渲染',
      'JavaScript 执行',
      'HTML 内容提取',
      '渲染结果优化'
    ]
  },
  {
    title: '缓存系统层',
    description: '多级缓存架构，提供高效的缓存策略',
    tech: '内存缓存 + Redis + 本地文件缓存',
    responsibilities: [
      '缓存存储和管理',
      '缓存失效策略',
      '缓存命中率优化',
      '分布式缓存支持'
    ]
  },
  {
    title: '监控和日志层',
    description: '实时监控系统状态，记录详细审计日志',
    tech: 'Prometheus + Grafana + ELK Stack',
    responsibilities: [
      '系统监控和指标收集',
      '安全事件日志记录',
      '性能监控和分析',
      '日志查询和分析'
    ]
  }
])

const techStack = ref({
  backend: [
    'Go 1.20+ - 高性能、高并发、内存安全',
    'Echo 框架 - 高性能 Web 框架',
    'Puppeteer Go - Headless Chromium 控制库',
    'Redis - 分布式缓存',
    'SQLite - 轻量级数据库',
    'Prometheus - 监控系统',
    'Grafana - 可视化监控'
  ],
  frontend: [
    'Vue 3 - 现代化前端框架',
    'TypeScript - 类型安全',
    'Vite - 快速构建工具',
    'SCSS - CSS 预处理器',
    'Ant Design Vue - UI 组件库'
  ],
  devops: [
    'Docker - 容器化部署',
    'Docker Compose - 多容器管理',
    'Kubernetes - 容器编排',
    'Git - 版本控制',
    'GitHub Actions - CI/CD',
    'ELK Stack - 日志分析'
  ]
})

const deploymentOptions = ref([
  {
    title: '单机部署',
    description: '适合小型应用或测试环境，简单易部署',
    steps: [
      '下载预编译二进制文件',
      '配置配置文件',
      '启动服务',
      '配置反向代理（可选）'
    ],
    pros: [
      '部署简单，易于维护',
      '资源占用少',
      '适合测试和开发环境'
    ],
    cons: [
      '扩展性有限',
      '不适合高并发场景',
      '单点故障风险'
    ]
  },
  {
    title: 'Docker 部署',
    description: '适合中小型应用，具有良好的可移植性和扩展性',
    steps: [
      '安装 Docker 和 Docker Compose',
      '下载 docker-compose.yml 文件',
      '配置环境变量',
      '启动服务：docker-compose up -d'
    ],
    pros: [
      '环境隔离，避免依赖冲突',
      '可移植性好，易于部署到不同环境',
      '支持水平扩展',
      '适合生产环境'
    ],
    cons: [
      '需要 Docker 环境',
      '资源占用相对较高',
      '部署复杂度增加'
    ]
  },
  {
    title: 'Kubernetes 部署',
    description: '适合大型应用和高并发场景，具有强大的扩展性和可靠性',
    steps: [
      '准备 Kubernetes 集群',
      '配置 Helm Chart',
      '部署服务：helm install prerender-shield ./chart',
      '配置 Ingress 和 Service'
    ],
    pros: [
      '强大的水平扩展能力',
      '高可用性，自动故障转移',
      '资源利用率高',
      '适合大规模生产环境'
    ],
    cons: [
      '部署复杂度高',
      '需要 Kubernetes 集群',
      '学习曲线陡峭'
    ]
  }
])
</script>

<template>
  <div class="tech-doc">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">技术文档</h1>
        <p class="page-subtitle">深入了解 Prerender Shield 的架构设计和技术栈</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            Prerender Shield 采用分层架构设计，将安全防护与预渲染功能深度集成。
            本文档详细介绍了系统的架构设计、核心组件、技术栈选择和部署选项，
            帮助您更好地理解和使用 Prerender Shield。
          </p>
        </div>
      </div>
    </section>

    <!-- Architecture Overview -->
    <section class="architecture-section">
      <div class="container">
        <h2 class="section-title gradient-text">系统架构概览</h2>
        <div class="cyber-card">
          <div class="architecture-diagram">
            <div class="architecture-layer">
              <h3 class="layer-title">反向代理层</h3>
              <div class="layer-description">请求接收和初步处理</div>
            </div>
            <div class="architecture-connector">⬇️</div>
            <div class="architecture-layer">
              <h3 class="layer-title">安全防护层</h3>
              <div class="layer-description">OWASP Top 10 全面防护</div>
            </div>
            <div class="architecture-connector">⬇️</div>
            <div class="architecture-layer">
              <h3 class="layer-title">智能路由层</h3>
              <div class="layer-description">流量分类和智能路由</div>
            </div>
            <div class="architecture-connector">
              <div class="connector-branch">爬虫请求 →</div>
              <div class="connector-branch">普通请求 →</div>
            </div>
            <div class="architecture-layer multi-layer">
              <div class="layer-subsection">
                <h3 class="layer-title">渲染引擎层</h3>
                <div class="layer-description">Headless Chromium 预渲染</div>
              </div>
              <div class="layer-subsection">
                <h3 class="layer-title">直接转发</h3>
                <div class="layer-description">后端服务</div>
              </div>
            </div>
            <div class="architecture-connector">⬇️</div>
            <div class="architecture-layer">
              <h3 class="layer-title">缓存系统层</h3>
              <div class="layer-description">多级缓存优化</div>
            </div>
            <div class="architecture-connector">⬇️</div>
            <div class="architecture-layer">
              <h3 class="layer-title">监控和日志层</h3>
              <div class="layer-description">实时监控和审计日志</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Components -->
    <section class="components-section">
      <div class="container">
        <h2 class="section-title gradient-text">核心组件详细设计</h2>
        <div class="components-grid">
          <div v-for="(component, index) in architectureComponents" :key="index" class="component-card cyber-card">
            <h3 class="component-title">{{ component.title }}</h3>
            <p class="component-description">{{ component.description }}</p>
            <div class="component-tech">
              <span class="tech-label">技术实现:</span>
              <span class="tech-value">{{ component.tech }}</span>
            </div>
            <div class="component-responsibilities">
              <h4 class="responsibilities-title">主要职责:</h4>
              <ul class="responsibilities-list">
                <li v-for="(responsibility, respIndex) in component.responsibilities" :key="respIndex" class="responsibility-item">
                  <span class="resp-bullet">▶</span>
                  <span class="resp-text">{{ responsibility }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="tech-stack-section">
      <div class="container">
        <h2 class="section-title gradient-text">技术栈选择</h2>
        <div class="tech-stack-grid">
          <div class="tech-stack-card cyber-card">
            <h3 class="tech-stack-title">后端技术栈</h3>
            <ul class="tech-list">
              <li v-for="(tech, index) in techStack.backend" :key="index" class="tech-item">
                <span class="tech-icon">✅</span>
                <span class="tech-text">{{ tech }}</span>
              </li>
            </ul>
          </div>
          <div class="tech-stack-card cyber-card">
            <h3 class="tech-stack-title">前端技术栈</h3>
            <ul class="tech-list">
              <li v-for="(tech, index) in techStack.frontend" :key="index" class="tech-item">
                <span class="tech-icon">✅</span>
                <span class="tech-text">{{ tech }}</span>
              </li>
            </ul>
          </div>
          <div class="tech-stack-card cyber-card">
            <h3 class="tech-stack-title">DevOps 技术栈</h3>
            <ul class="tech-list">
              <li v-for="(tech, index) in techStack.devops" :key="index" class="tech-item">
                <span class="tech-icon">✅</span>
                <span class="tech-text">{{ tech }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Deployment Options -->
    <section class="deployment-section">
      <div class="container">
        <h2 class="section-title gradient-text">部署选项</h2>
        <div class="deployment-grid">
          <div v-for="(option, index) in deploymentOptions" :key="index" class="deployment-card cyber-card">
            <h3 class="deployment-title">{{ option.title }}</h3>
            <p class="deployment-description">{{ option.description }}</p>
            
            <div class="deployment-section">
              <h4 class="deployment-subtitle">部署步骤:</h4>
              <ol class="deployment-steps">
                <li v-for="(step, stepIndex) in option.steps" :key="stepIndex" class="step-item">
                  <span class="step-number">{{ stepIndex + 1 }}</span>
                  <span class="step-text">{{ step }}</span>
                </li>
              </ol>
            </div>
            
            <div class="pros-cons">
              <div class="pros">
                <h4 class="pros-cons-title">优势:</h4>
                <ul class="pros-list">
                  <li v-for="(pro, proIndex) in option.pros" :key="proIndex" class="pro-item">
                    <span class="pro-icon">✅</span>
                    <span class="pro-text">{{ pro }}</span>
                  </li>
                </ul>
              </div>
              <div class="cons">
                <h4 class="pros-cons-title">劣势:</h4>
                <ul class="cons-list">
                  <li v-for="(con, conIndex) in option.cons" :key="conIndex" class="con-item">
                    <span class="con-icon">❌</span>
                    <span class="con-text">{{ con }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Development Guide -->
    <section class="development-section">
      <div class="container">
        <h2 class="section-title gradient-text">开发和贡献指南</h2>
        <div class="cyber-card">
          <div class="development-content">
            <h3 class="development-title">如何贡献</h3>
            <p class="development-text">
              Prerender Shield 是一个开源项目，欢迎社区贡献。如果您想参与开发，可以按照以下步骤进行：
            </p>
            <ol class="development-steps">
              <li class="dev-step">Fork 项目仓库到您的 GitHub 账户</li>
              <li class="dev-step">克隆 Fork 后的仓库到本地</li>
              <li class="dev-step">创建新的分支进行开发</li>
              <li class="dev-step">提交代码并推送到您的 Fork 仓库</li>
              <li class="dev-step">创建 Pull Request 到主仓库</li>
              <li class="dev-step">等待代码审查和合并</li>
            </ol>
            
            <h3 class="development-title">开发环境搭建</h3>
            <p class="development-text">
              开发环境需要以下依赖：
            </p>
            <ul class="dev-deps-list">
              <li class="dev-deps-item">Go 1.20+</li>
              <li class="dev-deps-item">Node.js 16+</li>
              <li class="dev-deps-item">Docker 和 Docker Compose（可选）</li>
              <li class="dev-deps-item">Redis（可选，用于缓存功能）</li>
            </ul>
            
            <h3 class="development-title">联系我们</h3>
            <p class="development-text">
              如果您有任何问题或建议，欢迎通过以下方式联系我们：
            </p>
            <div class="contact-info">
              <p class="contact-item">GitHub: <a href="https://github.com/yourusername/prerender-shield" target="_blank">Prerender Shield</a></p>
              <p class="contact-item">Gitee: <a href="https://gitee.com/xhpmayun/prerender-shield" target="_blank">Prerender Shield</a></p>
              <p class="contact-item">微信: xiao142000</p>
              <p class="contact-item">QQ: 1036698712</p>
              <p class="contact-item">QQ 群: 1029025630</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cyber-card">
          <h2 class="cta-title">开始使用 Prerender Shield</h2>
          <p class="cta-description">
            现在您已经了解了 Prerender Shield 的架构设计和技术栈，
            开始部署和使用 Prerender Shield，为您的 Web 应用提供企业级安全防护和 SEO 优化。
          </p>
          <div class="cta-actions">
            <router-link to="/installation" class="cyber-button">
              查看安装指南
            </router-link>
            <router-link to="https://gitee.com/xhpmayun/prerender-shield" target="_blank" class="cyber-button">
              访问 GitHub 仓库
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

/* Architecture Section */
.architecture-section {
  padding: 60px 0;
}

.architecture-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 40px 0;
}

.architecture-layer {
  background: rgba(0, 255, 136, 0.1);
  border: var(--cyber-border);
  border-radius: 8px;
  padding: 20px 40px;
  text-align: center;
  min-width: 300px;
  box-shadow: 0 0 15px rgba(0, 255, 136, 0.2);
  transition: all 0.3s ease;
}

.architecture-layer:hover {
  box-shadow: 0 0 25px rgba(0, 255, 136, 0.4);
  transform: scale(1.05);
}

.architecture-layer.multi-layer {
  display: flex;
  gap: 20px;
  background: rgba(0, 153, 255, 0.1);
  border-color: var(--cyber-secondary);
}

.layer-subsection {
  flex: 1;
}

.layer-title {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: var(--cyber-primary);
  font-weight: bold;
}

.architecture-layer.multi-layer .layer-title {
  color: var(--cyber-secondary);
}

.layer-description {
  color: var(--cyber-text-secondary);
  font-size: 1rem;
}

.architecture-connector {
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 2rem;
  color: var(--cyber-primary);
  margin: 10px 0;
}

.connector-branch {
  font-size: 1rem;
  color: var(--cyber-text-secondary);
}

/* Core Components */
.components-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.components-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.component-card {
  transition: all 0.3s ease;
}

.component-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.component-title {
  font-size: 1.4rem;
  margin-bottom: 15px;
  color: var(--cyber-text-primary);
}

.component-description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
  margin-bottom: 20px;
}

.component-tech {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 4px;
  margin-bottom: 20px;
}

.tech-label {
  font-weight: bold;
  color: var(--cyber-primary);
  font-size: 0.9rem;
}

.tech-value {
  color: var(--cyber-text-secondary);
  font-size: 0.9rem;
}

.responsibilities-title {
  font-size: 1.1rem;
  margin-bottom: 10px;
  color: var(--cyber-text-primary);
}

.responsibilities-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.responsibility-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 10px;
  padding-left: 10px;
  border-left: 3px solid var(--cyber-primary);
  transition: all 0.3s ease;
}

.responsibility-item:hover {
  border-left-color: var(--cyber-accent);
  padding-left: 15px;
  transform: translateX(5px);
}

.resp-bullet {
  color: var(--cyber-primary);
  font-weight: bold;
  margin-top: 5px;
}

.resp-text {
  color: var(--cyber-text-secondary);
  line-height: 1.5;
  font-size: 0.95rem;
}

/* Tech Stack Section */
.tech-stack-section {
  padding: 60px 0;
}

.tech-stack-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.tech-stack-card {
  transition: all 0.3s ease;
}

.tech-stack-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.tech-stack-title {
  font-size: 1.3rem;
  margin-bottom: 20px;
  color: var(--cyber-text-primary);
  text-align: center;
}

.tech-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tech-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
  padding: 10px;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 4px;
  transition: all 0.3s ease;
}

.tech-item:hover {
  background: rgba(0, 255, 136, 0.2);
  transform: translateX(5px);
}

.tech-icon {
  color: var(--cyber-primary);
  font-weight: bold;
}

.tech-text {
  color: var(--cyber-text-secondary);
  line-height: 1.5;
}

/* Deployment Section */
.deployment-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.deployment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.deployment-card {
  transition: all 0.3s ease;
}

.deployment-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.deployment-title {
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: var(--cyber-text-primary);
}

.deployment-description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
  margin-bottom: 25px;
}

.deployment-section {
  margin-bottom: 25px;
}

.deployment-subtitle {
  font-size: 1.1rem;
  margin-bottom: 15px;
  color: var(--cyber-text-primary);
}

.deployment-steps {
  padding-left: 20px;
  margin-bottom: 20px;
}

.step-item {
  margin-bottom: 10px;
  color: var(--cyber-text-secondary);
  line-height: 1.5;
}

.step-number {
  font-weight: bold;
  color: var(--cyber-primary);
  margin-right: 10px;
}

.pros-cons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.pros-cons-title {
  font-size: 1.1rem;
  margin-bottom: 15px;
  color: var(--cyber-text-primary);
}

.pros-list,
.cons-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.pro-item,
.con-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.pro-item {
  background: rgba(0, 255, 136, 0.1);
  color: var(--cyber-text-secondary);
}

.con-item {
  background: rgba(255, 0, 102, 0.1);
  color: var(--cyber-text-secondary);
}

.pro-item:hover,
.con-item:hover {
  transform: translateX(5px);
}

.pro-icon {
  color: var(--cyber-primary);
  font-weight: bold;
}

.con-icon {
  color: var(--cyber-accent);
  font-weight: bold;
}

/* Development Section */
.development-section {
  padding: 60px 0;
}

.development-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.development-title {
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: var(--cyber-text-primary);
  border-bottom: 1px solid rgba(0, 255, 136, 0.2);
  padding-bottom: 10px;
}

.development-text {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
  margin-bottom: 20px;
}

.development-steps {
  padding-left: 20px;
  margin-bottom: 20px;
}

.dev-step {
  margin-bottom: 10px;
  color: var(--cyber-text-secondary);
  line-height: 1.5;
}

.dev-deps-list,
.dev-deps-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.dev-deps-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  padding: 8px 12px;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 4px;
  color: var(--cyber-text-secondary);
  transition: all 0.3s ease;
}

.dev-deps-item:hover {
  transform: translateX(5px);
  background: rgba(0, 255, 136, 0.2);
}

.dev-deps-item::before {
  content: '▶';
  color: var(--cyber-primary);
  font-weight: bold;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--cyber-text-secondary);
}

.contact-item a {
  color: var(--cyber-primary);
  text-decoration: none;
  transition: all 0.3s ease;
}

.contact-item a:hover {
  color: var(--cyber-accent);
  text-shadow: var(--cyber-glow);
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
  
  .architecture-layer.multi-layer {
    flex-direction: column;
  }
  
  .architecture-connector {
    flex-direction: column;
    gap: 10px;
  }
  
  .components-grid,
  .tech-stack-grid,
  .deployment-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .pros-cons {
    grid-template-columns: 1fr;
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
  
  .architecture-layer {
    min-width: 250px;
    padding: 15px 20px;
  }
  
  .layer-title {
    font-size: 1.1rem;
  }
}
</style>