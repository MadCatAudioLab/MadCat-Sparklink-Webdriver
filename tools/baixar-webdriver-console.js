// Cole este script no Console do DevTools (F12) com https://v2-dev.xsyd.top aberto.
// Ele percorre todos os arquivos do webdriver (js, css, imagens, vídeos, fontes)
// e baixa tudo num único arquivo "webdriver-dump.json".
(async () => {
  const origin = location.origin;
  const queue = ['/', '/index.html', '/manifest.webmanifest', '/sw.js', '/registerSW.js', '/miniLogo.svg', '/favicon.ico'];
  const seen = new Set();
  const out = {};
  const textExt = /\.(js|mjs|css|html|json|webmanifest|svg|txt|map)$/i;

  const enqueue = (p, base) => {
    if (!p || p.startsWith('data:') || p.startsWith('blob:') || p.startsWith('#')) return;
    let u;
    try { u = new URL(p, origin + base); } catch { return; }
    if (u.origin !== origin) return;
    const path = u.pathname;
    if (!seen.has(path)) queue.push(path);
  };

  const scan = (text, path) => {
    const base = path.replace(/[^/]*$/, '');
    const res = [
      /["'`](\/(?:js|css|png|svg|gif|webm|mp4|jpg|jpeg|webp|images|img|fonts?|assets|static|ico|json|bin|wav|mp3)\/[^"'`\s)]+)["'`]/g,
      /["'`](\.{1,2}\/[^"'`\s)]+\.(?:js|css|png|svg|gif|webm|mp4|jpg|webp|woff2?|ttf|json))["'`]/g,
      /(?:src|href)=["']([^"']+)["']/g,
      /url\(\s*["']?([^"')]+)["']?\s*\)/g,
      /["'`](js\/[^"'`\s]+\.js|css\/[^"'`\s]+\.css)["'`]/g, // lista do __vite__mapDeps
      /["'`](\/[A-Za-z0-9_.-]+\.(?:png|svg|gif|webm|mp4|jpg|webp|ico|json|webmanifest|js))["'`]/g,
    ];
    for (const re of res) for (const m of text.matchAll(re)) {
      const p = m[1];
      enqueue(/^(js|css)\//.test(p) ? '/' + p : p, base);
    }
  };

  let n = 0;
  while (queue.length) {
    const path = queue.shift();
    if (seen.has(path)) continue;
    seen.add(path);
    try {
      const r = await fetch(origin + path, { cache: 'no-store' });
      if (!r.ok) { out[path] = { status: r.status }; continue; }
      const ct = r.headers.get('content-type') || '';
      const isText = textExt.test(path) || path.endsWith('/') || /text|javascript|json|svg|css|html/.test(ct);
      if (isText) {
        const t = await r.text();
        if (ct.includes('text/html') && path !== '/' && path !== '/index.html' && !path.endsWith('.html')) {
          out[path] = { status: 'spa-fallback' }; continue; // rota inexistente devolvendo index.html
        }
        out[path] = { type: 'text', ct, data: t };
        scan(t, path);
      } else {
        const b = new Uint8Array(await r.arrayBuffer());
        let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
        out[path] = { type: 'b64', ct, data: btoa(s) };
      }
      console.log(`[${++n}] ${path}`);
    } catch (e) { out[path] = { error: String(e) }; }
  }

  const blob = new Blob([JSON.stringify({ origin, date: new Date().toISOString(), files: out })], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'webdriver-dump.json';
  a.click();
  console.log(`Pronto: ${n} arquivos. Envie o webdriver-dump.json para o Claude.`);
})();
