//@ts-nocheck
import 'dotenv/config';
import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { LibSQLVector } from '@mastra/libsql';
import { embedMany } from 'ai';
import { fastembed } from '@mastra/fastembed';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const INDEX_NAME = 'corpus';
const DIMENSION = 384; // fastembed BGESmallENV15 output dimension

const store = new LibSQLVector({
  id: 'corpus-vector',
  url: `file:${join(ROOT, 'data', 'vectors.db')}`,
});

// Idempotent: drop and recreate the index on every run
const existing = await store.listIndexes();
if (existing.includes(INDEX_NAME)) {
  console.log(`♻️  Dropping existing "${INDEX_NAME}" index...`);
  await store.deleteIndex({ indexName: INDEX_NAME });
}
await store.createIndex({ indexName: INDEX_NAME, dimension: DIMENSION, metric: 'cosine' });

const corpusDir = join(ROOT, 'corpus');
const files = readdirSync(corpusDir).filter(f => f.endsWith('.md'));

let totalChunks = 0;

for (const filename of files) {
  const text = readFileSync(join(corpusDir, filename), 'utf-8');

  // Derive category from filename (strip .md extension)
  const category = filename.replace(/\.md$/, '');

  // Chunk by paragraph — skip very short fragments
  const rawChunks = text
    .split(/\n\n+/)
    .map(c => c.trim())
    .filter(c => c.length >= 50);

  if (rawChunks.length === 0) {
    console.log(`⚠️  Skipping ${filename} — no valid chunks`);
    continue;
  }

  const { embeddings } = await embedMany({
    model: fastembed,
    values: rawChunks,
  });

  await store.upsert({
    indexName: INDEX_NAME,
    vectors: embeddings,
    metadata: rawChunks.map(chunk => ({
      text: chunk,
      filename,
      category,
    })),
  });

  totalChunks += rawChunks.length;
  console.log(`✅ ${filename}: ${rawChunks.length} chunks ingested`);
}

console.log(`\n✅ Ingestion complete — ${files.length} files, ${totalChunks} total chunks`);