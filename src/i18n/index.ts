import { createI18n } from 'vue-i18n'

// 按页面拆分的 locale 模块，避免单文件膨胀与合并冲突
import commonZh from './locales/zh/common.json'
import commonEn from './locales/en/common.json'
import navZh from './locales/zh/nav.json'
import navEn from './locales/en/nav.json'
import homeZh from './locales/zh/home.json'
import homeEn from './locales/en/home.json'
import openSourceZh from './locales/zh/openSource.json'
import openSourceEn from './locales/en/openSource.json'
import painPointsZh from './locales/zh/painPoints.json'
import painPointsEn from './locales/en/painPoints.json'
import techPrincipleZh from './locales/zh/techPrinciple.json'
import techPrincipleEn from './locales/en/techPrinciple.json'
import featuresZh from './locales/zh/features.json'
import featuresEn from './locales/en/features.json'
import techDocZh from './locales/zh/techDoc.json'
import techDocEn from './locales/en/techDoc.json'
import competitorComparisonZh from './locales/zh/competitorComparison.json'
import competitorComparisonEn from './locales/en/competitorComparison.json'
import installationZh from './locales/zh/installation.json'
import installationEn from './locales/en/installation.json'
import seoEngineZh from './locales/zh/seoEngine.json'
import seoEngineEn from './locales/en/seoEngine.json'
import changelogZh from './locales/zh/changelog.json'
import changelogEn from './locales/en/changelog.json'
import seoZh from './locales/zh/seo.json'
import seoEn from './locales/en/seo.json'

export type Locale = 'zh' | 'en'

const LOCALE_KEY = 'prerender.locale'

function detectLocale(): Locale {
  const saved = localStorage.getItem(LOCALE_KEY)
  if (saved === 'zh' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'zh',
  messages: {
    zh: {
      common: commonZh,
      nav: navZh,
      home: homeZh,
      openSource: openSourceZh,
      painPoints: painPointsZh,
      techPrinciple: techPrincipleZh,
      features: featuresZh,
      techDoc: techDocZh,
      competitorComparison: competitorComparisonZh,
      installation: installationZh,
      seoEngine: seoEngineZh,
      changelog: changelogZh,
      seo: seoZh,
    },
    en: {
      common: commonEn,
      nav: navEn,
      home: homeEn,
      openSource: openSourceEn,
      painPoints: painPointsEn,
      techPrinciple: techPrincipleEn,
      features: featuresEn,
      techDoc: techDocEn,
      competitorComparison: competitorComparisonEn,
      installation: installationEn,
      seoEngine: seoEngineEn,
      changelog: changelogEn,
      seo: seoEn,
    },
  },
})

/** 切换语言并持久化，同时更新 <html lang> */
export function setLocale(locale: Locale) {
  ;(i18n.global.locale as unknown as { value: Locale }).value = locale
  localStorage.setItem(LOCALE_KEY, locale)
  document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
}

export function getLocale(): Locale {
  return (i18n.global.locale as unknown as { value: Locale }).value
}

export default i18n
