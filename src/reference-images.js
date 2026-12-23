// Vite resolves these to local URLs, or to embedded data in the portable edition.
const photos = import.meta.glob('./assets/guide/*.webp', {eager:true, query:'?url', import:'default'});

export function referenceImage(filename) {
  return photos['./assets/guide/' + filename.replace(/\.png$/, '.webp')];
}
