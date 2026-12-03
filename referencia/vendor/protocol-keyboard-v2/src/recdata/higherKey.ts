// import { HigherKeyMode } from '../constants/byte';
import { REPORT_DATA_TYPE } from '../types/index';
import { HigherKeySOCD4Result } from '../types/interface';
import { preciseCalculate } from '../utils/decimal';
import { u8ToU16 } from '../utils/index';

// 无高级键
export const higherKeyNoneRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  return { row, col, mode };
};
// DKS模式
export const higherKeyDKSRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const KC1 = u8ToU16(data[5], data[6]);
  const KC2 = u8ToU16(data[7], data[8]);
  const KC3 = u8ToU16(data[9], data[10]);
  const KC4 = u8ToU16(data[11], data[12]);
  const TRPS1 = data[13];
  const TRPS2 = data[14];
  const TRPS3 = data[15];
  const TRPS4 = data[16];
  const DB1 = u8ToU16(data[17], data[18]);
  const DB2 = u8ToU16(data[19], data[20]);
  const dksData = {
    kcs: [KC1, KC2, KC3, KC4],
    trps: [TRPS1, TRPS2, TRPS3, TRPS4],
    dbs: [preciseCalculate('divide', DB1, 1000), preciseCalculate('divide', DB2, 1000)],
  };
  return { row, col, mode, data: dksData };
};

// MPT模式
export const higherKeyMPTRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const KC1 = u8ToU16(data[5], data[6]);
  const KC2 = u8ToU16(data[7], data[8]);
  const KC3 = u8ToU16(data[9], data[10]);
  const DB1 = u8ToU16(data[11], data[12]);
  const DB2 = u8ToU16(data[13], data[14]);
  const DB3 = u8ToU16(data[15], data[16]);
  const mptData = {
    kcs: [KC1, KC2, KC3],
    dbs: [DB1, DB2, DB3],
  };
  return { row, col, mode, data: mptData };
};

// MT模式
export const higherKeyMTRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const KC1 = u8ToU16(data[5], data[6]);
  const KC2 = u8ToU16(data[7], data[8]);
  const time = u8ToU16(data[9], data[10]);
  const mtData = {
    kcs: [KC1, KC2],
    time,
  };
  return { row, col, mode, data: mtData };
};

// TGL模式
export const higherKeyTGLRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const KC1 = u8ToU16(data[5], data[6]);
  const time = u8ToU16(data[7], data[8]);
  const tglData = {
    kcs: KC1,
    time,
  };
  return { row, col, mode, data: tglData };
};

// END模式
export const higherKeyENDRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const KC1 = u8ToU16(data[5], data[6]);
  const KC2 = u8ToU16(data[7], data[8]);
  const delay = u8ToU16(data[9], data[10]);
  const endData = {
    kcs: [KC1, KC2],
    delay,
  };
  return { row, col, mode, data: endData };
};
/**
 *
 * row，col表示绑定按键的FN层，行，列坐标（即第一个按键坐标）
 * MODE表示模式，共有四种模式：0=后覆盖，1=a优先，2=b优先，3=中性
 */
// SOCD模式
export const higherKeySOCDRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const row2 = data[5];
  const col2 = data[6];
  const KC1 = u8ToU16(data[7], data[8]);
  const KC2 = u8ToU16(data[9], data[10]);
  const delay = u8ToU16(data[11], data[12]);
  const socdMode = data[13];
  const socdData = {
    row2,
    col2,
    kcs: [KC1, KC2],
    delay,
    socdMode,
  };
  return { row, col, mode, data: socdData };
};

// RS模式
export const higherKeyRSRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const row2 = data[5];
  const col2 = data[6];
  const KC1 = u8ToU16(data[7], data[8]);
  const KC2 = u8ToU16(data[9], data[10]);
  const delay = u8ToU16(data[11], data[12]);
  const rsData = {
    row2,
    col2,
    kcs: [KC1, KC2],
    delay,
  };
  return { row, col, mode, data: rsData };
};

export const higherKeyMDSRecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const len = data[5];
  const delay = u8ToU16(data[6], data[7]);

  const r1 = data[8];
  const c1 = data[9];
  const KC1 = u8ToU16(data[10], data[11]);
  const r2 = data[12];
  const c2 = data[13];
  const KC2 = u8ToU16(data[14], data[15]);
  const r3 = data[16];
  const c3 = data[17];
  const KC3 = u8ToU16(data[18], data[19]);
  const r4 = data[20];
  const c4 = data[21];
  const KC4 = u8ToU16(data[22], data[23]);
  const r5 = data[24];
  const c5 = data[25];
  const KC5 = u8ToU16(data[26], data[27]);
  const r6 = data[28];
  const c6 = data[29];
  const KC6 = u8ToU16(data[30], data[31]);
  const r7 = data[32];
  const c7 = data[33];
  const KC7 = u8ToU16(data[34], data[35]);
  const r8 = data[36];
  const c8 = data[37];
  const KC8 = u8ToU16(data[38], data[39]);
  const r9 = data[40];
  const c9 = data[41];
  const KC9 = u8ToU16(data[42], data[43]);
  const r10 = data[44];
  const c10 = data[45];
  const KC10 = u8ToU16(data[46], data[47]);

  const mdsData = {
    row2: [r1, r2, r3, r4, r5, r6, r7, r8, r9, r10],
    col2: [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10],
    kcs: [KC1, KC2, KC3, KC4, KC5, KC6, KC7, KC8, KC9, KC10],
    delay,
  };
  return { row, col, mode, len, data: mdsData };
};

export const higherKeyTURBORecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const row2 = data[5];
  const col2 = data[6];
  const KC1 = u8ToU16(data[7], data[8]);
  const delay = u8ToU16(data[9], data[10]);

  const turboData = {
    row2,
    col2,
    kcs: KC1,
    delay,
  };

  return { row, col, mode, data: turboData };
};

// SOCDV2模式
export const higherKeySOCDV2RecData = (data: REPORT_DATA_TYPE) => {
  const row = data[2];
  const col = data[3];
  const mode = data[4];
  const row2 = data[5];
  const col2 = data[6];
  const row3 = data[7];
  const col3 = data[8];
  const KC1 = u8ToU16(data[9], data[10]);
  const KC2 = u8ToU16(data[11], data[12]);
  const KC3 = u8ToU16(data[13], data[14]);
  const delay = u8ToU16(data[15], data[16]);
  const socdMode = data[17];
  const socdData = {
    row2,
    col2,
    row3,
    col3,
    kcs: [KC1, KC2, KC3],
    delay,
    socdMode,
  };
  return { row, col, mode, data: socdData };
};

// 帧头坐标是本次访问的成员；数据区的第一个成员始终是原始组内序号 0，不能混用。
export const higherKeySOCD4RecData = (data: REPORT_DATA_TYPE): HigherKeySOCD4Result => {
  if (data.length < 23) throw new Error('Incomplete SOCD4 response');
  if (data[4] !== 0x00 && data[4] !== 0x0f) throw new Error('Invalid SOCD4 response mode');
  // 旧驱动将 count 留为 0，固件约定按四成员处理；无效槽位不作为真实按键返回。
  const count = data[6] === 0 ? 4 : data[6];
  if (count < 2 || count > 4) throw new Error('Invalid SOCD4 response count');
  return {
    row: data[2],
    col: data[3],
    mode: data[4],
    data: {
      count,
      socdMode: data[5],
      row: data[7],
      col: data[8],
      row2: data[11],
      col2: data[12],
      ...(count >= 3 ? { row3: data[15], col3: data[16] } : {}),
      ...(count === 4 ? { row4: data[19], col4: data[20] } : {}),
      kcs: Array.from({ length: count }, (_, index) => u8ToU16(data[9 + index * 4], data[10 + index * 4])),
    },
  };
};
