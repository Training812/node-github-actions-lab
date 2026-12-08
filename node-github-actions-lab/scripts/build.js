const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(path.join(output, 'src'), { recursive: true });

for (const file of ['app.js', 'server.js']) {
  fs.copyFileSync(
    path.join(root, 'src', file),
    path.join(output, 'src', file)
  );
}

fs.copyFileSync(
  path.join(root, 'package.json'),
  path.join(output, 'package.json')
);

console.log('Build completed. Production files are in dist/.');
