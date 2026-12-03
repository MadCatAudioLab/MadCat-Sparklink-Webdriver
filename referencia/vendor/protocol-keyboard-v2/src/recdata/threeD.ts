import { IThreeDAxisCount, IThreeDAxisPosition, IThreeDKeycodes, IThreeDPerformance } from '../types/interface';
import { REPORT_DATA_TYPE } from '../types/type';

// 计算双字节值
const getDoubleByteValue = (byte1: number, byte2: number) => {
  return (byte2 << 8) | byte1;
};

// 解析3D磁轴性能参数
export const getThreeDPerformanceRecData = (data: REPORT_DATA_TYPE): IThreeDPerformance => {
  return {
    row: data[2],
    col: data[3],
    angle1Start: getDoubleByteValue(data[4], data[5]),
    angle1End: getDoubleByteValue(data[6], data[7]),
    angle2Start: getDoubleByteValue(data[8], data[9]),
    angle2End: getDoubleByteValue(data[10], data[11]),
    angle3Start: getDoubleByteValue(data[12], data[13]),
    angle3End: getDoubleByteValue(data[14], data[15]),
    angle4Start: getDoubleByteValue(data[16], data[17]),
    angle4End: getDoubleByteValue(data[18], data[19]),
    angle1ZTrigger: getDoubleByteValue(data[20], data[21]),
    angle1ZRelease: getDoubleByteValue(data[22], data[23]),
    angle2ZTrigger: getDoubleByteValue(data[24], data[25]),
    angle2ZRelease: getDoubleByteValue(data[26], data[27]),
    angle3ZTrigger: getDoubleByteValue(data[28], data[29]),
    angle3ZRelease: getDoubleByteValue(data[30], data[31]),
    angle4ZTrigger: getDoubleByteValue(data[32], data[33]),
    angle4ZRelease: getDoubleByteValue(data[34], data[35]),
    calibrateFlag: data[36], // 校准标志：0-未校准，1-已校准，2-新校准
  };
};

// 解析3D磁轴数据
export const getThreeDAxisDataRecData = (data: REPORT_DATA_TYPE) => {
  const threeDAxis = data[18];
  // 提取低4位，转换为二进制表示的4个按键状态
  const threeDStatus = {
    key1: !!(threeDAxis & 0x01), // 第1位 (1)
    key2: !!(threeDAxis & 0x02), // 第2位 (2)
    key3: !!(threeDAxis & 0x04), // 第3位 (4)
    key4: !!(threeDAxis & 0x08), // 第4位 (8)
    rawValue: threeDAxis, // 原始值
  };
  return {
    row: data[2],
    col: data[3],
    zAngle: getDoubleByteValue(data[5], data[6]),
    yAngle: getDoubleByteValue(data[7], data[8]),
    zTravel: getDoubleByteValue(data[9], data[10]),
    zADC: getDoubleByteValue(data[11], data[12]),
    yADC: getDoubleByteValue(data[13], data[14]),
    lzADC: getDoubleByteValue(data[15], data[16]),
    isCalibrate: data[17] as 0 | 1 | 2,
    threeDStatus,
  };
};

// 解析3D磁轴键值设置
export const getThreeDKeycodesRecData = (data: REPORT_DATA_TYPE): IThreeDKeycodes => {
  return {
    row: data[2],
    col: data[3],
    operation: data[4],
    keycodes: {
      keycode1_1: getDoubleByteValue(data[5], data[6]),
      keycode1_2: getDoubleByteValue(data[7], data[8]),
      keycode1_3: getDoubleByteValue(data[9], data[10]),
      keycode1_4: getDoubleByteValue(data[11], data[12]),
      keycode2_1: getDoubleByteValue(data[13], data[14]),
      keycode2_2: getDoubleByteValue(data[15], data[16]),
      keycode2_3: getDoubleByteValue(data[17], data[18]),
      keycode2_4: getDoubleByteValue(data[19], data[20]),
      keycode3_1: getDoubleByteValue(data[21], data[22]),
      keycode3_2: getDoubleByteValue(data[23], data[24]),
      keycode3_3: getDoubleByteValue(data[25], data[26]),
      keycode3_4: getDoubleByteValue(data[27], data[28]),
      keycode4_1: getDoubleByteValue(data[29], data[30]),
      keycode4_2: getDoubleByteValue(data[31], data[32]),
      keycode4_3: getDoubleByteValue(data[33], data[34]),
      keycode4_4: getDoubleByteValue(data[35], data[36]),
    },
  };
};

// 解析3D磁轴个数
export const getThreeDAxisCountRecData = (data: REPORT_DATA_TYPE): IThreeDAxisCount => {
  return {
    row: data[3], // row[1B]行序号
    count: data[4], // [1B]磁轴个数
  };
};

// 解析3D磁轴位置
export const getThreeDAxisPositionRecData = (data: REPORT_DATA_TYPE): IThreeDAxisPosition => {
  data = Array.from(data);
  const row = data[3]; // row[1B]行序号
  const cols = data.slice(4) as number[];

  return {
    row,
    cols,
  };
};
