import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import service from './service.mjs';

// Replaces the Python entry (main.py) on Prisma Compute: serves the same
// health page and launches the ./main Go binary in the background, with the
// same environment variables and defaults.
const here = dirname(fileURLToPath(import.meta.url));

// The values only the user has, read from the service's declared input
// (platform variables bound in module.mjs) — never from process.env.
const input = service.input();
const argoDomain = input.argoDomain ?? '';
const argoAuth = input.argoAuth ? input.argoAuth.expose() : '';

const childEnv = {
  ...process.env,
  FILE_PATH: '.cache',
  UUID: 'f3aba8ff-4e77-495e-bb2d-142e28845a75',
  ARGO_DOMAIN: argoDomain,
  ARGO_AUTH: argoAuth,
  ARGO_PORT: '8001',
  CFIP: 'saas.sin.fan',
  CFPORT: '443',
  NAME: '',
};

function startGoBinary() {
  const goBin = join(here, 'main');
  try {
    const child = spawn(goBin, { cwd: here, env: childEnv, stdio: 'ignore' });
    child.on('error', (err) => {
      console.error('Error launching ./main:', err);
    });
    console.log('Successfully launched ./main Go binary in background!');
  } catch (err) {
    console.error('Error launching ./main:', err);
  }
}

startGoBinary();

const port = service.port();
createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Service is running perfectly!');
}).listen(port, '0.0.0.0', () => {
  console.log(`Listening on 0.0.0.0:${port}`);
});
