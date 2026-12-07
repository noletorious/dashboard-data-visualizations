import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { getThemeInitScript, PALETTES } from '@noletorious/ui'
import { defineConfig, type Plugin } from 'vite'

const STORAGE_KEY = 'app-theme' // keep in sync with ThemeProvider in src/main.tsx

/**
 * Inline script in <head>: applies the saved mode and palette before first paint.
 * `?palette=ocean` saves that palette first, then drops the parameter from the address.
 */
function themeScript(): Plugin {
  const ids = JSON.stringify(PALETTES.map((p) => p.id))
  const fromLink = `(function () {
  try {
    var url = new URL(location.href);
    var palette = url.searchParams.get('palette');
    if (${ids}.indexOf(palette) < 0) return;
    localStorage.setItem('${STORAGE_KEY}-palette', palette);
    url.searchParams.delete('palette');
    history.replaceState(null, '', url);
  } catch (e) {}
})();`
  return {
    name: 'theme-init-script',
    transformIndexHtml: () => [
      { tag: 'script', children: fromLink + getThemeInitScript(STORAGE_KEY), injectTo: 'head' },
    ],
  }
}

export default defineConfig({
  plugins: [react(), themeScript()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
