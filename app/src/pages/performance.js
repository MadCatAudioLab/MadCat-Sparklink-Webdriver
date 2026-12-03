// Performance — mesma organização da tela /performance oficial:
// teclado com o curso de cada tecla, ações (WASD / Selecionar tudo / Inverter / Cancelar)
// e sub-abas: Trigger, Dead Zone, Axis, Calibration, Travel Test.
import { h, run, log, toggle, stepper } from '../ui.js';
import { createKeyboard, keyName } from '../keyboard.js';
import { icon } from '../icons.js';

const WASD = [26, 4, 22, 7];
const SUBTABS = [
  ['trigger', 'Trigger'],
  ['deadzone', 'Dead Zone'],
  ['axis', 'Axis'],
  ['calibration', 'Calibration'],
  ['travel', 'Travel Test'],
];

export default {
  id: 'performance',
  title: 'Performance',
  async mount(root, { store }) {
    const { kb } = store;
    const layer0 = store.layers[0];
    const perf = new Map(); // "r-c" -> dados de performance
    const id = (k) => `${k.row}-${k.col}`;
    let minTravel = 0.01;
    try { minTravel = Number((await run('getRtPrecision', () => kb.getRtPrecision())).min) || 0.01; } catch {}
    const MAX = 3.4;
    let sub = 'trigger';
    let sel = [];

    const board = createKeyboard({
      selectable: true,
      label: (k) => keyName(layer0?.[k.row]?.[k.col]),
      badge: (k) => {
        const p = perf.get(id(k));
        if (!p) return '';
        return p.mode === 1 ? 'RT' : fmt(p.normalPress);
      },
      onSelect: (keys) => { sel = keys; renderSub(); },
    });

    const actions = [
      ['WASD', 'Keyboard', () => board.select((k) => WASD.includes(layer0?.[k.row]?.[k.col]))],
      ['Selecionar tudo', 'Check', () => board.select(() => true)],
      ['Inverter', 'RotateCcw', () => { const s = new Set(board.selected().map(id)); board.select((k) => !s.has(id(k))); }],
      ['Cancelar', 'RotateCcw', () => board.select(() => false)],
    ];

    const tabBtns = SUBTABS.map(([key, label]) =>
      h('button', { class: 'ghost' + (key === sub ? ' on' : ''), onClick: () => { sub = key; tabBtns.forEach((b, i) => b.classList.toggle('on', SUBTABS[i][0] === sub)); renderSub(); } }, label),
    );
    const content = h('div', { class: 'content' });

    root.append(
      h('div', { class: 'panel top-panel' },
        h('div', { class: 'left' }),
        board.el,
        h('div', { class: 'right' }, actions.map(([t, ic, fn]) => h('button', { class: 'ghost side-btn', onClick: fn }, icon(ic), t))),
      ),
      h('div', { class: 'panel bottom-panel' }, h('div', { class: 'subtabs' }, tabBtns), content),
    );

    // lê performance de todas as teclas
    content.append(h('p', { class: 'muted' }, 'Lendo configurações das teclas…'));
    for (const k of board.keys) {
      if (!board.el.isConnected) return; // tela trocada (ex.: Fn + número): para de ler
      if (!layer0?.[k.row]?.[k.col]) continue;
      try { perf.set(id(k), await run('getPerformance', () => kb.getPerformance({ row: k.row, col: k.col }))); } catch {}
    }
    board.refresh();
    renderSub();

    async function apply(patch) {
      if (!sel.length) return log('Selecione uma ou mais teclas.');
      for (const k of sel) {
        const p = perf.get(id(k));
        if (!p) continue;
        Object.assign(p, patch);
        try { await run('setPerformance', () => kb.setPerformance({ ...p, calibrate: 0, row: k.row, col: k.col })); } catch {}
      }
      board.refresh();
    }

    function renderSub() {
      const first = sel.length ? perf.get(id(sel[sel.length - 1])) : null;
      content.replaceChildren();
      if (!sel.length) content.append(h('p', { class: 'muted center' }, 'Selecione teclas no teclado acima (clique ou arraste).'));
      if (sub === 'trigger') {
        const rt = first?.mode === 1;
        const box = h('div', { class: 'trigger' },
          h('div', { class: 'rt-head' }, toggle({ label: 'Rapid Trigger (RT)', value: rt, onChange: async (v) => { await apply({ mode: v ? 1 : 0 }); renderSub(); } })),
        );
        if (!rt) {
          box.append(h('div', { class: 'row-center' },
            stepper({ label: 'Curso de acionamento', min: minTravel, max: MAX, step: 0.01, value: first?.normalPress ?? 1.8, unit: 'mm', vertical: true, onChange: (v) => apply({ mode: 0, normalPress: v }) })));
        } else {
          box.append(h('div', { class: 'row-center' },
            stepper({ label: 'Primeiro acionamento', min: minTravel, max: MAX, step: 0.01, value: first?.rtFirstTouch ?? 0.5, unit: 'mm', vertical: true, onChange: (v) => apply({ mode: 1, rtFirstTouch: v }) }),
            stepper({ label: 'Sensibilidade ao pressionar', min: minTravel, max: MAX, step: 0.01, value: first?.rtPress ?? 0.3, unit: 'mm', vertical: true, onChange: (v) => apply({ mode: 1, rtPress: v }) }),
            stepper({ label: 'Sensibilidade ao soltar', min: minTravel, max: MAX, step: 0.01, value: first?.rtRelease ?? 0.3, unit: 'mm', vertical: true, onChange: (v) => apply({ mode: 1, rtRelease: v }) }),
          ));
        }
        content.append(box);
      } else if (sub === 'deadzone') {
        content.append(h('div', { class: 'row-center' },
          stepper({ label: 'Zona morta ao pressionar', min: 0, max: 1, step: 0.01, value: first?.pressDeadStroke ?? 0, unit: 'mm', vertical: true, onChange: (v) => apply({ pressDeadStroke: v }) }),
          stepper({ label: 'Zona morta ao soltar', min: 0, max: 1, step: 0.01, value: first?.releaseDeadStroke ?? 0, unit: 'mm', vertical: true, onChange: (v) => apply({ releaseDeadStroke: v }) }),
        ));
      } else {
        content.append(h('p', { class: 'muted center' }, `${SUBTABS.find((s) => s[0] === sub)[1]}: em construção.`));
      }
    }
  },
};

const fmt = (v) => (v == null ? '' : Number(v).toFixed(2).replace(/0$/, ''));
