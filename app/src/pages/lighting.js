// Iluminação — mesma organização da tela /lighting do webdriver oficial:
// abas de área (teclado principal / decorativas), liga/desliga, modos L1..Ln,
// brilho, velocidade, presets de cor e saturação (correção de cor).
import { h, run, log, slider, toggle, rgbToHex, hexToRgb } from '../ui.js';

const AREA_NAMES = ['Keyboard', 'Decorate1', 'Decorate2', 'Decorate3', 'Decorate4', 'Decorate5'];

export default {
  id: 'lighting',
  title: 'Iluminação',
  async mount(root, kb) {
    let areas = [];
    try {
      areas = (await run('getLightingArea', () => kb.getLightingArea())).areas || [];
    } catch {}
    if (!areas.length) areas = [{ index: 0, count: 20 }];
    log('Áreas de luz:', areas);

    let lamp = 'SingleLighting';
    try {
      if ((await run('getDoubleLighting', () => kb.getDoubleLighting()))?.doubleLighting) lamp = 'DoubleLighting';
    } catch {}

    const state = { areaIdx: 0, base: null, palette: [], sat: { R: 100, G: 100, B: 100 } };
    const area = () => AREA_NAMES[state.areaIdx] || 'Keyboard';
    const lampFor = () => (area() === 'Keyboard' ? lamp : 'SingleLighting');

    // ---------- UI ----------
    const tabs = h('div', { class: 'seg' });
    const modeGrid = h('div', { class: 'modes' });
    const swOpen = toggle({ label: 'Luz ligada', onChange: (v) => setBase({ open: v ? 'Open' : 'Close' }) });
    const swUp = toggle({ label: 'Luz de cima', onChange: () => setDouble() });
    const swDown = toggle({ label: 'Luz de baixo', onChange: () => setDouble() });
    const doubleBox = h('div', { class: 'row', hidden: lamp !== 'DoubleLighting' }, swUp, swDown);
    const sLum = slider({ label: 'Brilho', onChange: (v) => setBase({ luminance: v }) });
    const sSpeed = slider({ label: 'Velocidade', onChange: (v) => setBase({ speed: v }) });
    const presets = h('div', { class: 'presets' });
    const satR = slider({ label: 'R', onChange: (v) => setSat('R', v) });
    const satG = slider({ label: 'G', onChange: (v) => setSat('G', v) });
    const satB = slider({ label: 'B', onChange: (v) => setSat('B', v) });

    root.append(
      h('section', { class: 'card' },
        h('h2', {}, 'Iluminação RGB'),
        areas.length > 1 ? tabs : null,
        h('div', { class: 'cols' },
          h('div', {},
            h('h3', {}, 'Modo de luz'),
            modeGrid,
          ),
          h('div', {},
            h('h3', {}, 'Ajustes'),
            lamp === 'DoubleLighting' ? doubleBox : swOpen,
            sLum, sSpeed,
            h('h3', {}, 'Cor'),
            presets,
            h('details', {}, h('summary', {}, 'Saturação (correção de cor)'), satR, satG, satB),
          ),
        ),
      ),
    );

    areas.forEach((a, i) => {
      tabs.append(h('button', { class: 'seg-btn', 'data-i': i, onClick: () => selectArea(i) }, i === 0 ? 'Teclado principal' : `Decorativa ${i}`));
    });

    // ---------- comandos ----------
    async function setBase(patch) {
      if (!state.base) return;
      Object.assign(state.base, patch);
      const { open, mode, luminance, speed, direction, selectStaticColor } = state.base;
      await run('setLightingBase', () =>
        kb.setLightingBase({ area: area(), config: 'Base', data: { open, mode, luminance, speed, direction, selectStaticColor } }, lampFor()),
      );
      render();
    }
    function setDouble() {
      const up = swUp.querySelector('input').checked, down = swDown.querySelector('input').checked;
      return setBase({ open: up && down ? 'Open' : up ? 'OpenUp' : down ? 'OpenDown' : 'Close' });
    }
    async function setPaletteColor(i, hex) {
      state.palette[i] = hex;
      await run('setLightingPalette', () =>
        kb.setLightingPalette({ area: area(), config: 'Palette', data: { staticColors: state.palette.map(hexToRgb) } }),
      );
      await setBase({ selectStaticColor: i });
    }
    async function setSat(ch, v) {
      state.sat[ch] = v;
      await run('setLightingColorCorrection', () =>
        kb.setLightingColorCorrection({ area: area(), config: 'ColorCorrection', data: state.sat }),
      );
    }

    async function selectArea(i) {
      state.areaIdx = i;
      try {
        state.base = await run('getLightingBase', () => kb.getLightingBase({ area: area(), config: 'Base' }, lampFor()));
      } catch { state.base = null; }
      try {
        const p = await run('getLightingPalette', () => kb.getLightingPalette({ area: area(), config: 'Palette' }));
        state.palette = (p?.staticColors || []).map(rgbToHex);
      } catch { state.palette = []; }
      try {
        const c = await run('getLightingColorCorrection', () => kb.getLightingColorCorrection({ area: area(), config: 'ColorCorrection' }));
        state.sat = { R: c.R, G: c.G, B: c.B };
      } catch {}
      log('Luz', area(), state.base);
      render();
    }

    function render() {
      tabs.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('on', +b.dataset.i === state.areaIdx));
      const b = state.base;
      if (!b) return;
      const count = areas[state.areaIdx]?.count || 20;
      modeGrid.replaceChildren(
        ...Array.from({ length: count }, (_, m) =>
          h('button', { class: 'mode' + (b.mode === m ? ' on' : ''), onClick: () => setBase({ mode: m }) }, `L${m + 1}`),
        ),
      );
      swOpen.set(b.open !== 'Close');
      swUp.set(b.open === 'Open' || b.open === 'OpenUp');
      swDown.set(b.open === 'Open' || b.open === 'OpenDown');
      sLum.set(b.luminance);
      sSpeed.set(b.speed);
      presets.replaceChildren(
        ...state.palette.map((hex, i) => {
          const pick = h('input', { type: 'color', value: hex, onChange: (e) => setPaletteColor(i, e.target.value) });
          return h('div', { class: 'preset' + (b.selectStaticColor === i ? ' on' : ''), onClick: (e) => { if (e.target !== pick) setBase({ selectStaticColor: i }); } },
            i === 0 ? h('span', { class: 'rainbow' }) : pick,
            h('span', {}, `Preset ${i + 1}`),
          );
        }),
      );
      satR.set(state.sat.R); satG.set(state.sat.G); satB.set(state.sat.B);
    }

    await selectArea(0);
  },
};
