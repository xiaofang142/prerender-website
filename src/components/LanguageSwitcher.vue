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
  background: none;
  border: 1px solid var(--border-color);
  color: var(--text-muted);
  font-size: 0.8rem;
  padding: 2px 8px;
  cursor: pointer;
  font-family: var(--font-mono, monospace);
}
.lang-switch:hover {
  border-color: var(--accent);
  color: var(--accent);
}
</style>
