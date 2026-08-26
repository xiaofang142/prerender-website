/**
 * i18n locale 完整性守护测试。
 *
 * 背景: 翻译 key 在 zh/en 间漂移不会导致构建失败，只会在运行时把 raw key
 * 渲染给用户（真实发生过的事故）。此测试确保任何 locale 提交前 key 结构
 * 完全对齐，杜绝该类缺陷回归。
 */
import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { join, basename } from 'node:path'

const LOCALES_ROOT = join(__dirname, 'i18n/locales')

function loadNamespaceFiles(langDir: string): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const f of readdirSync(langDir)) {
    if (!f.endsWith('.json')) continue
    const ns = basename(f, '.json')
    out[ns] = JSON.parse(readFileSync(join(langDir, f), 'utf-8'))
  }
  return out
}

/** 收集嵌套对象的全部叶子路径（数组按下标展开） */
function leafPaths(obj: unknown, prefix = ''): string[] {
  if (obj === null || typeof obj !== 'object') return [prefix]
  if (Array.isArray(obj)) {
    return obj.flatMap((v, i) => leafPaths(v, `${prefix}[${i}]`))
  }
  return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
    leafPaths(v, prefix ? `${prefix}.${k}` : k)
  )
}

const langs = readdirSync(LOCALES_ROOT).filter((d) => !d.startsWith('.'))
const reference = 'zh'

describe('i18n locale integrity', () => {
  it('reference locale (zh) exists with namespaces', () => {
    const zh = loadNamespaceFiles(join(LOCALES_ROOT, reference))
    expect(Object.keys(zh).length).toBeGreaterThan(0)
  })

  it.each(langs.filter((l) => l !== reference))(
    'locale "%s" keys match zh exactly',
    (lang) => {
      const refPaths = Object.entries(loadNamespaceFiles(join(LOCALES_ROOT, reference))).flatMap(
        ([ns, data]) => leafPaths(data).map((p) => `${ns}.${p}`)
      )
      const langPaths = Object.entries(loadNamespaceFiles(join(LOCALES_ROOT, lang))).flatMap(
        ([ns, data]) => leafPaths(data).map((p) => `${ns}.${p}`)
      )

      const missingInLang = refPaths.filter((p) => !langPaths.includes(p))
      const extraInLang = langPaths.filter((p) => !refPaths.includes(p))

      expect(missingInLang, `${lang} 缺少的 key`).toEqual([])
      expect(extraInLang, `${lang} 多出的 key`).toEqual([])
    }
  )

  it('no untranslated empty strings in any locale', () => {
    for (const lang of langs) {
      const empties: string[] = []
      for (const [ns, data] of Object.entries(loadNamespaceFiles(join(LOCALES_ROOT, lang)))) {
        // 递归遍历，直接收集空值路径（避免按路径字符串二次解析的边界问题）
        const walk = (node: unknown, prefix: string) => {
          if (node === null || typeof node !== 'object') {
            if (typeof node === 'string' && node.trim() === '') empties.push(`${ns}.${prefix}`)
            return
          }
          if (Array.isArray(node)) {
            node.forEach((v, i) => walk(v, `${prefix}[${i}]`))
          } else {
            for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
              walk(v, prefix ? `${prefix}.${k}` : k)
            }
          }
        }
        walk(data, '')
      }
      expect(empties, `${lang} 存在空翻译值`).toEqual([])
    }
  })
})
