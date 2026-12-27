const fs = require('fs');
const template = 'index.template.html';
if (!fs.existsSync(template)) fs.copyFileSync('index.html', template);
let html = fs.readFileSync(template, 'utf8');
for (const [tag, file, wrapper] of [
  ['<link rel="stylesheet" href="connected.css">', 'connected.css', 'style'],
  ['<script src="connected.js"></script>', 'connected.js', 'script'],
  ['<link rel="stylesheet" href="client-view.css">', 'client-view.css', 'style'],
  ['<script src="client-view.js"></script>', 'client-view.js', 'script']
]) {
  if (!html.includes(tag)) throw new Error('No se encontró la referencia a ' + file);
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(new RegExp('</' + wrapper, 'gi'), '<\\/' + wrapper);
  html = html.replace(tag, () => '<' + wrapper + '>\n' + content + '\n</' + wrapper + '>');
}
fs.writeFileSync('index.html', html, 'utf8');
console.log('Prototipo generado en index.html');
