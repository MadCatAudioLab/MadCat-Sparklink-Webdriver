import { h, run } from '../ui.js';

const hex = (n) => '0x' + Number(n).toString(16).toUpperCase().padStart(4, '0');

export default {
  id: 'device',
  title: 'Dispositivo',
  async mount(root, kb, dev) {
    const info = { Nome: dev.productName, VID: hex(dev.vendorId), PID: hex(dev.productId) };
    try { info.Protocolo = Object.values(await run('getProtocolVersion', () => kb.getProtocolVersion())).join('.'); } catch {}
    try { Object.assign(info, await run('getDevicesInfo', () => kb.getDevicesInfo())); } catch {}
    try { info['Taxa de polling'] = (await run('getRateOfReturn', () => kb.getRateOfReturn()))?.key; } catch {}
    root.append(
      h('section', { class: 'card' },
        h('h2', {}, 'Dispositivo'),
        h('dl', {}, Object.entries(info).flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, typeof v === 'object' ? JSON.stringify(v) : String(v))])),
      ),
    );
  },
};
