/**
 * GitHub Pages 静态托管补充产物：
 * - 404.html：SPA 深链回退（Pages 对未知路径返回 404.html，由前端路由接管）
 * - .nojekyll：跳过 Jekyll 处理，保留 Vite 生成的 assets 目录
 */
import { copyFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const index = resolve(dist, 'index.html')

if (!existsSync(index)) {
  console.error('dist/index.html not found — run `vite build` first')
  process.exit(1)
}

mkdirSync(dist, { recursive: true })
copyFileSync(index, resolve(dist, '404.html'))
writeFileSync(resolve(dist, '.nojekyll'), '')

console.log('[spa-fallback] wrote dist/404.html and dist/.nojekyll')
