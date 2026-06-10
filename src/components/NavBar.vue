<script setup lang="ts">
import { ref } from 'vue'
const isMenuOpen = ref(false)
</script>

<template>
  <nav class="navbar">
    <div class="nav-inner">
      <router-link to="/" class="brand">
        <span class="brand-icon">⎔</span>
        <span class="brand-text">Prerender Shield</span>
      </router-link>

      <div class="nav-links" :class="{ open: isMenuOpen }">
        <router-link to="/" class="nav-link">首页</router-link>
        <router-link to="/installation" class="nav-link">安装</router-link>
        <router-link to="/features" class="nav-link">功能</router-link>
        <router-link to="/competitor-comparison" class="nav-link">对比</router-link>
        <router-link to="/tech-doc" class="nav-link">文档</router-link>
      </div>

      <button class="menu-btn" @click="isMenuOpen = !isMenuOpen">☰</button>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  position: sticky; top: 0; z-index: 100;
}
.nav-inner {
  max-width: 1200px; margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between;
  height: 56px; padding: 0 20px;
}
.brand { display: flex; align-items: center; gap: 8px; color: var(--text-primary); text-decoration: none; }
.brand-icon { font-size: 1.3rem; }
.brand-text { font-size: 1rem; font-weight: 600; }

.nav-links { display: flex; gap: 24px; }
.nav-link {
  color: var(--text-muted); text-decoration: none; font-size: 0.9rem;
  padding: 4px 0; border-bottom: 1px solid transparent; transition: all 0.2s;
}
.nav-link:hover, .router-link-active { color: var(--text-primary); border-bottom-color: var(--accent); }

.menu-btn { display: none; background: none; border: none; color: var(--text-primary); font-size: 1.3rem; cursor: pointer; }

@media (max-width: 768px) {
  .nav-links {
    display: none; position: absolute; top: 56px; left: 0; right: 0;
    flex-direction: column; background: var(--bg-secondary);
    border-bottom: 1px solid var(--border-color); padding: 12px 20px;
  }
  .nav-links.open { display: flex; }
  .menu-btn { display: block; }
}
</style>
