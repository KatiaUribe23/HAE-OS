import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
if (args[0] === 'init') args.shift();
const profiles = args.map(arg => ['ia','ai','ai-ml'].includes(arg.toLowerCase()) ? 'ai-ml' : arg.toLowerCase());
if (!profiles.length || profiles.some(p => !['web','ai-ml'].includes(p))) {
  console.error('Uso: node hae web | node hae ia | node hae web ia');
  process.exitCode = 1;
} else {
  for (const name of new Set(['base', ...profiles])) {
    console.log(readFileSync(new URL('./profiles/' + name + '.md', import.meta.url), 'utf8').trim() + '\n');
  }
}
