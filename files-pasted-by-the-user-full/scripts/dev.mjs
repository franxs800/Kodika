import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const children = [];
let stopping = false;

function start(args) {
  const child = spawn(process.execPath, args, {
    cwd: root,
    stdio: 'inherit',
    env: process.env,
  });
  children.push(child);
  child.on('error', error => {
    console.error('Не удалось запустить процесс разработки:', error.message);
    stop(1);
  });
  child.on('exit', code => {
    if (!stopping) stop(code || 0);
  });
}

function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (child.exitCode === null) child.kill();
  }
  process.exitCode = code;
}

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

start(['--disable-warning=ExperimentalWarning', path.join(root, 'server.mjs')]);
start([path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), '--host', '0.0.0.0']);
