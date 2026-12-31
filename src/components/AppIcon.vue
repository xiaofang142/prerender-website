<script setup lang="ts">
interface Props {
  name: string
  size?: number
}
defineProps<Props>()

// 24×24 线性图标（stroke 风格），保持视觉统一，避免 emoji
const paths: Record<string, string[]> = {
  shield: ['M12 3l7 3v5c0 4.5-2.9 7.8-7 9-4.1-1.2-7-4.5-7-9V6l7-3z', 'M9 12l2 2 4-4'],
  render: ['M4 5h16v11H4z', 'M8 20h8', 'M12 16v4', 'M8 9l2.5 2L8 13', 'M13 13h3'],
  search: ['M10.5 17a6.5 6.5 0 100-13 6.5 6.5 0 000 13z', 'M15.5 15.5L20 20'],
  lock: ['M6 10h12v10H6z', 'M9 10V7a3 3 0 016 0v3'],
  chart: ['M4 20h16', 'M7 16v-5', 'M12 16V6', 'M17 16v-8'],
  terminal: ['M4 5h16v14H4z', 'M8 10l2.5 2L8 14', 'M12.5 14H16'],
  github: ['M9 19c-4 1.4-4-2.1-6-2.6', 'M15 21v-3.4c0-1 .1-1.4-.5-2 2.8-.3 5.7-1.4 5.7-6.2a4.8 4.8 0 00-1.3-3.3 4.5 4.5 0 00-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 00-6 0C7 2.5 6 2.8 6 2.8a4.5 4.5 0 00-.1 3.3A4.8 4.8 0 004.6 9.4c0 4.8 2.9 5.9 5.7 6.2-.6.6-.5 1.1-.5 2V21'],
  arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
  check: ['M5 12.5l4.5 4.5L19 7'],
  x: ['M6 6l12 12', 'M18 6L6 18'],
  alert: ['M12 4l9 16H3L12 4z', 'M12 10v4', 'M12 17.5v.01'],
  copy: ['M9 9h10v10H9z', 'M5 15V5h10'],
  database: ['M5 7c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3z', 'M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7', 'M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5'],
  zap: ['M13 3L5 14h6l-1 7 8-11h-6l1-7z'],
  globe: ['M12 21a9 9 0 100-18 9 9 0 000 18z', 'M3 12h18', 'M12 3c2.5 2.5 3.8 5.6 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z'],
  route: ['M4 6h6l4 6h6', 'M16 4l4 2-4 2', 'M4 18h6l2-3'],
  book: ['M5 4h9a3 3 0 013 3v13H8a3 3 0 01-3-3V4z', 'M5 17a3 3 0 013-3h9'],
  layers: ['M12 3l9 5-9 5-9-5 9-5z', 'M3 13l9 5 9-5', 'M3 17l9 5 9-5'],
  compass: ['M12 21a9 9 0 100-18 9 9 0 000 18z', 'M15.5 8.5l-2 5-5 2 2-5 5-2z'],
  code: ['M8 8l-4 4 4 4', 'M16 8l4 4-4 4', 'M13.5 5l-3 14'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  external: ['M14 5h5v5', 'M19 5l-9 9', 'M11 5H5v14h14v-6'],
}
</script>

<template>
  <svg
    :width="size || 20"
    :height="size || 20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="app-icon"
  >
    <path v-for="(d, i) in paths[name] || paths.shield" :key="i" :d="d" />
  </svg>
</template>

<style scoped>
.app-icon { display: block; flex: 0 0 auto; }
</style>
