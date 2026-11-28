import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setFlagsFromString } from 'node:v8';

setFlagsFromString('--no-incremental-marking');
const { run } = await import('./solve.js');
type Case = { input: { old: string; new: string } };
const input = join(process.env.MAKEFUN_INPUT_DIR ?? '/input', 'cases.json');
const output = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'answers.json');
const cases: Case[] = JSON.parse(readFileSync(input, 'utf8'));
writeFileSync(output, JSON.stringify(cases.map(({input}) => run(input))));
