// Check the same static artifact that GitHub Pages receives.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
process.chdir(path.join(__dirname, 'dist'));
const files = new Set(fs.readdirSync('.', { recursive: true })
  .filter(file => fs.statSync(file).isFile())
  .map(file => file.split(path.sep).join('/')));
const html = [...files].filter(file => file.endsWith('.html'));
const read = file => fs.readFileSync(file, 'utf8');
for (const file of ['index.html', 'index-ar.html', 'sitemap.xml', '404.html',
  'posts/embeddings/index.html', 'posts/knowledge-distillation/index.html']) {
  assert(files.has(file), 'Missing ' + file);
}
for (const file of files) {
  assert(!file.split('/').some(part => part.startsWith('.')), 'Hidden file in artifact: '+file);
  if (file.endsWith('.js')) new vm.Script(read(file), { filename: file });
}
let checked = 0;
for (const file of html) {
  const src = read(file);
  assert(src.includes('<title>'), 'Missing title in '+file);
  if (!file.includes('/') && file !== '404.html') {
    const alternate = file.endsWith('-ar.html') ? file.replace('-ar.html','.html') : file.replace('.html','-ar.html');
    assert(files.has(alternate), 'Missing alternate for '+file);
    assert(src.includes('rel="canonical"'), 'Missing canonical URL in '+file);
    assert(!src.includes('{{body}}'), 'Unrendered layout in '+file);
  }
  for (const [,url] of src.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (/^(?:https?:|mailto:|data:)/i.test(url)) continue;
    const [relative,fragment] = url.split('#');
    const target = relative ? path.posix.join(path.posix.dirname(file),relative.split('?')[0]) : file;
    assert(files.has(target), file+' links to missing '+target);
    if (fragment) assert(read(target).includes('id="'+fragment+'"'),file+' has broken anchor '+url);
    checked++;
  }
}
console.log('Verified '+html.length+' HTML documents and '+checked+' local references.');
