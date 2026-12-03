import { AxisDataType, PerformanceType, Protocol } from '../constants/byte';
import { IADC, IAxisPerformance, IPerformance } from '../types/interface';
import { preciseCalculate } from '../utils/decimal';

const { Performance } = Protocol;
const { GetPerformance, SetPerformance, AxisData } = PerformanceType;
const { ADC, Route, Calibrate, KeyStatus } = AxisDataType;
import { computeHighLowByte } from '../utils/index';

export const getPerformanceDataPack = (param: IPerformance) => {
  const { row, col } = param;
  return [Performance, GetPerformance, row, col];
};

const computeHighLowByteToNumber = (value: number) => {
  if (value === null || value === undefined || value === 0) {
    return [0, 0];
  }
  return computeHighLowByte(value);
};
const toNumber = (value: number) => {
  if (value === null || value === undefined || value === 0) {
    return 0;
  }
  return value;
};

// 写一个辅组函数判断 null undefined 0 ''
// 如果是的话这个地方全部都置为0
export const setPerformanceDataPack = (param: IAxisPerformance) => {
  const {
    mode,
    normalPress,
    normalRelease,
    rtFirstTouch,
    rtPress,
    rtRelease,
    pressDeadStroke,
    releaseDeadStroke,
    axis,
    row,
    col,
    calibrate,
    axisV2Id,
    axisCoefficient,
    axisRangeMax,
  } = param;
  const computeAxisCoefficient = toNumber(axisCoefficient) === 0 ? [0, 0] : computeHighLowByte(axisCoefficient);
  const computeAxisRangeMax = toNumber(axisRangeMax) === 0 ? [0, 0] : computeHighLowByte(axisRangeMax);

  return [
    Performance,
    SetPerformance,
    row,
    col,
    mode,
    ...computeHighLowByte(preciseCalculate('multiply', normalPress, 1000)),
    ...computeHighLowByte(preciseCalculate('multiply', normalRelease ?? 0, 1000)),
    ...computeHighLowByte(preciseCalculate('multiply', rtFirstTouch, 1000)),
    ...computeHighLowByte(preciseCalculate('multiply', rtPress, 1000)),
    ...computeHighLowByte(preciseCalculate('multiply', rtRelease, 1000)),
    ...computeHighLowByte(preciseCalculate('multiply', pressDeadStroke, 1000)),
    ...computeHighLowByte(preciseCalculate('multiply', releaseDeadStroke, 1000)),
    axis,
    calibrate,
    // 判断这个地方不是null undefined 0 '' 如果是的话这个地方全部都置为0
    ...computeHighLowByteToNumber(axisV2Id),
    ...computeAxisRangeMax,
    ...computeAxisCoefficient,
  ];
};

export const adcDataPack = (param: IADC) => {
  const { row } = param;
  return [Performance, AxisData, ADC, row];
};

export const routeDataPack = (param: IADC) => {
  const { row } = param;
  return [Performance, AxisData, Route, row];
};

export const calibrateDataPack = (param: IADC) => {
  const { row } = param;
  return [Performance, AxisData, Calibrate, row];
};

export const keyStatusDataPack = (param: IADC) => {
  const { row } = param;
  return [Performance, AxisData, KeyStatus, row];
};
