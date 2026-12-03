import { REPORT_DATA_TYPE } from '../types/index';
import { IDeviceFeature, IVersion } from '../types/interface';

export const deviceProtocolRecData = (data: REPORT_DATA_TYPE): IVersion => {
  // V1.0.0.0 命名
  const mainVersion = data[2];
  const subVersion = data[3];
  const hardwareVersion = data[4];
  const softwareVersion = data[5];
  return { mainVersion, subVersion, hardwareVersion, softwareVersion };
};

export const deviceInfoRecData = (data: REPORT_DATA_TYPE) => {
  const type = data[2];
  // const subType = type === 0x01 ? (data[3] as KeyboardSubType) : data[3];
  const subType = data[3];

  // const layout = data[4];
  // const keyboardType = data[5];

  const boardIdValue = data.slice(4, 8);

  // 原始字节数组 [0x01, 0x02, 0x03, 0x04]

  // 小端序转换为32位整数（低字节在前）
  const littleEndianValue =
    (boardIdValue[3] << 0) | (boardIdValue[2] << 8) | (boardIdValue[1] << 16) | (boardIdValue[0] << 24);
  // const boardId = littleEndianValue.toString(16).padStart(8, '0'); // 16进制字符串
  const boardId = littleEndianValue; // 10进制

  const appVersion = data.slice(8, 12).join('.');
  const pcbVersion = data.slice(12, 16).join('-');
  const runModeVersion = data[16];
  const sn = data.slice(17, 29).join('');
  const decoder = new TextDecoder('utf-8');
  const timestamp = decoder.decode(new Uint8Array(data.slice(29, 41)).filter((byte) => byte !== 0x00));

  return { type, subType, boardId, appVersion, pcbVersion, runModeVersion, sn, timestamp };
};

export const deviceFeatureRecData = (data: REPORT_DATA_TYPE): IDeviceFeature => {
  // offset - 0x00: 键盘轴体类型
  const axisTypeByte = data[2];
  const axisType = {
    mechanical: !!(axisTypeByte & 0x01), // Bit 0: 机械轴
    magnetic: !!(axisTypeByte & 0x02), // Bit 1: 磁轴
    optical: !!(axisTypeByte & 0x04), // Bit 2: 光轴
    inductive: !!(axisTypeByte & 0x08), // Bit 3: 电感轴
    magnetic3D: !!(axisTypeByte & 0x10), // Bit 4: 3D磁轴
  };

  // offset - 0x01: 连接模式
  const connectionModeByte = data[3];
  const connectionMode = {
    usb: !!(connectionModeByte & 0x01), // Bit 0: USB
    mode2_4G: !!(connectionModeByte & 0x02), // Bit 1: 2.4G
    ble: !!(connectionModeByte & 0x04), // Bit 2: BLE
    usb3: !!(connectionModeByte & 0x08), // Bit 3: USB 3.0
  };

  // offset - 0x02: 基础功能
  const basicFunctionsByte = data[4];
  const basicFunctions = {
    rgbLighting: !!(basicFunctionsByte & 0x01), // Bit 0: RGB灯光
    knob: !!(basicFunctionsByte & 0x02), // Bit 1: 旋钮
  };

  // offset - 0x03: 扩展功能
  const extendedFunctionsByte = data[5];
  const extendedFunctions = {
    smallScreen: !!(extendedFunctionsByte & 0x01), // Bit 0: 小尺寸屏
    fullScreen: !!(extendedFunctionsByte & 0x02), // Bit 1: 全尺寸屏
    hapticFeedback: !!(extendedFunctionsByte & 0x04), // Bit 2: 模拟触感
    voicePlayback: !!(extendedFunctionsByte & 0x08), // Bit 3: 语音播放
    voiceRecognition: !!(extendedFunctionsByte & 0x10), // Bit 4: 语音识别
    gamepad: !!(extendedFunctionsByte & 0x20), // Bit 5: 模拟手柄
    dotMatrix: !!(extendedFunctionsByte & 0x40), // Bit 6: 点阵屏
  };

  return {
    axisType,
    connectionMode,
    basicFunctions,
    extendedFunctions,
  };
};
