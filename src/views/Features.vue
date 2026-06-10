<script setup lang="ts">
import { ref } from 'vue'

const securityFeatures = ref([
  {
    title: 'OWASP Top 10 防护',
    icon: '🛡️',
    description: 'SQL 注入、XSS、CSRF、反序列化攻击 — 常见的 Web 攻击手段全覆盖',
    details: [
      '注入攻击：SQL 注入、NoSQL 注入、命令注入实时检测',
      'XSS：存储型、反射型、DOM 型一网打尽',
      'CSRF：令牌验证 + Origin 检查双层防护',
      '反序列化：类型检查 + 白名单过滤'
    ]
  },
  {
    title: '威胁检测',
    icon: '⚡',
    description: 'HTTP 请求进来，毫秒级判定是敌是友',
    details: [
      '全量监控：每个请求过筛子',
      '规则引擎：正则 + 行为模式匹配',
      '自动拦截：发现即阻断，不留情面',
      '告警推送：Webhook、钉钉、Slack 多渠道通知'
    ]
  },
  {
    title: '规则引擎',
    icon: '🔧',
    description: '正则表达式写规则，想拦什么你说了算',
    details: [
      '自定义规则：正则匹配任意请求维度',
      '优先级控制：规则打架？优先级高的赢',
      '热加载：改完规则不用重启，实时生效',
      '规则测试：上线前先试试会不会误杀'
    ]
  },
  {
    title: '审计日志',
    icon: '📋',
    description: '谁、什么时候、干了什么 — 全部记下来',
    details: [
      '全量日志：所有请求和拦截事件归档',
      '多维查询：按 IP、时间、类型任意组合筛选',
      '溯源分析：从攻击入口到拦截，完整链路追踪',
      '日志导出：JSON 格式，丢给 SIEM 系统去分析'
    ]
  }
])

const renderingFeatures = ref([
  {
    title: '预渲染',
    icon: '🎨',
    description: 'Headless Chromium 渲染，爬虫看到的跟真人看到的一样',
    details: [
      'Chromium 内核：跟你的 Chrome 是同一个东西，渲染结果完全一致',
      '并发池：实例复用，不会每个请求都 new 一个浏览器',
      '等待策略：页面加载完再返回，异步数据也能等到',
      '流式输出：首屏先出，不用等全页面渲染完'
    ]
  },
  {
    title: '爬虫识别',
    icon: '🤖',
    description: '是 Googlebot 还是恶意扫描器？一眼看穿',
    details: [
      'UA 库：Google、Bing、百度、Yandex 等主流爬虫内置识别',
      '行为分析：请求频率、路径模式异常？标记',
      '自定义规则：你的爬虫你认识，加个规则就行',
      '白名单：信任的爬虫直接放行，不废话'
    ]
  },
  {
    title: 'Redis 缓存',
    icon: '💾',
    description: '渲染结果缓存到 Redis，下次命中直接返回',
    details: [
      'Redis 存储：持久化 + 集群，随便你怎么搞',
      '预热：Sitemap 一丢，自动批量渲染缓存',
      '失效策略：内容变了？哈希对比，自动失效',
      '命中率统计：缓存有没有用，数据说话'
    ]
  },
  {
    title: '预热',
    icon: '🔥',
    description: '等你爬虫来再渲染？太慢了。提前预热好放缓存里',
    details: [
      'Sitemap 解析：丢个 sitemap.xml 过来，自动扫一遍',
      '定时任务：每天凌晨自动预热，上班前缓存就绪',
      '手动触发：改完内容想马上生效？点一下预热',
      '并行：多个页面同时渲染，不等'
    ]
  }
])

const otherFeatures = ref([
  {
    title: '流量路由',
    icon: '🔀',
    description: '爬虫走渲染通道，用户走反向代理，互不干扰',
    details: [
      '自动分流：爬虫 vs 真人，不需要你手动配置',
      '反向代理：用户请求直接转发到你的源站',
      '健康检查：源站挂了自动熔断，不转发垃圾流量',
      '零信任：风险请求自动触发设备验证'
    ]
  },
  {
    title: '开源',
    icon: '🔓',
    description: 'MIT 协议，代码摆在那儿，随便看随便改',
    details: [
      'MIT 许可证：商用没问题，改完闭源也没问题',
      '自托管：数据不出你的服务器',
      'API：所有功能都有 API，想怎么集成都行',
      '社区：Issue 提了有人回，PR 提了有人看'
    ]
  },
  {
    title: 'Go 写的',
    icon: '🚀',
    description: '一个二进制编译完扔服务器上就能跑',
    details: [
      '编译成单文件：不需要装 JDK、不需要装 Python 运行时',
      '并发：goroutine 比线程轻量，撑得住高并发',
      '内存安全：没有段错误、没有野指针',
      '跨平台：Linux、macOS 都支持，ARM 也行'
    ]
  },
  {
    title: '管理',
    icon: '⚙️',
    description: '浏览器打开 9597，所有配置一目了然',
    details: [
      'Web UI：Ant Design 写的，该有的都有',
      'YAML 配置：习惯写配置文件的也可以',
      'REST API：curl 也能管理，适合自动化',
      '监控大盘：Prometheus 指标全暴露，Grafana 可以直接接'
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
        <p class="page-subtitle">一个二进制拆开看，都有什么</p>
      </div>
    </section>

    <!-- Introduction -->
    <section class="introduction-section">
      <div class="container">
        <div class="cyber-card">
          <p class="intro-text">
            Prerender Shield 就干两件事：拦攻击、喂爬虫。<br>
            不需要组合 Cloudflare + Prerender.io + Nginx 三件套，一个二进制搞定。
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