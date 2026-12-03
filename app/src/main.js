import XDKeyboardV2 from '@sparklinkplayjoy/sdk-keyboard-v2';
import { deviceFilters } from './devices.js';

const $ = (id) => document.getElementById(id);
const log = (...a) => {
  const line = a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' ');
  $('log').textContent += `[${new Date().toLocaleTimeString()}] ${line}\n`;
  $('log').scrollTop = $('log').scrollHeight;
  console.log(...a);
};

if (!('hid' in navigator)) {
  $('nohid').hidden = false;
  $('connect').disabled = true;
}

// mesma configuração do webdriver oficial: usagePage 0xFFB0, usage 0x01
const keyboard = new XDKeyboardV2({ configs: deviceFilters, usage: 1, usagePage: [0xffb0] });
window.keyboard = keyboard; // acesso pelo console (F12) para testes

function setConnected(on, name = '') {
  $('status').textContent = on ? `Conectado: ${name}` : 'Desconectado';
  $('status').className = `status ${on ? 'on' : 'off'}`;
  $('connect').disabled = on;
  $('disconnect').disabled = !on;
  if (!on) $('info').hidden = true;
}

function showInfo(obj) {
  const dl = $('infoList');
  dl.innerHTML = '';
  for (const [k, v] of Object.entries(obj)) {
    const dt = document.createElement('dt');
    dt.textContent = k;
    const dd = document.createElement('dd');
    dd.textContent = typeof v === 'object' ? JSON.stringify(v) : String(v);
    dl.append(dt, dd);
  }
  $('info').hidden = false;
}

const hex = (n) => '0x' + Number(n).toString(16).toUpperCase().padStart(4, '0');

$('connect').addEventListener('click', async () => {
  try {
    const devices = await keyboard.getDevices();
    if (!devices?.length) return log('Nenhum dispositivo selecionado.');
    const dev = devices[0];
    log('Dispositivo:', dev.productName, hex(dev.vendorId), hex(dev.productId));
    await keyboard.init(dev.id);
    setConnected(true, dev.productName);

    const info = { Nome: dev.productName, VID: hex(dev.vendorId), PID: hex(dev.productId) };
    try { Object.assign(info, { Protocolo: await keyboard.getProtocolVersion() }); } catch (e) { log('getProtocolVersion falhou:', String(e)); }
    try { Object.assign(info, await keyboard.getDevicesInfo()); } catch (e) { log('getDevicesInfo falhou:', String(e)); }
    try { info['Taxa de polling'] = (await keyboard.getRateOfReturn())?.key; } catch (e) { log('getRateOfReturn falhou:', String(e)); }
    showInfo(info);
    log('Informações lidas.');
  } catch (e) {
    log('Erro ao conectar:', String(e));
    setConnected(false);
  }
});

$('disconnect').addEventListener('click', async () => {
  try { await keyboard.closeDevice(); } catch (e) { log('closeDevice:', String(e)); }
  setConnected(false);
  log('Desconectado.');
});
