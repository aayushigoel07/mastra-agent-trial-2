//@ts-nocheck
import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { LibSQLVector } from '@mastra/libsql';
import { embed } from 'ai';
import { fastembed } from '@mastra/fastembed';

const INDEX_NAME = 'corpus';
const MIN_SCORE = 0.5;

// Lazy-initialize so the path is resolved at call-time from import.meta.url.
// The bundle lives at .mastra/output/tools/<hash>.mjs — three levels up is
// the project root, so ../../../data/vectors.db always resolves correctly.
let _vectorStore: LibSQLVector | null = null;
function getVectorStore(): LibSQLVector {
  if (!_vectorStore) {
    const dbPath = fileURLToPath(new URL('../../../data/vectors.db', import.meta.url));
    _vectorStore = new LibSQLVector({
      id: 'corpus-vector-retrieval',
      url: `file:${dbPath}`,
    });
  }
  return _vectorStore;
}

export const retrievalTool = createTool({
  id: 'retrieve-from-corpus',
  description:
    'Search the local knowledge corpus for relevant chunks. ' +
    'Returns text content and the source filename for each result. ' +
    'ALWAYS call this tool before answering any factual question.',
  inputSchema: z.object({
    query: z.string().describe('The search query'),
    topK: z
      .number()
      .int()
      .min(1)
      .max(10)
      .optional()
      .default(4)
      .describe('Number of top results to return (default: 4)'),
    category: z
      .string()
      .optional()
      .describe(
        'Optional metadata filter — filename without .md extension ' +
          '(e.g. "agents", "workflows", "tools", "rag")',
      ),
  }),
  outputSchema: z.object({
    results: z.array(
      z.object({
        content: z.string(),
        filename: z.string(),
        score: z.number(),
      }),
    ),
    found: z.boolean(),
  }),
  execute: async ({ query, topK = 4, category }) => {
    const { embedding } = await embed({
      model: fastembed,
      value: query,
    });

    const filter = category ? { category } : undefined;

    const raw = await getVectorStore().query({
      indexName: INDEX_NAME,
      queryVector: embedding,
      topK,
      filter,
    });

    const results = raw
      .filter(r => r.score >= MIN_SCORE)
      .map(r => ({
        content: (r.metadata?.text as string) ?? '',
        filename: (r.metadata?.filename as string) ?? 'unknown',
        score: r.score,
      }));

    return { results, found: results.length > 0 };
  },
});
