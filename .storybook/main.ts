import type { StorybookConfig } from '@storybook/angular-vite';
import type { Plugin } from 'vite';

// The library loads fonts and images from the site root (/assets/), but the
// static build may be served from a subpath such as GitHub Pages. Built CSS
// lives in assets/ next to fonts/ and images/; JS resolves against iframe.html.
const relativeAssetUrls: Plugin = {
  name: 'inbo-relative-asset-urls',
  apply: 'build',
  generateBundle(_options, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.type === 'asset' && file.fileName.endsWith('.css')) {
        file.source = String(file.source).replaceAll('url(/assets/', 'url(./');
      } else if (file.type === 'chunk') {
        file.code = file.code.replaceAll('"/assets/images/', '"assets/images/');
      }
    }
  },
};

const config: StorybookConfig = {
  stories: ['../projects/ng-inbo/src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/angular-vite',
    options: {
      // The builtin run only fires when documentation.json is absent, so edits
      // to doc comments would never show up. The docs:json script owns it.
      compodoc: false,
    },
  },
  // Mirrors the demo-app asset mapping so the Flanders @font-face urls resolve.
  staticDirs: [{ from: '../projects/ng-inbo/assets', to: '/assets' }],
  viteFinal: async viteConfig => ({
    ...viteConfig,
    plugins: [...(viteConfig.plugins ?? []), relativeAssetUrls],
    css: {
      ...viteConfig.css,
      preprocessorOptions: {
        ...viteConfig.css?.preprocessorOptions,
        scss: {
          // The theme resolves '@angular/material' and its own partials by name.
          loadPaths: [
            'node_modules',
            'projects/ng-inbo',
            'projects/ng-inbo/styles/inbo-theme/partials',
          ],
        },
      },
    },
  }),
};

export default config;
