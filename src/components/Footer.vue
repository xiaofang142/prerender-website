<script setup lang="ts">
const navLinks = [
  { name: '安装指南', path: '/installation' },
  { name: '功能特性', path: '/features' },
  { name: '竞品对比', path: '/competitor-comparison' },
  { name: '技术文档', path: '/tech-doc' },
]
const repos = [
  { name: 'Gitee', url: 'https://gitee.com/xhpmayun/prerender-shield' },
  { name: 'GitHub', url: 'https://github.com/xiaofang142/PrerenderShield' },
]
const contactInfo = [
  { label: '微信', value: 'xiao142000' },
  { label: 'QQ', value: '1036698712' },
  { label: 'QQ群', value: '1029025630' },
]
const hotTags = [
  { name: '一键安装', path: '/installation' },
  { name: '前后端分离', path: '/article/spa-seo' },
  { name: '预渲染', path: '/article/prerender-tech' },
  { name: 'WAF 防护', path: '/features' },
  { name: '爬虫识别', path: '/article/crawler-identification' },
  { name: '开源', path: 'https://gitee.com/xhpmayun/prerender-shield' },
]
</script>

<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-section wide">
        <h4>热门标签</h4>
        <div class="tags">
          <router-link v-for="t in hotTags" :key="t.name" :to="t.path" class="tag">{{ t.name }}</router-link>
        </div>
      </div>
      <div class="footer-section">
        <h4>站点</h4>
        <router-link v-for="l in navLinks" :key="l.path" :to="l.path" class="footer-link">{{ l.name }}</router-link>
      </div>
      <div class="footer-section">
        <h4>仓库</h4>
        <a v-for="r in repos" :key="r.name" :href="r.url" target="_blank" class="footer-link">{{ r.name }}</a>
      </div>
      <div class="footer-section">
        <h4>联系</h4>
        <span v-for="c in contactInfo" :key="c.label" class="footer-text">{{ c.label }}: {{ c.value }}</span>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-inner">
        <span>&copy; 2026 Prerender Shield</span>
        <span class="icp">蜀ICP备2024067109号</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { margin-top: 60px; border-top: 1px solid var(--border-color); }
.footer-inner { max-width: 1200px; margin: 0 auto; padding: 32px 20px; display: flex; gap: 40px; flex-wrap: wrap; }
.footer-section { display: flex; flex-direction: column; gap: 6px; min-width: 120px; }
.footer-section.wide { flex: 1; min-width: 240px; }
.footer-section h4 { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); margin-bottom: 4px; }
.footer-link, .footer-text { font-size: 0.85rem; color: var(--text-muted); text-decoration: none; }
.footer-link:hover { color: var(--text-primary); }

.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tag {
  display: inline-block; padding: 2px 10px; font-size: 0.8rem;
  font-family: var(--font-mono, monospace);
  border: 1px solid var(--border-color); background: #000;
  color: var(--text-muted); text-decoration: none;
}
.tag:hover { border-color: var(--accent); color: var(--accent); }

.footer-bottom { border-top: 1px solid var(--border-color); }
.footer-bottom .footer-inner { padding: 12px 20px; font-size: 0.8rem; color: var(--text-muted); justify-content: space-between; }

@media (max-width: 600px) {
  .footer-inner { flex-direction: column; gap: 20px; }
  .footer-bottom .footer-inner { flex-direction: column; gap: 4px; text-align: center; }
}
</style>
