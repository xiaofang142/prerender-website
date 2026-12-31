import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// 共享包根目录（prerender-offcial-website 的上一级即 prerender/）
const sharedRoot = resolve(__dirname, '..')

export default defineConfig({
  // GitHub Pages 项目站点部署在子路径下时通过 BASE_PATH 注入，本地/官网保持根路径
  base: process.env.BASE_PATH || '/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      // 共享设计令牌直连源码
      '@prerender/design-tokens': resolve(sharedRoot, 'packages/design-tokens/src/main.ts')
    }
  },
  server: {
    port: 3000,
    host: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
})
