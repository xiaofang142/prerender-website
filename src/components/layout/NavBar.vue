<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeIndex = ref('1')

const menuItems = [
  { index: '1', name: '首页', path: '/' },
  { index: '2', name: '技术原理', path: '/technology' },
  { index: '3', name: '安装指南', path: '/installation' },
  { index: '4', name: '文档', path: '/documentation' },
  { index: '5', name: '版本', path: '/versions' },
  { index: '6', name: '联系我们', path: '/contact' }
]

const handleSelect = (path: string) => {
  router.push(path)
}
</script>

<template>
  <nav class="cyber-navbar">
    <div class="nav-container">
      <div class="nav-brand">
        <span class="brand-logo cyber-glow">🛡️</span>
        <span class="brand-text">Prerender Shield</span>
      </div>
      
      <ul class="nav-menu">
        <li 
          v-for="item in menuItems" 
          :key="item.index"
          :class="['nav-item', { active: activeIndex === item.index }]"
          @click="handleSelect(item.path)"
        >
          {{ item.name }}
        </li>
      </ul>
      
      <div class="nav-actions">
        <button class="cyber-button primary">快速开始</button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.cyber-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(10, 10, 15, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 255, 136, 0.3);
  z-index: 1000;
  height: 80px;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 100%;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: bold;
}

.brand-logo {
  font-size: 2rem;
}

.brand-text {
  background: linear-gradient(45deg, var(--cyber-primary), var(--cyber-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-item {
  padding: 0.5rem 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 4px;
  
  &:hover {
    background: rgba(0, 255, 136, 0.1);
    color: var(--cyber-primary);
  }
  
  &.active {
    background: rgba(0, 255, 136, 0.2);
    color: var(--cyber-primary);
    box-shadow: 0 0 10px var(--cyber-primary);
  }
}

.cyber-button {
  background: linear-gradient(45deg, var(--cyber-primary), var(--cyber-secondary));
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  color: var(--cyber-bg-dark);
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 136, 0.4);
  }
  
  &.primary {
    background: linear-gradient(45deg, var(--cyber-primary), var(--cyber-secondary));
  }
}

@media (max-width: 768px) {
  .nav-menu {
    display: none;
  }
}
</style>