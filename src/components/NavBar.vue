<script setup lang="ts">
import { ref } from 'vue'
import LanguageSwitcher from './LanguageSwitcher.vue'

const isMenuOpen = ref(false)
</script>

<template>
  <header class="navbar">
    <div class="nav-inner">
      <router-link to="/" class="brand" aria-label="Prerender Shield">
        <svg class="brand-mark" width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="26" height="26" rx="7" fill="#0e1a16" stroke="rgba(69,227,164,.5)"/>
          <path d="M8.5 9.5L14 6.5l5.5 3v5.2c0 3.4-2.2 6-5.5 7.3-3.3-1.3-5.5-3.9-5.5-7.3V9.5z" stroke="#45e3a4" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M11.2 13.6l2 2 3.8-4" stroke="#f3f5f9" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="brand-text">Prerender<span class="brand-light">Shield</span></span>
      </router-link>

      <nav class="nav-links" :class="{ open: isMenuOpen }" aria-label="主导航" @click="isMenuOpen = false">
        <router-link to="/" class="nav-link" exact-active-class="is-active">{{ $t('nav.home') }}</router-link>
        <router-link to="/features" class="nav-link">{{ $t('nav.features') }}</router-link>
        <router-link to="/pain-points" class="nav-link">{{ $t('nav.painPoints') }}</router-link>
        <router-link to="/tech-principle" class="nav-link">{{ $t('nav.techPrinciple') }}</router-link>
        <router-link to="/competitor-comparison" class="nav-link">{{ $t('nav.comparison') }}</router-link>
        <router-link to="/open-source" class="nav-link">{{ $t('nav.openSource') }}</router-link>
        <router-link to="/installation" class="nav-link">{{ $t('nav.installation') }}</router-link>
        <router-link to="/tech-doc" class="nav-link">{{ $t('nav.docs') }}</router-link>
        <router-link to="/seo" class="nav-link">{{ $t('nav.seo') }}</router-link>
        <router-link to="/changelog" class="nav-link">{{ $t('nav.changelog') }}</router-link>
        <span class="nav-divider" aria-hidden="true"></span>
        <a href="https://github.com/xiaofang142/PrerenderShield" target="_blank" rel="noopener" class="nav-link nav-github">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 015.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>
          <span>GitHub</span>
        </a>
        <LanguageSwitcher />
      </nav>

      <button class="menu-btn" :aria-expanded="isMenuOpen" :aria-label="$t('nav.toggleMenu')" @click="isMenuOpen = !isMenuOpen">
        <span :class="{ open: isMenuOpen }"></span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky; top: 0; z-index: 100;
  background: rgba(8, 11, 16, 0.72);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  border-bottom: 1px solid var(--border-subtle);
}
.nav-inner {
  max-width: 1180px; margin: 0 auto; padding: 0 28px;
  height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 18px;
}

.brand { display: inline-flex; align-items: center; gap: 10px; color: var(--text-primary); text-decoration: none; flex: 0 0 auto; }
.brand-mark { display: block; }
.brand-text { font-size: 0.96rem; font-weight: 650; letter-spacing: -0.02em; white-space: nowrap; }
.brand-light { color: var(--text-secondary); font-weight: 450; margin-left: 3px; }

.nav-links { display: flex; align-items: center; gap: 2px; }
.nav-link {
  color: var(--text-secondary); text-decoration: none;
  font-size: 0.83rem; font-weight: 450; white-space: nowrap;
  padding: 7px 10px; border-radius: 8px;
  transition: color var(--transition-fast), background var(--transition-fast);
}
.nav-link:hover { color: var(--text-primary); background: rgba(255, 255, 255, 0.045); }
.nav-link.router-link-active, .nav-link.is-active { color: var(--text-primary); background: rgba(255, 255, 255, 0.065); }
.nav-divider { width: 1px; height: 16px; background: var(--border-default); margin: 0 8px; }
.nav-github { display: inline-flex; align-items: center; gap: 6px; }

.menu-btn {
  display: none; width: 38px; height: 38px; border-radius: 9px;
  border: 1px solid var(--border-default); background: rgba(255, 255, 255, 0.02);
  position: relative; cursor: pointer; flex: 0 0 auto;
}
.menu-btn span, .menu-btn span::before, .menu-btn span::after {
  position: absolute; left: 50%; width: 16px; height: 1.5px; background: var(--text-primary);
  border-radius: 2px; transform: translateX(-50%); transition: transform 0.2s ease, opacity 0.2s ease;
}
.menu-btn span { top: 50%; margin-top: -0.75px; }
.menu-btn span::before, .menu-btn span::after { content: ''; left: 0; transform: none; }
.menu-btn span::before { top: -5px; }
.menu-btn span::after { top: 5px; }
.menu-btn span.open { background: transparent; }
.menu-btn span.open::before { top: 0; transform: rotate(45deg); }
.menu-btn span.open::after { top: 0; transform: rotate(-45deg); }

@media (max-width: 1080px) {
  .nav-links { gap: 0; }
  .nav-link { padding: 7px 7px; font-size: 0.8rem; }
  .nav-github span { display: none; }
}
@media (max-width: 900px) {
  .nav-links {
    display: none; position: fixed; top: 64px; left: 0; right: 0; bottom: 0;
    flex-direction: column; align-items: stretch; gap: 2px;
    padding: 18px 20px 32px; overflow-y: auto;
    background: rgba(8, 11, 16, 0.97);
    backdrop-filter: blur(18px);
    border-top: 1px solid var(--border-subtle);
  }
  .nav-links.open { display: flex; }
  .nav-link { font-size: 1rem; padding: 13px 12px; border-radius: 10px; }
  .nav-github span { display: inline; }
  .nav-divider { display: none; }
  .menu-btn { display: block; }
}
</style>
