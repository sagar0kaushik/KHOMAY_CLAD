import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
await build({entryPoints:['src/lib/projectOrbit.ts'],bundle:true,platform:'node',format:'cjs',outfile:'node_modules/.orbit-check.cjs'});
const {orbitDistance,dampOrbit}=(await import('../node_modules/.orbit-check.cjs')).default;
for(const count of [10,39,50]) for(const offset of [-100.1,-.01,0,.01,count-.01,count+.01,100.1]) for(let i=0;i<count;i++) {
 const d=orbitDistance(i,offset,count);assert(d>=-count/2 && d<count/2);assert(Math.abs(d-orbitDistance(i,offset+count,count))<1e-9);
}
assert(Math.abs(orbitDistance(0,49.99,50)-.01)<1e-9);
assert(Math.abs(orbitDistance(0,50.01,50)+.01)<1e-9);
const endpoints=[30,60,120].map(fps=>{let x=0;for(let i=0;i<fps;i++)x=dampOrbit(x,1,1/fps);return x;});
assert(Math.max(...endpoints)-Math.min(...endpoints)<1e-10);
await build({entryPoints:['src/data/projectsData.ts'],bundle:true,platform:'node',format:'cjs',outfile:'node_modules/.projects-check.cjs'});
const {projects}=(await import('../node_modules/.projects-check.cjs')).default;
assert.equal(projects.length,50);assert.equal(new Set(projects.map(p=>p.slug)).size,50);
assert.equal(projects.filter(p=>p.image.includes('/attachment-')).length,10);
assert.equal(projects.filter(p=>p.image.includes('/drive-')).length,40);
for(const p of projects) {assert(p.image.startsWith('/projects/latest/'));assert(existsSync('public'+p.image));assert(p.galleryImages.every(image=>image.startsWith('/projects/latest/')));}
console.log('PASS: 50 new assets; unique project routes; wrap continuity; frame-rate-independent easing at 30/60/120 Hz.');
