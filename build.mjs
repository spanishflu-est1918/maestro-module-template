/**
 * Build script for external modules
 *
 * Bundles the module as CommonJS with externals marked external.
 * The output can be dropped into ~/.maestro/modules/
 */

import * as esbuild from 'esbuild';
import * as fs from 'fs';
import * as path from 'path';

// Externals that Maestro provides at runtime
const maestroExternals = [
  'react',
  'react-dom',
  'react-dom/client',
  'lucide-react',
  'framer-motion',
  'valtio',
  'zod',
  '@maestro/sdk',
  '@maestro/ui',
  '@maestro/utils',
  '@maestro/stores',
];

async function build() {
  const outDir = 'dist';

  // Clean output directory
  if (fs.existsSync(outDir)) {
    fs.rmSync(outDir, { recursive: true });
  }
  fs.mkdirSync(outDir);

  // Bundle the module
  await esbuild.build({
    entryPoints: ['src/main.tsx'],
    bundle: true,
    format: 'cjs',
    platform: 'browser',
    target: 'es2020',
    outfile: path.join(outDir, 'index.js'),
    external: maestroExternals,
    jsx: 'automatic',
    jsxImportSource: 'react',
    sourcemap: 'inline',
    minify: false,
    logLevel: 'info',
  });

  // Copy manifest
  fs.copyFileSync('manifest.json', path.join(outDir, 'manifest.json'));

  console.log('Build complete! Output in dist/');
  console.log('To install: cp -r dist/* ~/.maestro/modules/test-external/');
}

build().catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});
