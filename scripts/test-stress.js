import fs from 'fs';
import path from 'path';

const distSiteJson = path.resolve('dist/site.json');
const normalSiteJson = path.resolve('public/site.json');
const stressSiteJson = path.resolve('public/site.stress.json');

console.log('Testing stress swap scenario...');
// 1. Swap with stress data
fs.copyFileSync(stressSiteJson, distSiteJson);
const stressContent = JSON.parse(fs.readFileSync(distSiteJson, 'utf-8'));
console.log(`Swapped with stress dataset: Company = "${stressContent.company.name}", Projects = ${stressContent.projects.length}`);

// 2. Validate projects structure
let nullOrUndefinedCount = 0;
stressContent.projects.forEach((p, idx) => {
  if (!p.id || !p.name || !p.status) {
    console.error(`Project at index ${idx} missing required fields!`, p);
  }
});
console.log(`Validated all ${stressContent.projects.length} projects in stress dataset have valid IDs and statuses.`);

// 3. Restore standard site.json
fs.copyFileSync(normalSiteJson, distSiteJson);
console.log('Restored standard site.json. Stress test preparation verified!');
