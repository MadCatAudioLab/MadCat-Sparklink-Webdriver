// Captura do tráfego WebHID (comandos enviados e respostas do teclado).
// Uso: abra o site (oficial ou o nosso), aperte F12 > Console, cole este script e tecle Enter
// ANTES de clicar em conectar. Faça as ações, depois digite  hidCapture.save()  no console:
// baixa um arquivo .json com tudo que foi enviado/recebido.
(() => {
  if (window.hidCapture) return console.log('Captura já está ativa.');
  const log = [];
  const t0 = performance.now();
  const hex = (buf) => Array.from(new Uint8Array(buf.buffer ?? buf, buf.byteOffset ?? 0, buf.byteLength ?? buf.length))
    .map((b) => b.toString(16).padStart(2, '0')).join(' ');
  const trimZeros = (s) => s.replace(/( 00)+$/, '');
  const devInfo = (d) => ({ name: d.productName, vid: d.vendorId, pid: d.productId, collections: d.collections?.map((c) => [c.usagePage, c.usage]) });
  const hooked = new WeakSet();
  const hookInput = (dev) => {
    if (hooked.has(dev)) return;
    hooked.add(dev);
    dev.addEventListener('inputreport', (e) => {
      log.push({ t: +(performance.now() - t0).toFixed(1), dir: 'IN', id: e.reportId, data: trimZeros(hex(e.data)), dev: dev.productName });
    });
  };
  const P = HIDDevice.prototype;
  for (const fn of ['sendReport', 'sendFeatureReport']) {
    const orig = P[fn];
    P[fn] = function (reportId, data) {
      hookInput(this);
      log.push({ t: +(performance.now() - t0).toFixed(1), dir: 'OUT', fn, id: reportId, data: trimZeros(hex(data)), dev: this.productName });
      return orig.call(this, reportId, data);
    };
  }
  const origOpen = P.open;
  P.open = function () {
    hookInput(this);
    log.push({ t: +(performance.now() - t0).toFixed(1), dir: 'OPEN', dev: devInfo(this) });
    return origOpen.call(this);
  };
  window.hidCapture = {
    log,
    mark(text) { log.push({ t: +(performance.now() - t0).toFixed(1), dir: 'MARK', text }); console.log('Marca:', text); },
    save(name = location.hostname) {
      const blob = new Blob([JSON.stringify({ site: location.href, date: new Date().toISOString(), ua: navigator.userAgent, log }, null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `captura-hid-${name}.json`;
      a.click();
      console.log(`Salvo: ${log.length} pacotes.`);
    },
  };
  console.log('Captura HID ativa. Use hidCapture.mark("texto") para marcar ações e hidCapture.save() para baixar.');
})();
