// The captured source tree is already a production build. Copy it unchanged.
import { cp, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await cp('site', 'dist', { recursive: true });

console.log('copied site/ to dist/ without rewriting application files');
