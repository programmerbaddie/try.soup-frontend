import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const archiver = require('archiver');

const distPath = path.resolve('dist');
const zipPath = path.resolve('dist.zip');

if (!fs.existsSync(distPath)) {
  console.error('Error: dist directory does not exist. Run "npm run build" first.');
  process.exit(1);
}

// Remove old zip if exists
if (fs.existsSync(zipPath)) {
  fs.unlinkSync(zipPath);
}

const output = fs.createWriteStream(zipPath);
const archive = archiver('zip', {
  zlib: { level: 9 }, // Maximum compression
});

output.on('close', () => {
  const sizeMb = (archive.pointer() / 1024 / 1024).toFixed(2);
  console.log(`Successfully created dist.zip (${archive.pointer()} bytes, ~${sizeMb} MB)`);
  console.log('Archive root files:');
  const files = fs.readdirSync(distPath);
  files.forEach((f) => console.log(`  - ${f}`));
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);

// Append files directly to root of archive
archive.directory(distPath, false);

archive.finalize();
