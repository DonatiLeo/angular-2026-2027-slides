import { defineConfig } from '@slidev/types'

export default defineConfig({
  title: 'Introduction à Angular, NodeJS, Express, MongoDB, Cloud',
  theme: 'default',
  colorSchema: 'dark',
  aspectRatio: '16/9',
  canvasWidth: 960,
  highlighter: 'shiki',
  themeConfig: {
    primary: '#009688',
  },
  fonts: {
    sans: 'Arial, Helvetica, sans-serif',
    mono: 'Courier New, ui-monospace, monospace',
  },
  drawings: {
    persist: false,
  },
})
