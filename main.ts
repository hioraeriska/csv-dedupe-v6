import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `// One pass, one Set probe per row, compacting first rows in place.
// latin1 is byte-exact; the header is kept once and never deduped.
import{readdirSync,readFileSync,writeFileSync}from'node:fs';
const f=readdirSync('/input').find((n)=>n.endsWith('.in'));
const rows=readFileSync(\`/input/\${f}\`,'latin1').split('\\n');
if(rows.at(-1)==='')rows.pop();
const seen=new Set();let w=Math.min(1,rows.length);
for(let r=1;r<rows.length;r++){
 const s=seen.size;seen.add(rows[r]);
 if(seen.size>s)rows[w++]=rows[r];
}
rows.length=w;rows.push('');
writeFileSync(\`/output/\${f.slice(0,-3)}.out\`,rows.join('\\n'),'latin1');
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);
