import { KeyLayout, Protocol } from '../constants/byte';
import { IKeyCode, IKeyDefaultKeyLayout, IKeyLayout, IKeyLayoutStyle } from '../types/interface';
import { calcSingleHightoDoubleLow, computeHighLowByte } from '../utils/index';

const { LayoutAndKey } = Protocol;
const { GetKeyLayout, SetKeyLayout, GetKeyCode, SetKeyCode, GetKeyLayoutStyle, GetKeyLayoutDefault } = KeyLayout;

// 获取按键布局样式
export const getKeyLayoutStyleDataPack = (param: IKeyLayoutStyle) => {
  const { row } = param;
  return [LayoutAndKey, GetKeyLayoutStyle, row];
};

// 获取按键布局
export const getKeyLayoutDataPack = (param: IKeyLayout) => {
  const { layer, row } = param;
  return [LayoutAndKey, GetKeyLayout, layer, row];
};

// 设置按键布局
export const setKeyLayoutDataPack = (param: IKeyLayout): number[] => {
  const { layer, row, keycodes } = param;
  const code = calcSingleHightoDoubleLow(keycodes);
  return [LayoutAndKey, SetKeyLayout, layer, row, ...code];
};

// 获取按键keycode
export const getKeyCodeDataPack = (param: IKeyCode) => {
  const { layer, row, col } = param;
  return [LayoutAndKey, GetKeyCode, layer, row, col];
};

// 设置按键keycode
export const setKeyCodeDataPack = (param: IKeyCode) => {
  const { layer, row, col, keycode } = param;
  const code = computeHighLowByte(keycode);
  return [LayoutAndKey, SetKeyCode, layer, row, col, ...code];
};

// 获取默认的按键布局
export const getDefaultKeyLayoutDataPack = (param: IKeyDefaultKeyLayout) => {
  const { fn, system, row } = param;
  // 1B转换8bit system占用4-7bit layer占用0-3bit
  const systemAndfn = (system << 4) | fn;
  return [LayoutAndKey, GetKeyLayoutDefault, systemAndfn, row];
};
