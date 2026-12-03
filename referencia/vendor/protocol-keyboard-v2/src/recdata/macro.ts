import { REPORT_DATA_TYPE } from '../types/index';
import { decodeMacroBytesArrayLE, u8ToU16 } from '../utils/index';

// 宏模式的解包

export const getMacroModeRecData = (data: REPORT_DATA_TYPE) => {
  const macroId = data[2];
  const valid = data[3];
  const actNum = u8ToU16(data[4], data[5]);
  const repNum = u8ToU16(data[6], data[7]);
  const mode = data[8];
  return { macroId, mode, valid: valid === 1, actNum, repNum };
};

// 宏数据的解包
export const getMacroRecData = (data: REPORT_DATA_TYPE) => {
  const macroId = data[2];
  const offset = data[3];
  const datas = data.slice(4, 4 + 60); // 截取下标 4 到 63，共 60 个字节
  const macros = [];
  for (let i = 0; i < datas.length; i += 4) {
    const chunk = datas.slice(i, i + 4) as number[];
    if (chunk.length === 4) {
      const decoded = decodeMacroBytesArrayLE(chunk);
      macros.push(decoded);
    }
  }

  return { macroId, offset, macros };
};
