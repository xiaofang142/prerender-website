<template>
  <button
    class="lang-switch"
    type="button"
    :aria-label="$t('nav.language')"
    @click="toggle"
  >{{ current === 'zh' ? 'EN' : '中' }}</button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getLocale, setLocale, type Locale } from '../i18n'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const current = computed(() => getLocale())

function toggle() {
  const next: Locale = current.value === 'zh' ? 'en' : 'zh'
  setLocale(next)
  locale.value = next
}
</script>

<style scoped>
.lang-switch {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-default);
  color: var(--text-secondary);
  font-size: 0.72rem;
  font-weight: 500;
  height: 30px;
  min-width: 36px;
  padding: 0 8px;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-mono, monospace);
  transition: border-color var(--transition-fast), color var(--transition-fast), background var(--transition-fast);
}
.lang-switch:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.05);
}
</style>
