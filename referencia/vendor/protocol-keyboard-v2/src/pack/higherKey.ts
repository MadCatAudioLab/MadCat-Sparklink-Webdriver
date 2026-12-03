import { HigherKeyMode, Protocol, RW } from '../constants/byte';
import { RWType } from '../types/index';
import {
  HigherKeyDKS,
  HigherKeyEND,
  HigherKeyMDS,
  HigherKeyMPT,
  HigherKeyMT,
  HigherKeyParams,
  HigherKeyRS,
  HigherKeySOCD,
  HigherKeySOCD4,
  HigherKeySOCDV2,
  HigherKeyTGL,
  HigherKeyTURBO,
} from '../types/interface';
import { preciseCalculate } from '../utils/decimal';
import { computeHighLowByte } from '../utils/index';

const { HigherKey } = Protocol;

// export const higherKeyDataPack = (rwType: RWType, params: HigherKeyParams, mode: HigherKeyModeType): number[] => {
//   const rwValule = RW[rwType];
//   const { layer, row, col, data } = params;
//   const higherkeyMode = HigherKeyMode[mode];
//   console.log('mode: ', mode);
//   console.log('higherkeyMode: ', higherkeyMode);
//   const pack = [HigherKey, rwValule, layer, row, col, higherkeyMode];
//   return rwType === 'Write' ? [...pack, ...data] : pack;
// };
const presetPack = (rwType: RWType, params: HigherKeyParams) => {
  const { row, col, mode } = params;
  const rwValule = RW[rwType];
  const higherkeyMode = HigherKeyMode[mode];
  return [HigherKey, rwValule, row, col, higherkeyMode];
};

// 无高级键
export const higherKeyNoneDataPack = (rwType: RWType, params: HigherKeyParams) => {
  return presetPack(rwType, params);
};

// DKS
export const higherKeyDKSDataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params);
  if (rwType === 'Write') {
    const { data } = params;
    const { kcs, trps, dbs } = data as HigherKeyDKS;
    const KC1 = computeHighLowByte(kcs[0]);
    const KC2 = computeHighLowByte(kcs[1]);
    const KC3 = computeHighLowByte(kcs[2]);
    const KC4 = computeHighLowByte(kcs[3]);
    const TRPS1 = trps[0];
    const TRPS2 = trps[1];
    const TRPS3 = trps[2];
    const TRPS4 = trps[3];
    const DB1 = computeHighLowByte(preciseCalculate('multiply', dbs[0], 1000));
    const DB2 = computeHighLowByte(preciseCalculate('multiply', dbs[1], 1000));
    return [...pack, ...KC1, ...KC2, ...KC3, ...KC4, TRPS1, TRPS2, TRPS3, TRPS4, ...DB1, ...DB2];
  }
  return pack;
};

// MPT
export const higherKeyMPTDataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params);
  if (rwType === 'Write') {
    const { data } = params;
    const { kcs, dbs } = data as HigherKeyMPT;
    const KC1 = computeHighLowByte(kcs[0]);
    const KC2 = computeHighLowByte(kcs[1]);
    const KC3 = computeHighLowByte(kcs[2]);
    const DB1 = computeHighLowByte(preciseCalculate('multiply', dbs[0], 1000));
    const DB2 = computeHighLowByte(preciseCalculate('multiply', dbs[1], 1000));
    const DB3 = computeHighLowByte(preciseCalculate('multiply', dbs[2], 1000));
    return [...pack, ...KC1, ...KC2, ...KC3, ...DB1, ...DB2, ...DB3];
  }
  return pack;
};

// MT
export const higherKeyMTDataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params);
  if (rwType === 'Write') {
    const { data } = params;
    const { kcs, time } = data as HigherKeyMT;
    const KC1 = computeHighLowByte(kcs[0]);
    const KC2 = computeHighLowByte(kcs[1]);
    const times = computeHighLowByte(time);
    return [...pack, ...KC1, ...KC2, ...times];
  }
  return pack;
};

// TGL
export const higherKeyTGLDataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params);
  if (rwType === 'Write') {
    const { data } = params;
    const { kcs, time } = data as HigherKeyTGL;
    const KC1 = computeHighLowByte(kcs);
    const times = computeHighLowByte(time);
    return [...pack, ...KC1, ...times];
  }
  return pack;
};

// END
export const higherKeyENDDataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params);
  if (rwType === 'Write') {
    const { data } = params;
    const { kcs, delay } = data as HigherKeyEND;
    const KC1 = computeHighLowByte(kcs[0]);
    const KC2 = computeHighLowByte(kcs[1]);
    const delays = computeHighLowByte(delay);
    return [...pack, ...KC1, ...KC2, ...delays];
  }
  return pack;
};

// SOCD
export const higherKeySOCDDataPack = (rwType: RWType, params: HigherKeyParams | HigherKeySOCD) => {
  const pack = presetPack(rwType, params as HigherKeyParams);
  if (rwType === 'Write') {
    const { row, row2, col, col2, kcs, delay, socdMode, mode } = params as HigherKeyParams & HigherKeySOCD;
    const KC1 = computeHighLowByte(kcs[0]);
    const KC2 = computeHighLowByte(kcs[1]);
    const delays = computeHighLowByte(delay);
    const pack1 = presetPack(rwType, { row, col, mode });
    const pack2 = presetPack(rwType, { row: row2, col: col2, mode });
    let modes = [0, 0];
    if (socdMode === 0) {
      modes = [0, 0];
    } else if (socdMode === 1) {
      modes = [1, 2];
    } else if (socdMode === 2) {
      modes = [2, 1];
    } else if (socdMode === 3) {
      modes = [3, 3];
    }
    return [
      [...pack1, row2, col2, ...KC1, ...KC2, ...delays, modes[0]],
      [...pack2, row, col, ...KC2, ...KC1, ...delays, modes[1]],
    ];
  }
  return pack;
};

// SOCDV2
export const higherKeySOCDV2DataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params);
  if (rwType === 'Write') {
    const { row, col, mode, row2, col2, row3, col3, kcs, delay, socdMode } = params as HigherKeyParams &
      HigherKeySOCDV2;
    const KC1 = computeHighLowByte(kcs[0]);
    const KC2 = computeHighLowByte(kcs[1]);
    const KC3 = computeHighLowByte(kcs[2]);
    const delays = computeHighLowByte(delay);
    const pack1 = presetPack(rwType, { row, col, mode });
    const pack2 = presetPack(rwType, { row: row2, col: col2, mode });
    const pack3 = presetPack(rwType, { row: row3, col: col3, mode });
    let modes = [0, 0, 0];
    if (socdMode === 0) {
      modes = [0, 0, 0];
    } else if (socdMode === 1) {
      modes = [1, 2, 2];
    } else if (socdMode === 2) {
      modes = [2, 1, 2];
    } else if (socdMode === 3) {
      modes = [3, 3, 3];
    }
    const thirdPack =
      socdMode === 2
        ? [...pack3, row2, col2, row, col, ...KC3, ...KC2, ...KC1, ...delays, modes[2]]
        : [...pack3, row, col, row2, col2, ...KC3, ...KC1, ...KC2, ...delays, modes[2]];
    return [
      [...pack1, row2, col2, row3, col3, ...KC1, ...KC2, ...KC3, ...delays, modes[0]],
      [...pack2, row, col, row3, col3, ...KC2, ...KC1, ...KC3, ...delays, modes[1]],
      thirdPack,
    ];
  }
  return pack;
};

// SOCD4：2～4 个有效成员各写一帧，四个数据槽位始终保留，成员顺序不变。
export const higherKeySOCD4DataPack = (rwType: RWType, params: HigherKeyParams): number[] | number[][] => {
  const { row, col } = params;
  if (rwType === 'Read') return presetPack(rwType, { row, col, mode: 'NONE' });
  const {
    row2,
    col2,
    row3,
    col3,
    row4,
    col4,
    kcs,
    socdMode,
    count: requestedCount,
  } = (params.data ?? params) as HigherKeySOCD4;
  if (!Number.isInteger(socdMode) || socdMode < 0 || socdMode > 3) {
    throw new Error('SOCD4 socdMode must be an integer between 0 and 3');
  }
  if (!Array.isArray(kcs)) throw new Error('SOCD4 requires a keycode array');
  const count = requestedCount ?? kcs.length;
  if (!Number.isInteger(count) || count < 2 || count > 4) {
    throw new Error('SOCD4 count must be an integer between 2 and 4');
  }
  if (kcs.length < count || kcs.length > 4)
    throw new Error('SOCD4 requires a keycode for each active member and at most four slots');
  const activeKcs = Array.from(kcs).slice(0, count);
  if (activeKcs.some((kc) => !Number.isInteger(kc) || kc < 0x04 || kc > 0xff)) {
    throw new Error('SOCD4 keycodes must be standard keyboard usages between 0x04 and 0x00ff');
  }
  const members = [
    { row, col },
    { row: row2, col: col2 },
    { row: row3, col: col3 },
    { row: row4, col: col4 },
  ].slice(0, count);
  // 当前协议文档适用的 C015 固件矩阵为 6 行、21 列。
  if (
    members.some(
      (member) =>
        !Number.isInteger(member.row) ||
        member.row < 0 ||
        member.row >= 6 ||
        !Number.isInteger(member.col) ||
        member.col < 0 ||
        member.col >= 21,
    )
  ) {
    throw new Error('SOCD4 coordinates must be within the 6 x 21 keyboard matrix');
  }
  if (new Set(members.map((member) => `${member.row}:${member.col}`)).size !== count) {
    throw new Error('SOCD4 requires distinct physical keys for all active members');
  }
  const data = [socdMode, count];
  members.forEach((member, index) => data.push(member.row, member.col, ...computeHighLowByte(activeKcs[index])));
  data.push(...new Array<number>((4 - count) * 4).fill(0));
  return members.map((member) => [...presetPack(rwType, { ...member, mode: 'SOCD4' }), ...data]);
};

// RS
export const higherKeyRSDataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params as HigherKeyParams);
  const { data, row, col, mode } = params;
  if (rwType === 'Write') {
    const { row2, col2, kcs, delay } = data as HigherKeyRS;

    const KC1 = computeHighLowByte(kcs[0]);
    const KC2 = computeHighLowByte(kcs[1]);
    const delays = computeHighLowByte(delay);
    const pack1 = presetPack(rwType, { row, col, mode });
    const pack2 = presetPack(rwType, { row: row2, col: col2, mode });
    return [
      [...pack1, row2, col2, ...KC1, ...KC2, ...delays],
      [...pack2, row, col, ...KC2, ...KC1, ...delays],
    ];
  }
  return pack;
};

// MDS
export const higherKeyMDSDataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params as HigherKeyParams);
  if (rwType === 'Write') {
    const { data } = params;
    const { kcs, delay, row2, col2, len } = data as HigherKeyMDS;
    const KC1 = computeHighLowByte(kcs[0]);
    const KC2 = computeHighLowByte(kcs[1]);
    const KC3 = computeHighLowByte(kcs[2]);
    const KC4 = computeHighLowByte(kcs[3]);
    const KC5 = computeHighLowByte(kcs[4]);
    const KC6 = computeHighLowByte(kcs[5]);
    const KC7 = computeHighLowByte(kcs[6]);
    const KC8 = computeHighLowByte(kcs[7]);
    const KC9 = computeHighLowByte(kcs[8]);
    const KC10 = computeHighLowByte(kcs[9]);
    const delays = computeHighLowByte(delay);
    return [
      ...pack,
      len,
      ...delays,
      row2[0],
      col2[0],
      ...KC1,
      row2[1],
      col2[1],
      ...KC2,
      row2[2],
      col2[2],
      ...KC3,
      row2[3],
      col2[3],
      ...KC4,
      row2[4],
      col2[4],
      ...KC5,
      row2[5],
      col2[5],
      ...KC6,
      row2[6],
      col2[6],
      ...KC7,
      row2[7],
      col2[7],
      ...KC8,
      row2[8],
      col2[8],
      ...KC9,
      row2[9],
      col2[9],
      ...KC10,
    ];
  }
  return pack;
};

export const higherKeyTURBODataPack = (rwType: RWType, params: HigherKeyParams) => {
  const pack = presetPack(rwType, params as HigherKeyParams);
  if (rwType === 'Write') {
    const { data } = params;
    const { row2, col2, kcs, delay } = data as HigherKeyTURBO;
    const KC1 = computeHighLowByte(kcs);
    const delays = computeHighLowByte(delay);
    return [...pack, row2, col2, ...KC1, ...delays];
  }
  return pack;
};

export const higherKeyDataPack = (rwType: RWType, params: HigherKeyParams): number[] | number[][] => {
  const { mode } = params;
  switch (mode) {
    case 'NONE':
      return higherKeyNoneDataPack(rwType, params);
    case 'DKS':
      return higherKeyDKSDataPack(rwType, params);
    case 'MPT':
      return higherKeyMPTDataPack(rwType, params);
    case 'MT':
      return higherKeyMTDataPack(rwType, params);
    case 'TGL':
      return higherKeyTGLDataPack(rwType, params);
    case 'END':
      return higherKeyENDDataPack(rwType, params);
    case 'SOCD':
      return higherKeySOCDDataPack(rwType, params);
    case 'RS':
      return higherKeyRSDataPack(rwType, params);
    case 'MDS':
      return higherKeyMDSDataPack(rwType, params);
    case 'TURBO':
      return higherKeyTURBODataPack(rwType, params);
    case 'SOCDV2':
      return higherKeySOCDV2DataPack(rwType, params);
    case 'SOCD4':
      return higherKeySOCD4DataPack(rwType, params);
    default:
      return higherKeyNoneDataPack(rwType, params);
  }
};
