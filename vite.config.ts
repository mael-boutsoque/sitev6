import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { flimsy } from 'flimsy-dev/vite'
import { defineConfig, type Plugin } from 'vite'

import { build, readContent, WORKBOOK_PATH } from './scripts/build-content.mjs'

/**
 * Keeps the site in sync with content/portfolio.xlsx:
 * - regenerates src/data/content.generated.ts and reloads the page when the
 *   workbook is saved during `pnpm dev`;
 * - injects the workbook's `site.title` into index.html.
 */
function portfolioContent(): Plugin {
  let timer: ReturnType<typeof setTimeout> | undefined

  return {
    name: 'portfolio-content',
    configureServer(server) {
      const workbook = path.resolve(WORKBOOK_PATH)
      server.watcher.add(workbook)

      const onWorkbookChange = (changed: string) => {
        if (path.resolve(changed) !== workbook) return
        clearTimeout(timer)
        timer = setTimeout(() => {
          try {
            build()
            server.config.logger.info('[content] portfolio.xlsx → src/data/content.generated.ts')
            server.ws.send({ type: 'full-reload' })
          } catch (error) {
            server.config.logger.error(
              `[content] ${error instanceof Error ? error.message : String(error)}`,
            )
          }
        }, 150)
      }

      server.watcher.on('change', onWorkbookChange)
      server.watcher.on('add', onWorkbookChange)
    },
    transformIndexHtml(html) {
      try {
        const title = readContent().texts['site.title']?.trim()
        if (!title) return html
        const escaped = title
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
        return html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escaped}</title>`)
      } catch {
        return html
      }
    },
  }
}

// https://vite.dev/config/
// On GitHub Pages a project site lives under /<repo>/: the deploy workflow sets
// BASE_PATH (e.g. "/sitev6/"), so built asset and public/ URLs get that prefix.
// Local dev, preview and a user site (pseudo.github.io) keep the root "/".
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [portfolioContent(), flimsy(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
