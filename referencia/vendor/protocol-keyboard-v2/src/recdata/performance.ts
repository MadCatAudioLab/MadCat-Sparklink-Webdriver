import { REPORT_DATA_TYPE } from '../types/index';
import { IPerformanceData } from '../types/interface';
import { preciseCalculate } from '../utils/decimal';
import { u8ToU16 } from '../utils/index';

export const getPerformanceRecData = (data: REPORT_DATA_TYPE): IPerformanceData => {
  const mode = data[4];
  const normalPress = preciseCalculate('divide', u8ToU16(data[5], data[6]), 1000);
  const normalRelease = preciseCalculate('divide', u8ToU16(data[7], data[8]), 1000);
  const rtFirstTouch = preciseCalculate('divide', u8ToU16(data[9], data[10]), 1000);
  const rtPress = preciseCalculate('divide', u8ToU16(data[11], data[12]), 1000);
  const rtRelease = preciseCalculate('divide', u8ToU16(data[13], data[14]), 1000);
  const pressDeadStroke = preciseCalculate('divide', u8ToU16(data[15], data[16]), 1000);
  const releaseDeadStroke = preciseCalculate('divide', u8ToU16(data[17], data[18]), 1000);
  const axis = data[19];
  const calibrate = data[20];
  const axisV2Id = u8ToU16(data[21], data[22]);
  const axisRangeMax = u8ToU16(data[23], data[24]);
  const axisCoefficient = u8ToU16(data[25], data[26]);

  return {
    mode,
    normalPress,
    normalRelease,
    rtFirstTouch,
    rtPress,
    rtRelease,
    pressDeadStroke,
    releaseDeadStroke,
    axis,
    calibrate,
    axisV2Id,
    axisRangeMax,
    axisCoefficient,
  };
};

// 获取abc采样数据
export const getADCRecData = (data: REPORT_DATA_TYPE) => {
  const ADC = data[2];
  const row = data[3];
  const adcData: number[] = [];
  const dataSlice = data.slice(4);

  // 每两个字节组合成一个16位数
  for (let i = 0; i < dataSlice.length; i += 2) {
    if (i + 1 < dataSlice.length) {
      // 低字节在前，高字节在后
      const highByte = dataSlice[i];
      const lowByte = dataSlice[i + 1];
      const value = u8ToU16(highByte, lowByte);
      adcData.push(value);
    }
  }

  return { adc: ADC, row, data: adcData };
};

export const getRouteRecData = (data: REPORT_DATA_TYPE) => {
  const route = data[2];
  const row = data[3];
  const routeData: number[] = [];
  const dataSlice = data.slice(4);

  // 每两个字节组合成一个16位数
  for (let i = 0; i < dataSlice.length; i += 2) {
    if (i + 1 < dataSlice.length) {
      // 低字节在前，高字节在后
      const highByte = dataSlice[i];
      const lowByte = dataSlice[i + 1];
      const value = u8ToU16(highByte, lowByte);
      routeData.push(value);
    }
  }
  return { route, row, data: routeData };
};

export const getCalibrateRecData = (data: REPORT_DATA_TYPE) => {
  const calibrate = data[2];
  const row = data[3];
  const calibrateData: number[] = [];
  const dataSlice = data.slice(4);

  // 每两个字节组合成一个16位数
  for (let i = 0; i < dataSlice.length; i += 2) {
    if (i + 1 < dataSlice.length) {
      const highByte = dataSlice[i];
      const lowByte = dataSlice[i + 1];
      const value = u8ToU16(highByte, lowByte);
      calibrateData.push(value);
    }
  }
  return { calibrate, row, data: calibrateData };
};

export const getKeyStatusRecData = (data: REPORT_DATA_TYPE) => {
  const calibrate = data[2];
  const row = data[3];
  const calibrateData: number[] = [];
  const dataSlice = data.slice(4);

  // 每两个字节组合成一个16位数
  for (let i = 0; i < dataSlice.length; i += 2) {
    if (i + 1 < dataSlice.length) {
      const highByte = dataSlice[i];
      const lowByte = dataSlice[i + 1];
      const value = u8ToU16(highByte, lowByte);
      calibrateData.push(value);
    }
  }
  return { calibrate, row, data: calibrateData };
};
