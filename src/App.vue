<script setup lang="ts">
import { watch } from "vue";
import { RouterView } from "vue-router";
import NavBar from "./components/NavBar.vue";
import Footer from "./components/Footer.vue";
import router, { applyRouteMeta } from "./router";
import { getLocale } from "./i18n";

// 语言切换后按新 locale 重建当前路由的 <title>/meta 描述
watch(getLocale, () => {
  applyRouteMeta(router.currentRoute.value);
});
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
/* 全局样式（reset/容器/卡片/按钮等）统一由 styles/main.css 提供，此处仅保留布局骨架 */
#app {
  min-height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);
}
main {
  min-height: calc(100vh - 70px - 200px);
  padding: 20px 0;
  width: 100%;
}
main > * { display: block; width: 100%; }

h1, h2, h3, h4 { color: var(--text-primary); margin-bottom: 12px; }
</style>
