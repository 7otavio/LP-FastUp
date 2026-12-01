import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { fileURLToPath, URL } from 'node:url';

/**
 * Envolve cada <table> do Markdown num container rolável e focável, para a
 * tabela não espremer as colunas no celular.
 */
function rehypeTableWrap() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      if (child.type === 'element' && child.tagName === 'table') {
        return {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'], tabIndex: 0, role: 'region', ariaLabel: 'Tabela (role para o lado no celular)' },
          children: [child],
        };
      }
      walk(child);
      return child;
    });
  };
  return (tree) => walk(tree);
}

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://sejafastup.com.br',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
    rehypePlugins: [rehypeTableWrap],
  },
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
  },
});
