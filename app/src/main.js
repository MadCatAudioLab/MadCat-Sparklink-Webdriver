import XDKeyboardV2 from '@sparklinkplayjoy/sdk-keyboard-v2';
import { deviceFilters } from './devices.js';
import { $, h, log } from './ui.js';
import device from './pages/device.js';
import lighting from './pages/lighting.js';

const soon = (id, title) => ({ id, title, mount: (root) => root.append(h('section', { class: 'card' }, h('h2', {}, title), h('p', { class: 'muted' }, 'Em construção.'))) });

const pages = [
  device,
  soon('performance', 'Performance'),
  soon('customKey', 'Teclas'),
  soon('macro', 'Macro'),
  lighting,
  soon('settings', 'Configurações'),
];

if (!('hid' in navigator)) {
  $('nohid').hidden = false;
  $('connect').disabled = true;
}

// mesma configuração do webdriver oficial: usagePage 0xFFB0, usage 0x01
const keyboard = new XDKeyboardV2({ configs: deviceFilters, usage: 1, usagePage: [0xffb0] });
window.keyboard = keyboard; // acesso pelo console (F12) para testes

let current = null;
let dev = null;

function renderTabs() {
  $('tabs').replaceChildren(
    ...pages.map((p) =>
      h('a', { href: `#${p.id}`, class: 'tab' + (current === p ? ' on' : '') + (dev ? '' : ' disabled') }, p.title),
    ),
  );
}

async function show(id) {
  const page = pages.find((p) => p.id === id) || pages[0];
  current = page;
  renderTabs();
  const root = $('page');
  root.replaceChildren();
  if (!dev) {
    root.append(h('section', { class: 'card center' }, h('p', {}, 'Conecte o teclado (cabo USB) e clique em ', h('b', {}, 'Conectar'), '.')));
    return;
  }
  try {
    await page.mount(root, keyboard, dev);
  } catch (e) {
    log(`Erro na tela ${page.title}:`, String(e?.message || e));
  }
}

window.addEventListener('hashchange', () => show(location.hash.slice(1)));

function setConnected(on) {
  $('status').textContent = on ? `Conectado: ${dev.productName}` : 'Desconectado';
  $('status').className = `status ${on ? 'on' : 'off'}`;
  $('connect').hidden = on;
  $('disconnect').hidden = !on;
}

$('connect').addEventListener('click', async () => {
  try {
    const devices = await keyboard.getDevices();
    if (!devices?.length) return log('Nenhum dispositivo selecionado.');
    dev = devices[0];
    log('Dispositivo:', dev.productName);
    await keyboard.init(dev.id);
    setConnected(true);
    show(location.hash.slice(1));
  } catch (e) {
    log('Erro ao conectar:', String(e));
    dev = null;
    setConnected(false);
  }
});

$('disconnect').addEventListener('click', async () => {
  try { await keyboard.closeDevice(); } catch (e) { log('closeDevice:', String(e)); }
  dev = null;
  setConnected(false);
  show(location.hash.slice(1));
  log('Desconectado.');
});

show(location.hash.slice(1));
