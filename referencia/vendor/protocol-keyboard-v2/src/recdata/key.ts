import { REPORT_DATA_TYPE } from '../types/index';
import {
  calcDoubleLowToSingleHigh,
  convertTwoBytesToThreeSegments,
  keycodeToLayout,
  keycodeToLayoutStyle,
  u8ToU16,
} from '../utils/index';

export const keyLayoutStyleRecData = (data: REPORT_DATA_TYPE) => {
  const keyLayoutStyleData = convertTwoBytesToThreeSegments(new Uint8Array(data.slice(3, 64)));
  const keyLayoutStyle = keycodeToLayoutStyle(keyLayoutStyleData);
  return { keyLayoutStyle };
};

export const keyLayoutRecData = (data: REPORT_DATA_TYPE) => {
  const layer = data[2];
  const row = data[3];
  const keycodes = calcDoubleLowToSingleHigh(new Uint8Array(data.slice(4, 64)));
  const keyboardLayout = keycodeToLayout(keycodes);
  return { layer, row, keyboardLayout };
};

export const keyCodeRecData = (data: REPORT_DATA_TYPE) => {
  const layer = data[2];
  const row = data[3];
  const col = data[4];
  const keycode = u8ToU16(data[5], data[6]);
  return { layer, row, col, keycode };
};

export const defaultKeyLayouRecData = (data: REPORT_DATA_TYPE) => {
  const systemAndfn = data[2];
  const row = data[3];
  const system = systemAndfn >> 4;
  const fn = systemAndfn & 0x0f;
  const rowKeyCodes = calcDoubleLowToSingleHigh(new Uint8Array(data.slice(4, 64)));
  const keyCodes = keycodeToLayout(rowKeyCodes);
  return { system, fn, row, keyCodes };
};
