import { ThreeModeType } from '../constants/byte';
import {
  IThreeModeBasicInfo,
  IThreeModeBasicInfoResponse,
  IThreeModeGetSleepTimeResponse,
  IThreeModeSleepTimeResponse,
} from '../types/interface';

/**
 * 解析三模基本信息响应数据
 * @param data 原始响应数据
 * @returns 解析后的基本信息
 */
export const parseThreeModeBasicInfoData = (data: Uint8Array): IThreeModeBasicInfo => {
  if (!data || data.length < 5) {
    throw new Error('数据长度不足');
  }

  return {
    mode: data[2],
    charge: data[3],
    battery: data[4],
  };
};

/**
 * 解析三模基本信息响应数据 (带状态)
 * @param data 原始响应数据
 * @returns 解析后的基本信息
 */
export const parseThreeModeBasicInfo = (data: Uint8Array): IThreeModeBasicInfoResponse => {
  if (!data || data.length < 5) {
    return {
      status: -1,
      statusText: '数据长度不足',
      mode: 0,
      charge: 0,
      battery: 0,
    };
  }

  const status = data[1];
  const mode = data[2];
  const charge = data[3];
  const battery = data[4];

  return {
    status,
    statusText: status === 0 ? 'success' : 'fail',
    mode,
    charge,
    battery,
  };
};

/**
 * 解析三模休眠时间设置响应数据
 * @param data 原始响应数据
 * @returns 解析后的设置结果
 */
export const parseThreeModeSleepTime = (data: Uint8Array): IThreeModeSleepTimeResponse => {
  // 解析4字节的浅度休眠时间 (小端序)
  const shallowSleepTime = data[2] | (data[3] << 8) | (data[4] << 16) | (data[5] << 24);
  // 解析4字节的深度休眠时间 (小端序)
  const deepSleepTime = data[6] | (data[7] << 8) | (data[8] << 16) | (data[9] << 24);

  return {
    shallowSleepTime,
    deepSleepTime,
  };
};

/**
 * 解析三模休眠时间获取响应数据
 * @param data 原始响应数据
 * @returns 解析后的休眠时间信息
 */
export const parseThreeModeGetSleepTimeData = (
  data: Uint8Array,
): { shallowSleepTime: number; deepSleepTime: number } => {
  if (!data || data.length < 10) {
    throw new Error('数据长度不足');
  }

  // 解析4字节的浅度休眠时间 (小端序)
  const shallowSleepTime = data[2] | (data[3] << 8) | (data[4] << 16) | (data[5] << 24);
  // 解析4字节的深度休眠时间 (小端序)
  const deepSleepTime = data[6] | (data[7] << 8) | (data[8] << 16) | (data[9] << 24);

  return {
    shallowSleepTime,
    deepSleepTime,
  };
};

/**
 * 解析三模休眠时间获取响应数据 (带状态)
 * @param data 原始响应数据
 * @returns 解析后的休眠时间信息
 */
export const parseThreeModeGetSleepTime = (data: Uint8Array): IThreeModeGetSleepTimeResponse => {
  if (!data || data.length < 10) {
    return {
      status: -1,
      statusText: '数据长度不足',
      shallowSleepTime: 0,
      deepSleepTime: 0,
    };
  }

  const status = data[1];
  // 解析4字节的浅度休眠时间 (小端序)
  const shallowSleepTime = data[2] | (data[3] << 8) | (data[4] << 16) | (data[5] << 24);
  // 解析4字节的深度休眠时间 (小端序)
  const deepSleepTime = data[6] | (data[7] << 8) | (data[8] << 16) | (data[9] << 24);

  return {
    status,
    statusText: status === 0 ? '获取成功' : '获取失败',
    shallowSleepTime,
    deepSleepTime,
  };
};

/**
 * 获取三模模式名称
 * @param mode 模式值
 * @returns 模式名称
 */
export const getThreeModeName = (mode: number): string => {
  const modeNames = {
    [ThreeModeType.USB]: 'USB',
    [ThreeModeType.Mode2_4G]: '2.4G',
    [ThreeModeType.Bluetooth1]: '蓝牙1',
    [ThreeModeType.Bluetooth2]: '蓝牙2',
    [ThreeModeType.Bluetooth3]: '蓝牙3',
  };
  return modeNames[mode as ThreeModeType] || '未知模式';
};
