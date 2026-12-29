import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceUrl =
  'https://gptaiacademy.com/experiments/hogwarts-castle/';
const siteRoot = fileURLToPath(new URL('../site/', import.meta.url));

const paths = [
  'index.html',
  'app.js',
  'style.css',
  'assets/Cinzel.woff2',
  'assets/aerial_rocks_04.jpg',
  'assets/aerial_rocks_04_n.jpg',
  'assets/belfast_sunset_puresky.jpg',
  'assets/kloppenheim_03_puresky.jpg',
  'assets/lroc_color_2k.jpg',
  'assets/medieval_wall_02.jpg',
  'assets/medieval_wall_02_n.jpg',
  'assets/medieval_wood.jpg',
  'assets/medieval_wood_n.jpg',
  'assets/portrait_gallery.jpg',
  'assets/rock_face_03.jpg',
  'assets/rock_face_03_n.jpg',
  'assets/rocky_terrain_02.jpg',
  'assets/roof_slates_03.jpg',
  'assets/roof_slates_03_n.jpg',
  'assets/slate_floor.jpg',
  'assets/slate_floor_n.jpg',
];

const maxFileBytes = 95 * 1024 * 1024;
const retryableStatuses = new Set([408, 425, 429, 500, 502, 503, 504]);

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function download(relativePath) {
  const url = new URL(relativePath, sourceUrl);
  let lastError;

  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          'cache-control': 'no-cache',
          'user-agent': 'Mozilla/5.0 (static-archive capture)',
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(240_000),
      });

      if (retryableStatuses.has(response.status)) {
        throw new Error(`HTTP ${response.status}`);
      }
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} for ${url}`);
      }

      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length > maxFileBytes) {
        throw new Error(`${relativePath} exceeds the ${maxFileBytes}-byte cap`);
      }

      const declaredLength = Number(
        response.headers.get('content-length') ?? bytes.length,
      );
      if (
        Number.isFinite(declaredLength) &&
        declaredLength > 0 &&
        declaredLength !== bytes.length
      ) {
        throw new Error(
          `${relativePath}: declared ${declaredLength}, received ${bytes.length}`,
        );
      }

      const destination = join(siteRoot, relativePath);
      await mkdir(dirname(destination), { recursive: true });
      await writeFile(destination, bytes);

      return {
        path: relativePath,
        url: url.href,
        status: response.status,
        bytes: bytes.length,
        sha256: createHash('sha256').update(bytes).digest('hex'),
        contentType: response.headers.get('content-type') ?? '',
      };
    } catch (error) {
      lastError = error;
      if (attempt < 4) {
        await sleep(350 * 2 ** attempt);
      }
    }
  }

  throw lastError;
}

const records = new Array(paths.length);
let nextIndex = 0;

async function worker() {
  while (nextIndex < paths.length) {
    const index = nextIndex;
    nextIndex += 1;
    const record = await download(paths[index]);
    records[index] = record;
    console.log(`GET ${record.path} ${record.bytes}`);
  }
}

await Promise.all(Array.from({ length: 6 }, () => worker()));

const totalIncludedBytes = records.reduce(
  (total, record) => total + record.bytes,
  0,
);
const manifest = {
  version: 1,
  sourceUrl,
  capturedAt: new Date().toISOString(),
  includedFiles: records.length,
  totalIncludedBytes,
  records,
};

await writeFile(
  join(siteRoot, 'capture-manifest.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
);

console.log(
  `captured ${records.length} files (${totalIncludedBytes} bytes) from ${sourceUrl}`,
);
