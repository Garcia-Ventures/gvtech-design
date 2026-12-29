import { resolve } from 'node:path';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  define: {
    global: 'window',
    __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production'),
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: [
      {
        find: /^react-native$/,
        replacement: resolve(import.meta.dirname, 'src/lib/react-native-shim.js'),
      },
      {
        find: /^react-native\/(.*)$/,
        replacement: resolve(import.meta.dirname, 'src/lib/react-native-shim.js'),
      },
      {
        find: /^lucide-react-native$/,
        replacement: resolve(import.meta.dirname, 'src/lib/lucide-react-native-shim.ts'),
      },
      {
        find: /^@react-native-community\/datetimepicker$/,
        replacement: resolve(import.meta.dirname, 'src/lib/react-native-shim.js'),
      },
      // shadcn emits `@/./<sibling>` + `@/hooks/*` imports inside packages/ui-web/src
      // (see its components.json aliases). These must resolve to ui-web, and are
      // listed before the generic `@` rule because first match wins.
      {
        find: /^@\/\.\//,
        replacement: `${resolve(import.meta.dirname, '../../packages/ui-web/src')}/`,
      },
      {
        find: /^@\/hooks\/use-mobile/,
        replacement: resolve(import.meta.dirname, '../../packages/ui-web/src/hooks/use-mobile.ts'),
      },
      { find: '@', replacement: resolve(import.meta.dirname, './src') },
      { find: '@gv-tech/design-tokens', replacement: resolve(import.meta.dirname, '../../packages/design-tokens/src') },
      { find: '@gv-tech/ui-core', replacement: resolve(import.meta.dirname, '../../packages/ui-core/src') },
      { find: '@gv-tech/ui-web', replacement: resolve(import.meta.dirname, '../../packages/ui-web/src') },
      { find: '@gv-tech/ui-native', replacement: resolve(import.meta.dirname, '../../packages/ui-native/src') },
    ],
    extensions: ['.web.tsx', '.tsx', '.ts', '.js'],
  },
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: {
        '.js': 'jsx',
        '.mjs': 'jsx',
      },
    },
    include: ['react-native-web', 'react-native-reanimated', 'react-native-svg', 'lucide-react', '@rn-primitives/**/*'],
  },
  build: {
    outDir: 'dist-site',
    emptyOutDir: true,
    rolldownOptions: {
      moduleTypes: {
        '.js': 'jsx',
        '.mjs': 'jsx',
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('axe-core')) {
              return 'axe';
            }
            if (id.includes('react-docgen')) {
              return 'docgen';
            }
            return 'vendor';
          }
        },
      },
    },
  },
});
