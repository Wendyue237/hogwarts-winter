import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { build } from 'vite';

const destination = resolve(process.argv[2] ?? 'dist-offline/霍格沃茨·冬日.html');
const { output } = await build({
  publicDir: false,
  build: {
    write: false,
    assetsInlineLimit: () => true,
    modulePreload: false,
    rollupOptions: {output: {inlineDynamicImports: true}},
  },
});
let html = output.find(file => file.fileName === 'index.html').source;
// The homepage link should reopen this document when launched from the filesystem.
html = html.replace(/(<a\b[^>]*class="brand"[^>]*href=")\.\//, '$1');
for (const file of output) {
  const url = file.fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (file.type === 'chunk') {
    const tag = new RegExp('<script\\b[^>]*src="(?:\\./)?' + url + '"[^>]*>\\s*</script>');
    if (!tag.test(html)) throw new Error('Missing script tag for ' + file.fileName);
    html = html.replace(tag, () => '<script type="module">' + file.code.replace(/<\/script/gi, '<\\/script') + '</script>');
  } else if (file.fileName.endsWith('.css')) {
    const tag = new RegExp('<link\\b[^>]*href="(?:\\./)?' + url + '"[^>]*>');
    if (!tag.test(html)) throw new Error('Missing stylesheet tag for ' + file.fileName);
    html = html.replace(tag, () => '<style>' + file.source + '</style>');
  } else if (file.fileName !== 'index.html') {
    throw new Error('Standalone export has an external resource: ' + file.fileName);
  }
}
await mkdir(dirname(destination), {recursive: true});
let payload = Buffer.from(html);
if (destination.toLowerCase().endsWith('.zip')) {
  // Three.js already supplies fflate. Keep the offline page's UTF-8 name inside the download.
  const { zipSync } = await import('three/addons/libs/fflate.module.js');
  payload = zipSync({ '霍格沃茨·冬日.html': payload });
}
await writeFile(destination, payload);
console.log(destination, (payload.byteLength / 1024 / 1024).toFixed(2) + ' MiB');
