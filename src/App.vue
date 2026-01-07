<script setup lang="ts">
import { RouterView } from "vue-router";
import NavBar from "./components/NavBar.vue";
import Footer from "./components/Footer.vue";
// 引入赛博主题样式
import "./assets/styles/cyber-theme.scss";
</script>

<template>
  <div id="app">
    <NavBar />
    <main>
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<style>
#app {
  min-height: 100vh;
  background: linear-gradient(135deg, var(--cyber-bg-dark) 0%, var(--cyber-bg-darker) 100%);
  color: var(--cyber-text-primary);
}

main {
  min-height: calc(100vh - 70px - 200px);
  padding: 20px 0;
  width: 100%;
}

main > * {
  display: block;
  width: 100%;
}

body {
  margin: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: var(--cyber-bg-dark);
  color: var(--cyber-text-primary);
  overflow-x: hidden;
}

/* 全局链接样式 */
a {
  color: var(--cyber-primary);
  text-decoration: none;
  transition: all 0.3s ease;
}

a:hover {
  color: var(--cyber-accent);
  text-shadow: var(--cyber-glow);
}

/* 全局标题样式 */
h1, h2, h3, h4, h5, h6 {
  color: var(--cyber-text-primary);
  margin-bottom: 1rem;
}

/* 容器样式 */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 按钮样式 */
.cyber-button {
  background: transparent;
  border: 2px solid var(--cyber-primary);
  color: var(--cyber-primary);
  padding: 12px 24px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.cyber-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(0, 255, 136, 0.2), transparent);
  transition: left 0.5s ease;
}

.cyber-button:hover {
  background: var(--cyber-primary);
  color: var(--cyber-bg-dark);
  box-shadow: 0 0 20px var(--cyber-primary);
  transform: translateY(-2px);
}

.cyber-button:hover::before {
  left: 100%;
}

/* 渐变文本 */
.gradient-text {
  background: linear-gradient(45deg, var(--cyber-primary), var(--cyber-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* 赛博卡片 */
.cyber-card {
  background: rgba(26, 26, 46, 0.8);
  backdrop-filter: blur(10px);
  border: var(--cyber-border);
  border-radius: 8px;
  padding: 2rem;
  margin: 1rem 0;
  transition: all 0.3s ease;
}

.cyber-card:hover {
  box-shadow: 0 0 20px var(--cyber-primary);
  transform: translateY(-2px);
}
</style>