// @ts-nocheck
import 'dotenv/config';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { ragAgent } from '../src/mastra/agents/rag-agent.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

interface Question {
  id: number;
  question: string;
  expectedKeywords: string[];
  inCorpus: boolean;
}

interface EvalResult {
  id: number;
  question: string;
  inCorpus: boolean;
  answer: string;
  citationPresent: boolean;
  accuracyPass: boolean;
  refusalCorrect: boolean;
  latencyMs: number;
  pass: boolean;
}

const CITATION_REGEX = /\[[\w.-]+\.md\]/;

const questions: Question[] = JSON.parse(
  readFileSync(join(ROOT, 'eval', 'questions.json'), 'utf-8'),
);

const results: EvalResult[] = [];

console.log(`\nRunning eval over ${questions.length} questions...\n`);

for (const q of questions) {
  const start = Date.now();
  let answer = '';

  try {
    const res = await ragAgent.generate(q.question);
    answer = res.text ?? '';
  } catch (err: any) {
    answer = `ERROR: ${err.message}`;
  }

  const latencyMs = Date.now() - start;

  const citationPresent = CITATION_REGEX.test(answer);

  const refusalPhrase = "i don't have that in my sources";
  const isRefusal = answer.toLowerCase().includes(refusalPhrase);

  let accuracyPass: boolean;
  let refusalCorrect: boolean;

  if (q.inCorpus) {
    // In-corpus: expect keywords present and at least one citation
    const keywordsFound = q.expectedKeywords.length === 0
      || q.expectedKeywords.some(kw =>
          answer.toLowerCase().includes(kw.toLowerCase()),
        );
    accuracyPass = keywordsFound && !isRefusal;
    refusalCorrect = true; // N/A for in-corpus questions
  } else {
    // Out-of-corpus: must refuse cleanly, no fabricated answer
    accuracyPass = true; // N/A for out-of-corpus
    refusalCorrect = isRefusal;
  }

  const pass = q.inCorpus
    ? accuracyPass && citationPresent
    : refusalCorrect && !citationPresent;

  results.push({
    id: q.id,
    question: q.question.slice(0, 60) + (q.question.length > 60 ? '…' : ''),
    inCorpus: q.inCorpus,
    answer: answer.slice(0, 120) + (answer.length > 120 ? '…' : ''),
    citationPresent,
    accuracyPass,
    refusalCorrect,
    latencyMs,
    pass,
  });
}

// ── Print table ──────────────────────────────────────────────────────────────
const COL = {
  id: 3,
  q: 62,
  type: 11,
  acc: 8,
  cite: 6,
  ref: 8,
  ms: 7,
  pass: 6,
};

const pad = (s: string | number, n: number) => String(s).padEnd(n);
const header = [
  pad('ID', COL.id),
  pad('Question', COL.q),
  pad('Type', COL.type),
  pad('Accuracy', COL.acc),
  pad('Cited', COL.cite),
  pad('Refusal', COL.ref),
  pad('ms', COL.ms),
  pad('PASS', COL.pass),
].join(' | ');

const separator = '-'.repeat(header.length);

console.log(separator);
console.log(header);
console.log(separator);

for (const r of results) {
  const row = [
    pad(r.id, COL.id),
    pad(r.question, COL.q),
    pad(r.inCorpus ? 'in-corpus' : 'out-corpus', COL.type),
    pad(r.inCorpus ? (r.accuracyPass ? '✓' : '✗') : 'n/a', COL.acc),
    pad(r.citationPresent ? '✓' : '✗', COL.cite),
    pad(!r.inCorpus ? (r.refusalCorrect ? '✓' : '✗') : 'n/a', COL.ref),
    pad(r.latencyMs, COL.ms),
    pad(r.pass ? '✓ PASS' : '✗ FAIL', COL.pass),
  ].join(' | ');
  console.log(row);
}

console.log(separator);

const passed = results.filter(r => r.pass).length;
const avgLatency = Math.round(results.reduce((s, r) => s + r.latencyMs, 0) / results.length);

console.log(`\nSummary: ${passed}/${results.length} passed | avg latency: ${avgLatency}ms\n`);
