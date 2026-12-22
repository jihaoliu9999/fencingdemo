import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * `vite build --mode embed` folds the script and stylesheet into index.html so
 * the site can be reviewed inside a sandboxed frame. Normal builds skip this.
 */
function inlineIntoHtml(): Plugin {
  return {
    name: 'inline-into-html',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html']
      if (html?.type !== 'asset') return
      let source = String(html.source)
      for (const [name, file] of Object.entries(bundle)) {
        if (file.type === 'chunk') {
          source = source.replace(/<script type="module"[^>]*src="[^"]*"[^>]*><\/script>/, '')
          const code = file.code.replaceAll('</script', '<\\/script')
          source = source.replace('</body>', () => `<script type="module">${code}</script></body>`)
          delete bundle[name]
        } else if (name.endsWith('.css')) {
          source = source.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${file.source}</style>`)
          delete bundle[name]
        }
      }
      html.source = source
    },
  }
}

export default defineConfig(({ mode }) => {
  const embed = mode === 'embed'
  return {
    // Set BASE_PATH when the site is served from a subfolder, as on GitHub Pages.
    base: embed ? './' : (process.env.BASE_PATH ?? '/'),
    plugins: [react(), ...(embed ? [inlineIntoHtml()] : [])],
    build: embed ? { assetsInlineLimit: 1_000_000, cssCodeSplit: false } : {},
  }
})
