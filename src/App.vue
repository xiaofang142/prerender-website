<script setup lang="ts">
import { RouterView } from "vue-router";
import NavBar from "./components/NavBar.vue";
import Footer from "./components/Footer.vue";
import "./styles/main.css";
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
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }

.gradient-text {
  background: linear-gradient(135deg, var(--accent), var(--accent-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.cyber-button {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 10px 20px; border: 1px solid var(--border-color);
  background: transparent; color: var(--text-primary);
  font-size: 0.9rem; cursor: pointer; text-decoration: none;
  transition: all 0.2s;
}
.cyber-button:hover { border-color: var(--accent); color: var(--accent); }
.cyber-button.secondary { border-color: var(--border-color); }
.cyber-button.secondary:hover { border-color: var(--accent-blue); color: var(--accent-blue); }

.cyber-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: 24px;
  transition: border-color 0.2s;
}
.cyber-card:hover { border-color: var(--accent-dim); }
</style>
