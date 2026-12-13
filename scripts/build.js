
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'index.html');
const out = path.join(__dirname, '..', 'www', 'index.html');

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.copyFileSync(src, out);

console.log('Built offline web app into www/');
