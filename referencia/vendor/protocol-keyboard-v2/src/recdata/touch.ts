import { REPORT_DATA_TYPE } from '../types/index';
import {
  IHapticFunctionResponse,
  IHapticListAndPosition,
  IHapticLocalSwitchResponse,
  IHapticParams,
  IHapticRealTimeResponse,
  IHapticRuntimeStatusResponse,
  ISendHapticDataResponse,
  IStartHapticUpdateResponse,
  IStopHapticUpdateResponse,
} from '../types/interface';
import { u8ToU16 } from '../utils/index';

// 状态码到中文描述的映射
const HAPTIC_STATUS_TEXT_MAP: Record<number, string> = {
  0x00: '成功',
  0x01: '更新波形数据中',
  0x02: '实时播放中',
  0x03: '数据buf快满，放缓传输',
  0x04: '数据buf快空，加快传输',
  0x05: '数据buf已满，当前数据无法写入',
  0xff: '外设故障，无法进行数据传输',
  0xfe: '无法找到对应的触感电机',
  0xfd: '参数错误',
  0xfc: '数据校验错误',
  0xfb: '指令被拒绝',
};

export const touchFlowRecData = (data: REPORT_DATA_TYPE) => {
  if (data[0] === 13 && data[1] === 6 && data[2] === 4) {
    return true;
  }
  return false;
};

// 解析触感参数读取响应数据
export const getHapticParamsRecData = (data: REPORT_DATA_TYPE): IHapticParams => {
  const drvType = data[2]; // 触感驱动类型 (1字节)
  const total = data[3]; // 驱动数量 (1字节)
  const samplingRate = u8ToU16(data[4], data[5]); // 采样率 (2字节)
  const f0Pre = u8ToU16(data[6], data[7]); // 电机频率 (2字节)
  const version = u8ToU16(data[8], data[9]); // 当前波形文件版本号 (2字节)

  return {
    drvType,
    total,
    samplingRate,
    f0Pre,
    version,
  };
};

// 解析获取触感列表和位置信息响应数据
export const getHapticListAndPositionRecData = (data: REPORT_DATA_TYPE): IHapticListAndPosition => {
  const positions = [];
  // 从data[2]开始，每4字节表示一个位置（2字节行坐标 + 2字节列坐标）
  for (let i = 2; i < data.length - 1; i += 4) {
    const row = u8ToU16(data[i], data[i + 1]);
    const col = u8ToU16(data[i + 2], data[i + 3]);
    positions.push({ row, col });
  }

  return { positions };
};

// 解析启动波形数据更新响应数据
export const getStartHapticUpdateRecData = (data: REPORT_DATA_TYPE): IStartHapticUpdateResponse => {
  const status = data[2]; // 返回状态 (1字节)
  const reserve = data[3]; // 预留 (1字节)
  const size = u8ToU16(data[4], data[5]); // 数据大小 (2字节)

  const statusText = HAPTIC_STATUS_TEXT_MAP[status] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    size,
  };
};

// 解析传输波形数据响应数据
export const getSendHapticDataRecData = (data: REPORT_DATA_TYPE): ISendHapticDataResponse => {
  const status = data[2]; // 返回状态 (1字节)
  const reserve = data[3]; // 预留 (1字节)
  const offset = u8ToU16(data[4], data[5]); // 数据偏移量 (2字节)

  const statusText = HAPTIC_STATUS_TEXT_MAP[status] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    offset,
  };
};

// 解析停止波形数据更新响应数据
export const getStopHapticUpdateRecData = (data: REPORT_DATA_TYPE): IStopHapticUpdateResponse => {
  const status = data[2]; // 返回状态 (1字节)
  const reserve = data[3]; // 预留 (1字节)
  const size = u8ToU16(data[4], data[5]); // 数据大小 (2字节)

  const statusText = HAPTIC_STATUS_TEXT_MAP[status] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    size,
  };
};

// 解析实时数据震动响应数据
export const getHapticRealTimeRecData = (data: REPORT_DATA_TYPE): IHapticRealTimeResponse => {
  const status = data[2]; // 返回状态 (1字节)
  const index = data[3]; // 触感索引 (1字节)

  const statusText = HAPTIC_STATUS_TEXT_MAP[status] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    index,
  };
};

// 解析功能设置响应数据
export const getHapticFunctionRecData = (data: REPORT_DATA_TYPE): IHapticFunctionResponse => {
  const status = data[2]; // 返回状态 (1字节)

  const statusText = HAPTIC_STATUS_TEXT_MAP[status] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
  };
};

// 解析触感运行状态
export const getHapticRuntimeStatusRecData = (data: REPORT_DATA_TYPE): IHapticRuntimeStatusResponse => {
  const status = Array.from(data.slice(3, 7)); // 4字节状态位
  return {
    status,
  };
};

// 解析本地触感开关返回状态
export const getLocalHapticSwitchRecData = (data: REPORT_DATA_TYPE): IHapticLocalSwitchResponse => {
  const status = data[3]; // 返回修改后的状态位
  return {
    status,
  };
};
