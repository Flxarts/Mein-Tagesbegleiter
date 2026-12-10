// Verschlüsselt src/index.html mit einem Passwort und schreibt _site/index.html (Passwort-Maske).
// Aufruf: PAGE_PASSWORD='...' node tools/encrypt.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const pw = process.env.PAGE_PASSWORD || '';
if (pw.length < 8) {
  console.error('Fehler: Secret PAGE_PASSWORD fehlt oder ist kürzer als 8 Zeichen.');
  process.exit(1);
}
const ITER = 600000;
const app = readFileSync(new URL('../src/index.html', import.meta.url), 'utf8');
const tpl = readFileSync(new URL('./login.html', import.meta.url), 'utf8');
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(app)));
const b64 = u => Buffer.from(u).toString('base64');
const data = JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) });
mkdirSync(new URL('../_site/', import.meta.url), { recursive: true });
writeFileSync(new URL('../_site/index.html', import.meta.url), tpl.replace('"__PAYLOAD__"', () => data));
writeFileSync(new URL('../_site/.nojekyll', import.meta.url), '');
console.log('OK: _site/index.html erstellt (' + Math.round(ct.length / 1024) + ' KB verschlüsselt).');
