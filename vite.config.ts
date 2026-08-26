import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// 共享包根目录（prerender-offcial-website 的上一级即 prerender/）
const sharedRoot = resolve(__dirname, '..')

export default defineConfig({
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
