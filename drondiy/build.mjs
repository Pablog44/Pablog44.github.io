import fs from 'node:fs';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';

const require = createRequire('e:/antigravity/web/package.json');
const esbuild = require('esbuild');

// 1. Bundle & tree-shake Three.js + aplicación CAD
const result = await esbuild.build({
  entryPoints: ['e:/antigravity/dron_diy/src/main.js'],
  bundle: true,
  minify: true,
  treeShaking: true,
  format: 'iife',
  target: ['es2020'],
  nodePaths: ['e:/antigravity/web/node_modules'],
  write: false,
  legalComments: 'none'
});

const jsCode = result.outputFiles[0].text;
let template = fs.readFileSync('e:/antigravity/dron_diy/src/template.html', 'utf8');

// 2. Minificar CSS embebido con esbuild
const styleMatch = template.match(/<style>([\s\S]*?)<\/style>/i);
if (styleMatch) {
  const cssMin = await esbuild.transform(styleMatch[1], { loader: 'css', minify: true });
  template = template.replace(styleMatch[0], () => `<style>${cssMin.code.trim()}</style>`);
}

// 3. Limpiar comentarios HTML (salvo placeholder) y espacios superfluos entre etiquetas
template = template
  .replace(/<!--(?!\s*BUNDLE_SCRIPT\s*-->)[\s\S]*?-->/g, '')
  .replace(/>\s+</g, '><')
  .trim();

// 4. Inyectar JS escapando </script> (usando callback para evitar sustituciones $& / $')
const safeJs = jsCode.replace(/<\/script>/gi, '<\\/script>');
const finalHtml = template.replace(
  '<!-- BUNDLE_SCRIPT -->',
  () => `<script>${safeJs}</script>`
);

const outPath = 'e:/antigravity/dron_diy/index.html';
fs.writeFileSync(outPath, finalHtml, 'utf8');

const rawBuf = Buffer.from(finalHtml, 'utf8');
const gzBuf = zlib.gzipSync(rawBuf, { level: 9 });
const brBuf = zlib.brotliCompressSync(rawBuf);

console.log(`Built ${outPath}`);
console.log(`JS bundle: ${(Buffer.byteLength(jsCode, 'utf8') / 1024).toFixed(1)} KB`);
console.log(`Total HTML raw:    ${(rawBuf.length / 1024).toFixed(1)} KB (${(rawBuf.length / (1024 * 1024)).toFixed(2)} MB)`);
console.log(`GitHub Pages Gzip: ${(gzBuf.length / 1024).toFixed(1)} KB`);
console.log(`GitHub Pages Br:   ${(brBuf.length / 1024).toFixed(1)} KB`);
