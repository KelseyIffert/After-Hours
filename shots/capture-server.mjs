import { writeFileSync } from 'node:fs';

Bun.serve({
  port: 5299,
  hostname: '127.0.0.1',
  async fetch(req) {
    if (req.method !== 'POST') return new Response('capture server');
    const url = new URL(req.url);
    const name = (url.searchParams.get('name') || 'shot').replace(/[^a-z0-9_-]/gi, '');
    const body = await req.text();
    const b64 = body.startsWith('data:') ? body.slice(body.indexOf(',') + 1) : body;
    writeFileSync(`shots/${name}.jpg`, Buffer.from(b64, 'base64'));
    return new Response('ok');
  },
});

console.log('capture server on 5299');