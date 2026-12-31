/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '@prerender/design-tokens' {
  export const colors: Record<string, string>
  export const typography: Record<string, unknown>
  export const spacing: Record<string, number>
  export const radii: Record<string, number>
  export const shadows: Record<string, string>
  export const breakpoints: Record<string, number>
  export const transitions: Record<string, string>
  export const zIndex: Record<string, number>
  export const pollingIntervals: Record<string, number>
  export function tokensToCssVars(prefix?: string): string
  export function installTokens(styleTarget?: HTMLStyleElement): void
}
