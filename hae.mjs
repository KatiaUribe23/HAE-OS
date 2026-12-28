import { readFileSync } from 'node:fs';

const allowed = ['ai-ml', 'web', 'iot'];
const [command, ...profiles] = process.argv.slice(2);
if (command !== 'init' || !profiles.length || profiles.some(p => !allowed.includes(p))) {
  console.error('Uso: node hae.mjs init <perfil> [otro perfil]\nPerfiles: ' + allowed.join(', '));
  process.exitCode = 1;
} else {
  for (const name of new Set(['base', ...profiles])) {
    console.log(readFileSync(new URL('./profiles/' + name + '.md', import.meta.url), 'utf8').trim() + '\n');
  }
}
