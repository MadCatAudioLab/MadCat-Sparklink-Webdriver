import { Protocol } from '../constants/byte';
import {
  IHapticFunction,
  IHapticRealTime,
  ISendHapticData,
  IStartHapticUpdate,
  IStopHapticUpdate,
} from '../types/interface';
import { computeHighLowByte } from '../utils/index';

const { Touch } = Protocol;

// 触感参数读取
export const getHapticParamsDataPack = () => {
  return [Touch, 0x01];
};

// 获取触感列表和位置信息
export const getHapticListAndPositionDataPack = () => {
  return [Touch, 0x02];
};

// 启动波形数据更新
export const startHapticUpdateDataPack = (param: IStartHapticUpdate) => {
  const { size } = param;
  return [
    Touch,
    0x03,
    ...computeHighLowByte(size), // 数据大小 (2字节)
  ];
};

// 传输波形数据
export const sendHapticDataPack = (param: ISendHapticData) => {
  const { offset, data } = param;
  return [
    Touch,
    0x04,
    ...computeHighLowByte(offset), // 数据偏移量 (2字节)
    ...data.slice(0, 60), // 数据载荷 (60字节)
  ];
};

// 停止波形数据更新
export const stopHapticUpdateDataPack = (param: IStopHapticUpdate) => {
  const { size } = param;
  return [
    Touch,
    0x05,
    ...computeHighLowByte(size), // 数据大小 (2字节)
  ];
};

// 实时数据震动
export const hapticRealTimeDataPack = (param: IHapticRealTime) => {
  const { ctl, index, data = new Uint8Array(60) } = param;
  return [
    Touch,
    0x06,
    ctl, // 控制类型 (1字节)
    index, // 触感索引 (1字节)
    ...data.slice(0, 60), // 数据载荷 (60字节)
  ];
};

// 功能设置
export const hapticFunctionDataPack = (param: IHapticFunction) => {
  const { play, index, time, loop, wave, gain, data } = param;

  const result = [
    Touch,
    0x07,
    play, // 播放功能 (1字节)
    index, // 触感索引 (1字节)
  ];

  // 根据播放类型添加额外参数
  if (play === 0x02) {
    // 长震动播放
    result.push(...computeHighLowByte(time || 0)); // 播放时间 (2字节)
    result.push(...computeHighLowByte(loop || 0)); // 循环次数 (2字节)
  } else if (play === 0x04) {
    // 长震动组合播放
    result.push(wave || 0); // 波形索引/组合 (1字节)
    result.push(gain || 0); // 增益值 (1字节)
    result.push(...computeHighLowByte(time || 0)); // 播放时间 (2字节)
    result.push(...computeHighLowByte(loop || 0)); // 循环次数 (2字节)
  } else if (play === 0x05) {
    // 自定义短震动组合播放
    result.push(...(data || new Uint8Array(20)).slice(0, 20)); // 短震动组合 (20字节)
  } else if (play === 0x06) {
    // 自定义长震动组合播放
    result.push(...(data || new Uint8Array(40)).slice(0, 40)); // 长震动组合 (40字节)
  }

  return result;
};

// 获取触感运行状态
export const getHapticRuntimeStatusDataPack = () => {
  return [Touch, 0x08, 0x00];
};

// 本地触感开关（保留线上）
export const setLocalHapticSwitchDataPack = () => {
  return [Touch, 0x08, 0x02];
};
