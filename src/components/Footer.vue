<script setup lang="ts">
const hotTags = [
  { name: '一键安装', link: '/installation' },
  { name: '前后端分离', link: '/article/spa-seo' },
  { name: 'SEO优化', link: '/article/spa-seo' },
  { name: '预渲染', link: '/article/prerender-tech' },
  { name: '功能特性', link: '/features' },
  { name: '竞品对比', link: '/competitor-comparison' },
  { name: '爬虫识别', link: '/article/crawler-identification' },
  { name: '智能路由', link: '/article/smart-routing' },
  { name: 'WAF技术', link: '/article/waf-technology' },
  { name: '渲染预热', link: '/article/rendering-warming' },
  { name: 'Headless', link: '/article/headless-chromium' },
  { name: 'Redis缓存', link: '/article/redis-cache' }
]

const friendLinks = [
  { name: '在线文档', url: 'https://prerender.websitetool.cn/' },
  { name: 'Gitee 仓库', url: 'https://gitee.com/xhpmayun/prerender-shield' },
  { name: 'GitHub 仓库', url: 'https://github.com/xiaofang142/PrerenderShield' }
]

const contactInfo = [
  { label: '微信', value: 'xiao142000' },
  { label: 'QQ', value: '1036698712' },
  { label: 'QQ群', value: '1029025630' }
]
</script>

<template>
  <footer class="footer cyber-border">
    <div class="footer-main">
      <div class="container">
        <div class="footer-row">
          <div class="footer-section tags-section">
            <h4 class="footer-subtitle">热门标签</h4>
            <div class="hot-tags-grid">
              <router-link 
                v-for="tag in hotTags" 
                :key="tag.name" 
                :to="tag.link" 
                class="hot-tag"
              >
                {{ tag.name }}
              </router-link>
            </div>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">相关链接</h4>
            <div class="footer-links">
              <a href="https://gitee.com/xhpmayun/prerender-shield" target="_blank" class="footer-link">Gitee</a>
              <a href="https://github.com/xiaofang142/PrerenderShield" target="_blank" class="footer-link">GitHub</a>
              <a href="https://www.rainyun.com/NzQ4NzY0_" target="_blank" class="footer-link">雨云服务器</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">友情链接</h4>
            <div class="footer-links">
              <a v-for="link in friendLinks" :key="link.url" :href="link.url" target="_blank" class="footer-link">
                {{ link.name }}
              </a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4 class="footer-subtitle">联系我们</h4>
            <div class="contact-info">
              <span v-for="contact in contactInfo" :key="contact.label" class="contact-item">
                {{ contact.label }}: {{ contact.value }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <div class="container">
        <div class="footer-bottom-content">
          <span class="footer-copyright">&copy; 2026 Prerender Shield. All rights reserved.</span>
          <span class="footer-icp">蜀ICP备2024067109号</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: rgba(10, 10, 15, 0.95);
  backdrop-filter: blur(10px);
  border-top: var(--cyber-border);
  width: 100%;
}

.footer-main {
  padding: 20px 0 15px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 30px;
  align-items: start;
}

.footer-section {
  min-width: 0;
}

.tags-section {
  max-height: 160px;
  overflow: hidden;
}

.footer-subtitle {
  font-size: 14px;
  margin-bottom: 10px;
  color: var(--cyber-primary);
  font-weight: bold;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.footer-link {
  color: var(--cyber-text-secondary);
  text-decoration: none;
  font-size: 13px;
  transition: all 0.3s ease;
}

.footer-link:hover {
  color: var(--cyber-primary);
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.contact-item {
  color: var(--cyber-text-secondary);
  font-size: 13px;
}

.hot-tags-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px 10px;
}

.hot-tag {
  display: inline-block;
  padding: 3px 8px;
  background: rgba(0, 255, 136, 0.1);
  border: 1px solid rgba(0, 255, 136, 0.3);
  border-radius: 15px;
  color: var(--cyber-text-secondary);
  text-decoration: none;
  font-size: 11px;
  text-align: center;
  white-space: nowrap;
  transition: all 0.3s ease;
}

.hot-tag:hover {
  background: rgba(0, 255, 136, 0.2);
  color: var(--cyber-primary);
  border-color: var(--cyber-primary);
}

.footer-bottom {
  background: rgba(0, 0, 0, 0.3);
  padding: 12px 0;
}

.footer-bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--cyber-text-secondary);
  font-size: 12px;
}

.footer-copyright {
  flex: 1;
}

.footer-icp {
  flex-shrink: 0;
  opacity: 0.7;
}

@media (max-width: 992px) {
  .footer-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .tags-section {
    grid-column: span 2;
    max-height: none;
  }
}

@media (max-width: 576px) {
  .footer-row {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .tags-section {
    grid-column: span 1;
  }
  
  .hot-tags-grid {
    justify-items: center;
  }
  
  .footer-bottom-content {
    flex-direction: column;
    gap: 5px;
    text-align: center;
  }
  
  .footer-copyright,
  .footer-icp {
    flex: none;
    width: 100%;
  }
}
</style>
