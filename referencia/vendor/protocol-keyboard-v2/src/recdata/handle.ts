import { REPORT_DATA_TYPE } from '../types/index';
import { u8ToU16 } from '../utils/index';

// 键盘模式
export const keyboardTypeRecData = (data: REPORT_DATA_TYPE) => {
  // 使能位：Bit0 Xbox支持；Bit1 普通手柄支持；Bit7 手柄使能位
  const flags = data[2];
  const xboxSupported = (flags & 0x01) !== 0; // Bit0
  const normalSupported = (flags & 0x02) !== 0; // Bit1
  const handleEnabled = (flags & 0x80) !== 0; // Bit7

  const mode = data[3]; // 当前设备模式 0：普通键盘 1：Xbox手柄 2：普通手柄
  const xVid = u8ToU16(data[4], data[5]); // Xbox手柄 VID
  const xPid = u8ToU16(data[6], data[7]); // Xbox手柄 PID
  const nVid = u8ToU16(data[8], data[9]); // 普通手柄 VID
  const nPid = u8ToU16(data[10], data[11]); // 普通手柄 PID

  const compatibilityMode = data[16] !== 0; // 是否开启兼容模式  0关闭 1开启

  return { xboxSupported, normalSupported, handleEnabled, mode, xVid, xPid, nVid, nPid, compatibilityMode };
};
