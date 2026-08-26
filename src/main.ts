import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n, { getLocale } from './i18n'
import { installTokens } from '@prerender/design-tokens'

import './styles/main.css'

// 运行时注入共享设计令牌（静态 CSS 变量兜底之上的单一数据源）
installTokens()

const app = createApp(App)
app.use(router)
app.use(i18n)
app.mount('#app')

// 初始化 <html lang> 与检测到的语言一致
document.documentElement.lang = getLocale() === 'zh' ? 'zh-CN' : 'en'
