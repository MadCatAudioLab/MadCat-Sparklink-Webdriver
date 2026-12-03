// Teclas avançadas — mesma organização da tela /advancedKey oficial (conteúdo das sub-abas a fazer)
import { h } from '../ui.js';
import { createKeyboard, keyName } from '../keyboard.js';

const TABS = [
  ['SOCD', 'Prioridade entre duas teclas (ex.: A/D) — a última pressionada vence.'],
  ['DKS', 'Dynamic Keystroke: até 4 ações em pontos diferentes do curso.'],
  ['MPT', 'Multi-Point Trigger: ações diferentes em profundidades diferentes.'],
  ['MT', 'Mod-Tap: toque = uma tecla, segurar = outra.'],
  ['TGL', 'Toggle: toque alterna segurar/soltar.'],
  ['END', 'END: a tecla dispara ao chegar no fim do curso.'],
  ['RS', 'Rappy Snappy: entre duas teclas, vale a mais pressionada.'],
];

export default {
  id: 'advancedKey',
  title: 'Teclas avançadas',
  mount(root, { store }) {
    let sub = 0;
    const board = createKeyboard({ label: (k) => keyName(store.layers[0]?.[k.row]?.[k.col]) });
    const content = h('div', { class: 'content' });
    const btns = TABS.map(([t], i) => h('button', { class: 'ghost' + (i === sub ? ' on' : ''), onClick: () => { sub = i; btns.forEach((b, j) => b.classList.toggle('on', j === i)); render(); } }, t));
    const render = () => content.replaceChildren(
      h('div', { class: 'add-adv' }, '+ Adicionar tecla avançada'),
      h('p', { class: 'muted' }, TABS[sub][1]),
      h('p', { class: 'muted' }, 'Em construção.'),
    );
    root.append(
      h('div', { class: 'panel top-panel' }, h('div', { class: 'left' }), board.el, h('div', { class: 'right' })),
      h('div', { class: 'panel adv-panel' }, h('div', { class: 'subtabs' }, btns), content, h('div', { class: 'card' }, h('h3', {}, 'Teste'), h('div', { class: 'test-area' }))),
    );
    render();
  },
};
