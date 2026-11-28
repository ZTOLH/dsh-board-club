import { defineConfig } from 'tsdown'

export default defineConfig([
  {
    name: 'host',
    entry: { index: 'src/index.ts' },
    format: 'esm',
    platform: 'node',
    outDir: 'lib',
    fixedExtension: true,
    outExtensions: () => ({ js: '.js' }),
    dts: false,
    clean: false,
    sourcemap: true,
    deps: { neverBundle: ['@deepseek-ai/cordis', '@deepseek-ai/dsh-host-webserver', '@deepseek-ai/dsh-llm'] },
  },
  {
    name: 'client',
    entry: { client: 'src/client/index.tsx' },
    format: 'cjs',
    platform: 'browser',
    outDir: '.build/client',
    fixedExtension: true,
    outExtensions: () => ({ js: '.cjs' }),
    dts: false,
    clean: false,
    sourcemap: false,
    minify: true,
    deps: { alwaysBundle: [/.*/], neverBundle: ['react', 'react/jsx-runtime'] },
  },
])
