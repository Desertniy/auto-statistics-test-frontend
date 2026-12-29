import { mkdir, writeFile } from 'node:fs/promises';
import { renderPage } from './label.mjs';

const output = new URL('./dist/', import.meta.url);
await mkdir(output, { recursive: true });
await writeFile(new URL('index.html', output), renderPage(), 'utf8');
