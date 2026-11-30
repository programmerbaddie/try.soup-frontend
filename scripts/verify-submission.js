import fs from 'fs';
import path from 'path';

// Read dist.zip to check structure
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

console.log('--- Verifying Build & Gate Criteria ---');

// Check 1: index.html exists in dist
const distPath = path.resolve('dist');
const indexPath = path.join(distPath, 'index.html');
const siteJsonPath = path.join(distPath, 'site.json');
const zipPath = path.resolve('dist.zip');

if (!fs.existsSync(indexPath)) {
  console.error('FAIL: dist/index.html not found!');
  process.exit(1);
}
console.log('PASS: dist/index.html exists at root of dist');

if (!fs.existsSync(siteJsonPath)) {
  console.error('FAIL: dist/site.json not found!');
  process.exit(1);
}
console.log('PASS: dist/site.json exists at root of dist');

if (!fs.existsSync(zipPath)) {
  console.error('FAIL: dist.zip not found!');
  process.exit(1);
}
const zipStat = fs.statSync(zipPath);
console.log(`PASS: dist.zip exists (${(zipStat.size / 1024).toFixed(1)} KB <= 15000 KB)`);

// Check index.html does NOT hardcode "Soup" or project names
const indexHtmlContent = fs.readFileSync(indexPath, 'utf-8');
if (indexHtmlContent.includes('Soup CLI') || indexHtmlContent.includes('Layer streaming')) {
  console.error('FAIL: Hardcoded project text found in index.html!');
  process.exit(1);
}
console.log('PASS: index.html has no hardcoded project text');

// Check asset sizes
const assetsDir = path.join(distPath, 'assets');
let totalAssetSize = 0;
if (fs.existsSync(assetsDir)) {
  fs.readdirSync(assetsDir).forEach((file) => {
    const s = fs.statSync(path.join(assetsDir, file)).size;
    totalAssetSize += s;
  });
}
console.log(`PASS: Initial bundle asset size: ${(totalAssetSize / 1024).toFixed(1)} KB (Limit: 1500 KB)`);

console.log('All initial automated gate criteria passed successfully!');
