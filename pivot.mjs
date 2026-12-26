import { readFile } from 'node:fs/promises';
import { assess } from './geometry.mjs';
try {
  const path = process.argv[2];
  if (!path) throw new Error('Usage: node pivot.mjs example.json');
  const text = await readFile(path, 'utf8');
  const data = JSON.parse(text.replace(/^\uFEFF/, ''));
  if (data?.version !== 1) throw new Error('Unsupported project version. Expected numeric version 1.');
  const result = assess(data);
  console.log(JSON.stringify(result, null, 2));
  console.log('optimisticLineLimit is the longest zero-thickness line that can turn at the widest possible corridor widths. It does not measure clearance for the item.');
  console.log('\nMeasurement checklist: outer rigid length and width including protrusions; clear doorway with door open; both clear corridor widths; measurement uncertainty; adjacent space, height, obstacles and route details.');
  console.log('This is not a route or a safety assessment. Unknown does not mean it fits.');
} catch (e) { console.error(e.message); process.exitCode = 1; }
