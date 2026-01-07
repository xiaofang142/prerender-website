<script setup lang="ts">
import { ref } from 'vue'

const systemRequirements = ref({
  os: ['Linux', 'macOS', 'Windows'],
  hardware: [
    'CPU: 2+ cores',
    'Memory: 4GB+ RAM',
    'Disk: 20GB+ free space',
    'Network: Static IP address (recommended)'
  ],
  software: [
    'Go 1.20+ (for source code compilation)',
    'Node.js 16+ (for frontend development)',
    'Docker and Docker Compose (for container deployment)',
    'Redis (optional, for advanced caching)',
    'Git (for source code management)'
  ]
})

const deploymentSteps = ref({
  standalone: [
    {
      step: '1. 下载一键安装脚本',
      description: '从 Gitee 或 GitHub 仓库下载最新的一键安装脚本',
      command: 'wget https://gitee.com/xhpmayun/prerender-shield/raw/master/install.sh\n# 或从 GitHub 下载\nwget https://raw.githubusercontent.com/xiaofang142/PrerenderShield/master/install.sh'
    },
    {
      step: '2. 赋予脚本执行权限',
      description: '为下载的安装脚本添加执行权限',
      command: 'chmod +x install.sh'
    },
    {
      step: '3. 执行一键安装',
      description: '运行安装脚本，按照提示完成安装',
      command: 'sudo ./install.sh'
    },
    {
      step: '4. 启动服务',
      description: '安装完成后，系统会自动启动 Prerender Shield 服务',
      command: 'systemctl start prerender-shield'
    },
    {
      step: '5. 设置开机自启 (可选)',
      description: '配置 Prerender Shield 服务开机自启',
      command: 'systemctl enable prerender-shield'
    },
    {
      step: '6. 验证服务状态',
      description: '检查 Prerender Shield 服务是否正常运行',
      command: 'systemctl status prerender-shield'
    }
  ]
})

const configurationOptions = ref([
  {
    category: '基础配置',
    options: [
      {
        key: 'server.port',
        description: '服务监听端口',
        default: '8080',
        example: '8080'
      },
      {
        key: 'server.host',
        description: '服务监听地址',
        default: '0.0.0.0',
        example: '0.0.0.0'
      },
      {
        key: 'backend.url',
        description: '后端服务地址',
        default: 'http://localhost:3000',
        example: 'http://your-backend-service:3000'
      }
    ]
  },
  {
    category: '安全配置',
    options: [
      {
        key: 'security.enabled',
        description: '是否启用安全防护',
        default: 'true',
        example: 'true'
      },
      {
        key: 'security.rules',
        description: '自定义安全规则配置文件路径',
        default: '',
        example: '/etc/prerender-shield/security-rules.yml'
      }
    ]
  },
  {
    category: '渲染配置',
    options: [
      {
        key: 'rendering.concurrency',
        description: '最大并发渲染数',
        default: '5',
        example: '10'
      },
      {
        key: 'rendering.timeout',
        description: '渲染超时时间（毫秒）',
        default: '10000',
        example: '15000'
      }
    ]
  },
  {
    category: '缓存配置',
    options: [
      {
        key: 'cache.enabled',
        description: '是否启用缓存',
        default: 'true',
        example: 'true'
      },
      {
        key: 'cache.type',
        description: '缓存类型 (memory, redis, file)',
        default: 'memory',
        example: 'redis'
      },
      {
        key: 'cache.redis.url',
        description: 'Redis 连接 URL',
        default: 'redis://localhost:6379/0',
        example: 'redis://redis-service:6379/0'
      }
    ]
  }
])

const usageExamples = ref([
  {
    title: '基本使用',
    description: '将 Prerender Shield 配置为前端应用的反向代理',
    configuration: `# config.yml
server:
  port: 8080
  host: 0.0.0.0

backend:
  url: http://localhost:3000

security:
  enabled: true

rendering:
  concurrency: 5
  timeout: 10000

cache:
  enabled: true
  type: memory
  ttl: 3600
`
  },
  {
    title: '高级配置',
    description: '使用 Redis 缓存和自定义安全规则',
    configuration: `# config.yml
server:
  port: 80
  host: 0.0.0.0

backend:
  url: http://your-backend-service:3000

security:
  enabled: true
  rules: /etc/prerender-shield/security-rules.yml

rendering:
  concurrency: 10
  timeout: 15000

cache:
  enabled: true
  type: redis
  ttl: 7200
  redis:
    url: redis://redis-service:6379/0
`
  }
])

const faqs = ref([
  {
    question: 'Prerender Shield 支持哪些操作系统？',
    answer: 'Prerender Shield 支持 Linux、macOS 和 Windows 操作系统。推荐在 Linux 环境下部署以获得最佳性能和稳定性。'
  },
  {
    question: '如何验证 Prerender Shield 是否正常工作？',
    answer: '您可以使用 curl 命令发送请求，并检查响应头中是否包含 X-Prerender-Shield: true 标识。例如：curl -I http://localhost:8080'
  },
  {
    question: '如何查看服务日志？',
    answer: '单机部署模式下，日志默认输出到标准输出，您可以使用 systemd 日志查看命令 journalctl -u prerender-shield。Docker 部署模式下，您可以使用 docker-compose logs -f 命令查看日志。'
  },
  {
    question: '如何更新 Prerender Shield？',
    answer: '对于单机部署，您可以下载最新版本的安装包并覆盖安装。对于 Docker 部署，您可以使用 docker-compose pull && docker-compose up -d 命令更新。'
  },
  {
    question: '是否支持集群部署？',
    answer: '是的，Prerender Shield 支持集群部署，您可以使用 Kubernetes 或其他容器编排工具进行集群部署。'
  }
])
</script>

<template>
  <div class="installation-page">
    <!-- Hero Section -->
    <section class="page-hero">
      <div class="container">
        <h1 class="page-title gradient-text">安装指南</h1>
        <p class="page-subtitle">详细的部署和配置指南，帮助您快速上手 Prerender Shield</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            Prerender Shield 目前仅支持原生部署方式，提供一键脚本安装，简单快捷。
            本文档提供了详细的部署步骤、系统要求和配置指南，帮助您快速部署和使用 Prerender Shield。
          </p>
        </div>
      </div>
    </section>

    <!-- System Requirements -->
    <section class="requirements-section">
      <div class="container">
        <h2 class="section-title gradient-text">系统要求</h2>
        <div class="requirements-grid">
          <div class="requirement-card cyber-card">
            <h3 class="requirement-title">支持的操作系统</h3>
            <ul class="requirement-list">
              <li v-for="(os, index) in systemRequirements.os" :key="index" class="requirement-item">
                <span class="req-icon">✅</span>
                <span class="req-text">{{ os }}</span>
              </li>
            </ul>
          </div>
          <div class="requirement-card cyber-card">
            <h3 class="requirement-title">硬件要求</h3>
            <ul class="requirement-list">
              <li v-for="(hw, index) in systemRequirements.hardware" :key="index" class="requirement-item">
                <span class="req-icon">⚙️</span>
                <span class="req-text">{{ hw }}</span>
              </li>
            </ul>
          </div>
          <div class="requirement-card cyber-card">
            <h3 class="requirement-title">软件要求</h3>
            <ul class="requirement-list">
              <li v-for="(sw, index) in systemRequirements.software" :key="index" class="requirement-item">
                <span class="req-icon">📦</span>
                <span class="req-text">{{ sw }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Deployment Methods -->
    <section class="deployment-section">
      <div class="container">
        <h2 class="section-title gradient-text">部署方式</h2>
        
        <!-- 一键脚本部署 -->
        <div class="deployment-method">
          <h3 class="method-title">1. 一键脚本部署</h3>
          <div class="method-description">原生部署方式，适合所有规模的应用，简单快捷</div>
          <div class="cyber-card">
            <div class="deployment-steps">
              <div v-for="(step, index) in deploymentSteps.standalone" :key="index" class="deployment-step">
                <h4 class="step-title">{{ step.step }}</h4>
                <p class="step-description">{{ step.description }}</p>
                <div class="code-block">
                  <pre><code>{{ step.command }}</code></pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Configuration Guide -->
    <section class="configuration-section">
      <div class="container">
        <h2 class="section-title gradient-text">配置指南</h2>
        <div class="cyber-card">
          <p class="config-intro">
            Prerender Shield 支持通过配置文件进行详细的配置。以下是一些常用的配置选项：
          </p>
          
          <div v-for="(config, index) in configurationOptions" :key="index" class="config-category">
            <h3 class="category-title">{{ config.category }}</h3>
            <table class="config-table">
              <thead>
                <tr>
                  <th>配置项</th>
                  <th>描述</th>
                  <th>默认值</th>
                  <th>示例</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(option, optIndex) in config.options" :key="optIndex" class="config-row">
                  <td class="config-key">{{ option.key }}</td>
                  <td class="config-desc">{{ option.description }}</td>
                  <td class="config-default">{{ option.default }}</td>
                  <td class="config-example">{{ option.example }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- Usage Examples -->
    <section class="examples-section">
      <div class="container">
        <h2 class="section-title gradient-text">使用示例</h2>
        <div class="examples-grid">
          <div v-for="(example, index) in usageExamples" :key="index" class="example-card cyber-card">
            <h3 class="example-title">{{ example.title }}</h3>
            <p class="example-description">{{ example.description }}</p>
            <div class="code-block">
              <pre><code>{{ example.configuration }}</code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="faq-section">
      <div class="container">
        <h2 class="section-title gradient-text">常见问题解答</h2>
        <div class="cyber-card">
          <div class="faq-list">
            <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
              <h3 class="faq-question">{{ faq.question }}</h3>
              <div class="faq-answer">{{ faq.answer }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Support Section -->
    <section class="support-section">
      <div class="container">
        <h2 class="section-title gradient-text">联系支持</h2>
        <div class="cyber-card">
          <div class="support-content">
            <p class="support-text">
              如果您在部署或使用过程中遇到任何问题，欢迎通过以下方式联系我们：
            </p>
            <div class="support-links">
              <div class="support-link-item">
                <span class="support-icon">📧</span>
                <span class="support-text">邮箱：support@prerender-shield.com</span>
              </div>
              <div class="support-link-item">
                <span class="support-icon">💬</span>
                <span class="support-text">微信：xiao142000</span>
              </div>
              <div class="support-link-item">
                <span class="support-icon">👥</span>
                <span class="support-text">QQ 群：1029025630</span>
              </div>
              <div class="support-link-item">
                <span class="support-icon">🐛</span>
                <span class="support-text">GitHub Issues：<a href="https://github.com/xiaofang142/PrerenderShield/issues" target="_blank">提交问题</a></span>
              </div>
              <div class="support-link-item">
                <span class="support-icon">📖</span>
                <span class="support-text">文档：<a href="https://docs.prerender-shield.com" target="_blank">查看文档</a></span>
              </div>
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
            现在您已经了解了 Prerender Shield 的部署和配置方法，开始部署并使用它来保护和优化您的 Web 应用吧！
          </p>
          <div class="cta-actions">
            <router-link to="https://gitee.com/xhpmayun/prerender-shield" target="_blank" class="cyber-button">
              访问 Gitee 仓库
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
}

/* Requirements Section */
.requirements-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.requirements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.requirement-card {
  transition: all 0.3s ease;
}

.requirement-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.requirement-title {
  font-size: 1.3rem;
  margin-bottom: 20px;
  color: var(--cyber-text-primary);
  text-align: center;
}

.requirement-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.requirement-item {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
  padding: 10px;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 4px;
  transition: all 0.3s ease;
}

.requirement-item:hover {
  background: rgba(0, 255, 136, 0.2);
  transform: translateX(5px);
}

.req-icon {
  font-size: 1.2rem;
  color: var(--cyber-primary);
  width: 30px;
  text-align: center;
}

.req-text {
  color: var(--cyber-text-secondary);
  font-size: 1rem;
}

/* Deployment Section */
.deployment-section {
  padding: 60px 0;
}

.deployment-method {
  margin-bottom: 60px;
}

.method-title {
  font-size: 1.8rem;
  margin-bottom: 10px;
  color: var(--cyber-text-primary);
  border-bottom: 2px solid var(--cyber-primary);
  padding-bottom: 10px;
  display: inline-block;
}

.method-description {
  font-size: 1.1rem;
  color: var(--cyber-text-secondary);
  margin-bottom: 20px;
}

.deployment-steps {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.deployment-step {
  transition: all 0.3s ease;
}

.deployment-step:hover {
  transform: translateX(10px);
}

.step-title {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: var(--cyber-text-primary);
}

.step-description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
  margin-bottom: 15px;
}

.code-block {
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid var(--cyber-primary);
  border-radius: 8px;
  padding: 20px;
  overflow-x: auto;
  font-family: 'Courier New', Courier, monospace;
  box-shadow: 0 0 15px rgba(0, 255, 136, 0.2);
}

.code-block pre {
  margin: 0;
  padding: 0;
}

.code-block code {
  font-size: 0.9rem;
  color: var(--cyber-primary);
  white-space: pre-wrap;
  word-wrap: break-word;
}

/* Configuration Section */
.configuration-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.config-intro {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
  margin-bottom: 30px;
}

.config-category {
  margin-bottom: 40px;
}

.category-title {
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: var(--cyber-primary);
  border-bottom: 1px solid var(--cyber-primary);
  padding-bottom: 10px;
}

.config-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 30px;
  overflow-x: auto;
  display: block;
}

.config-table th,
.config-table td {
  padding: 15px 20px;
  text-align: left;
  border-bottom: 1px solid rgba(0, 255, 136, 0.2);
  color: var(--cyber-text-secondary);
  font-size: 0.95rem;
}

.config-table th {
  background: rgba(0, 255, 136, 0.1);
  color: var(--cyber-primary);
  font-weight: bold;
  font-size: 1.05rem;
  position: sticky;
  top: 0;
  z-index: 10;
}

.config-row:hover {
  background: rgba(0, 255, 136, 0.05);
}

.config-key {
  font-weight: bold;
  color: var(--cyber-text-primary);
}

/* Usage Examples */
.examples-section {
  padding: 60px 0;
}

.examples-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.example-card {
  transition: all 0.3s ease;
}

.example-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px var(--cyber-primary);
}

.example-title {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: var(--cyber-text-primary);
}

.example-description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
  margin-bottom: 20px;
}

/* FAQ Section */
.faq-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.faq-item {
  transition: all 0.3s ease;
  border-bottom: 1px solid rgba(0, 255, 136, 0.2);
  padding-bottom: 20px;
}

.faq-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.faq-item:hover {
  transform: translateX(10px);
}

.faq-question {
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: var(--cyber-text-primary);
}

.faq-answer {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
}

/* Support Section */
.support-section {
  padding: 60px 0;
}

.support-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.support-text {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--cyber-text-secondary);
}

.support-links {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.support-link-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: rgba(0, 255, 136, 0.1);
  border-radius: 4px;
  transition: all 0.3s ease;
}

.support-link-item:hover {
  background: rgba(0, 255, 136, 0.2);
  transform: translateX(5px);
}

.support-icon {
  font-size: 1.5rem;
  color: var(--cyber-primary);
  width: 30px;
  text-align: center;
}

.support-link-item a {
  color: var(--cyber-secondary);
  text-decoration: none;
  transition: all 0.3s ease;
}

.support-link-item a:hover {
  color: var(--cyber-primary);
  text-shadow: 0 0 10px var(--cyber-primary);
}

/* CTA Section */
.cta-section {
  padding: 60px 0;
  background: rgba(0, 0, 0, 0.2);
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
  
  .requirements-grid,
  .examples-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .method-title {
    font-size: 1.5rem;
  }
  
  .config-table {
    display: block;
    overflow-x: auto;
  }
  
  .deployment-step:hover,
  .faq-item:hover {
    transform: none;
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
  
  .step-title {
    font-size: 1.2rem;
  }
  
  .code-block {
    padding: 15px;
  }
  
  .code-block code {
    font-size: 0.85rem;
  }
}
</style>