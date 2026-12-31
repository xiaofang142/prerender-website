<script setup lang="ts">
const navLinks = [
  { nameKey: 'nav.footer.links.installGuide', path: '/installation' },
  { nameKey: 'nav.footer.links.features', path: '/features' },
  { nameKey: 'nav.footer.links.comparison', path: '/competitor-comparison' },
  { nameKey: 'nav.footer.links.openSource', path: '/open-source' },
  { nameKey: 'nav.footer.links.techDoc', path: '/tech-doc' },
]
const repos = [
  { name: 'GitHub', url: 'https://github.com/xiaofang142/PrerenderShield' },
  { name: 'Gitee', url: 'https://gitee.com/xhpmayun/prerender-shield' },
]
const contactInfo = [
  { label: '微信', value: 'xiao142000' },
  { label: 'QQ', value: '1036698712' },
  { label: 'QQ群', value: '1029025630' },
]
const hotTags = [
  { nameKey: 'nav.footer.tags.oneClickInstall', path: '/installation' },
  { nameKey: 'nav.footer.tags.frontendPainPoints', path: '/pain-points' },
  { nameKey: 'nav.footer.tags.prerender', path: '/article/prerender-tech' },
  { nameKey: 'nav.footer.tags.wafProtection', path: '/features' },
  { nameKey: 'nav.footer.tags.crawlerIdentification', path: '/article/crawler-identification' },
  { nameKey: 'nav.footer.tags.competitorComparison', path: '/competitor-comparison' },
  { nameKey: 'nav.footer.tags.systemRequirements', path: '/article/system-requirements' },
  { nameKey: 'nav.footer.tags.openSource', path: '/article/open-source' },
  { nameKey: 'nav.footer.tags.techDoc', path: '/tech-doc' },
  { nameKey: 'nav.footer.tags.configManagement', path: '/article/config-management' },
]
</script>

<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="brand-line">
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="26" height="26" rx="7" fill="#0e1a16" stroke="rgba(69,227,164,.5)"/>
            <path d="M8.5 9.5L14 6.5l5.5 3v5.2c0 3.4-2.2 6-5.5 7.3-3.3-1.3-5.5-3.9-5.5-7.3V9.5z" stroke="#45e3a4" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M11.2 13.6l2 2 3.8-4" stroke="#f3f5f9" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Prerender Shield</span>
        </div>
        <p class="footer-tagline">MIT 开源 · 自托管 · 不限站点</p>
        <div class="tags">
          <router-link v-for="t in hotTags" :key="t.nameKey" :to="t.path" class="tag">{{ $t(t.nameKey) }}</router-link>
        </div>
      </div>

      <div class="footer-cols">
        <div class="footer-section">
          <h4>{{ $t('nav.footer.site') }}</h4>
          <router-link v-for="l in navLinks" :key="l.path" :to="l.path" class="footer-link">{{ $t(l.nameKey) }}</router-link>
        </div>
        <div class="footer-section">
          <h4>{{ $t('nav.footer.repos') }}</h4>
          <a v-for="r in repos" :key="r.name" :href="r.url" target="_blank" rel="noopener" class="footer-link">{{ r.name }}</a>
          <router-link to="/changelog" class="footer-link">{{ $t('nav.changelog') }}</router-link>
        </div>
        <div class="footer-section">
          <h4>{{ $t('nav.footer.contact') }}</h4>
          <span v-for="c in contactInfo" :key="c.label" class="footer-text">{{ c.label }}: {{ c.value }}</span>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-bottom-inner">
        <span>&copy; 2026 Prerender Shield · MIT License</span>
        <span class="icp">蜀ICP备2024067109号</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { margin-top: 96px; border-top: 1px solid var(--border-subtle); background: rgba(5, 8, 12, 0.5); }
.footer-inner {
  max-width: 1180px; margin: 0 auto; padding: 52px 28px 40px;
  display: flex; gap: 56px; flex-wrap: wrap; justify-content: space-between;
}
.footer-brand { flex: 1 1 320px; min-width: 260px; max-width: 420px; }
.brand-line { display: flex; align-items: center; gap: 10px; font-size: 0.95rem; font-weight: 650; letter-spacing: -0.02em; color: var(--text-primary); margin-bottom: 10px; }
.footer-tagline { font-size: 0.86rem; color: var(--text-tertiary); margin-bottom: 16px; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tags .tag { font-size: 0.72rem; padding: 2px 9px; }

.footer-cols { display: flex; gap: 48px; flex-wrap: wrap; }
.footer-section { display: flex; flex-direction: column; gap: 8px; min-width: 104px; }
.footer-section h4 {
  font-size: 0.7rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em;
  color: var(--text-tertiary); margin-bottom: 4px;
}
.footer-link, .footer-text { font-size: 0.85rem; color: var(--text-secondary); text-decoration: none; line-height: 1.5; }
.footer-link:hover { color: var(--text-primary); }
.footer-text { color: var(--text-tertiary); }

.footer-bottom { border-top: 1px solid var(--border-subtle); }
.footer-bottom-inner {
  max-width: 1180px; margin: 0 auto; padding: 16px 28px;
  display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap;
  font-size: 0.78rem; color: var(--text-tertiary);
  font-family: var(--font-mono);
}

@media (max-width: 768px) {
  .footer { margin-top: 64px; }
  .footer-inner { padding: 36px 18px 28px; gap: 32px; flex-direction: column; }
  .footer-cols { gap: 28px; justify-content: space-between; }
  .footer-bottom-inner { padding: 14px 18px; }
}
</style>
