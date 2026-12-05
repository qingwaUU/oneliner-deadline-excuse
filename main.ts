import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke: the agent compacted its own memory and the only thing that
// survived was the throwaway line "no rush" — so the deadline went
// with everything else. One sentence, 21 words, first-person agent voice.
const ENTRY = `The deadline was in my context, but then I compacted my memory and kept only the part where you said 'no rush'.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
