import { VoiceUpdateStatus } from '../constants/byte';
import { REPORT_DATA_TYPE } from '../types/index';
import {
  IKeyVoiceResponse,
  IReadVoiceFileResponse,
  IReadVoiceInfoResponse,
  ISendVoiceFileResponse,
  IStartReadVoiceFileResponse,
  IStopReadVoiceFileResponse,
  IVoicePlayResponse,
  IVoiceSpaceManagementResponse,
  IVoiceUpdateResponse,
  IWriteKeyVoiceResponse,
  VoiceInfo,
} from '../types/interface';
import { combineUint8ToUint32LittleEndian, u8ToU16 } from '../utils/index';

// 状态码到中文描述的映射
const STATUS_TEXT_MAP: Record<VoiceUpdateStatus, string> = {
  [VoiceUpdateStatus.Success]: '成功',
  [VoiceUpdateStatus.UpdatingVoiceData]: '更新语音数据中',
  [VoiceUpdateStatus.RealTimePlaying]: '实时播放中',
  [VoiceUpdateStatus.BufferAlmostFull]: '数据buf快满，放缓传输',
  [VoiceUpdateStatus.BufferAlmostEmpty]: '数据buf快空，加快传输',
  [VoiceUpdateStatus.BufferFull]: '数据buf已满，当前数据无法写入',
  [VoiceUpdateStatus.PeripheralFault]: '外设故障，无法进行数据传输',
  [VoiceUpdateStatus.IndexNotFound]: '无法找到对应的索引',
  [VoiceUpdateStatus.ParameterError]: '参数错误',
  [VoiceUpdateStatus.ChecksumError]: '数据校验错误',
  [VoiceUpdateStatus.CommandRejected]: '指令被拒绝',
  [VoiceUpdateStatus.InsufficientSpace]: '空间不足',
  [VoiceUpdateStatus.TidySpace]: '空间整理',
};

export const voiceFlowRecData = (data: REPORT_DATA_TYPE) => {
  if (data[0] === 14 && data[1] === 10 && data[2] === 4) {
    return true;
  }
  return false;
};

export const getVoiceParamsRecData = (data: REPORT_DATA_TYPE): VoiceInfo => {
  //  喇叭数量
  const trumpetCount = data[2];
  //  采样深度
  const samplingDepth = data[3];
  //  采样率
  const samplingRate = u8ToU16(data[4], data[5]);
  //  最大按键数量
  const maxKeyCount = u8ToU16(data[6], data[7]);
  // 当前按键对应语音数量
  const currentKeyVoiceCount = u8ToU16(data[8], data[9]);
  // 支持最大语音索引
  const maxVoiceIndex = data[10];
  // 播放深度
  const playDepth = data[11];

  return {
    trumpetCount,
    samplingDepth,
    samplingRate,
    maxKeyCount,
    currentKeyVoiceCount,
    maxVoiceIndex,
    playDepth,
  };
};

export const getTrumpetListAndPositionRecData = (data: REPORT_DATA_TYPE) => {
  const row1 = u8ToU16(data[2], data[3]);
  const col1 = u8ToU16(data[4], data[5]);
  const row2 = u8ToU16(data[6], data[7]);
  const col2 = u8ToU16(data[8], data[9]);
  return { row1, row2, col1, col2 };
};

// 解析启动语音更新响应数据
export const getStartVoiceUpdateRecData = (data: REPORT_DATA_TYPE): IVoiceUpdateResponse => {
  const status = data[2]; // 返回状态 [18]
  const number = data[3]; // 语音编号 [13]
  // 文件大小占用4字节，小端序
  const size = combineUint8ToUint32LittleEndian(data[4], data[5], data[6], data[7]);

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    number,
    size,
  };
};

// 解析传输语音文件响应数据
export const getSendVoiceFileRecData = (data: REPORT_DATA_TYPE): ISendVoiceFileResponse => {
  const status = data[2]; // 返回状态 [18]
  // 数据偏移量占用4字节，小端序
  const offset = combineUint8ToUint32LittleEndian(data[3], data[4], data[5], data[6]);
  // 已接收数据大小占用4字节，小端序
  const receivedSize = combineUint8ToUint32LittleEndian(data[7], data[8], data[9], data[10]);

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    offset,
    receivedSize,
  };
};

// 解析停止语音更新响应数据
export const getStopVoiceUpdateRecData = (data: REPORT_DATA_TYPE): IVoiceUpdateResponse => {
  const status = data[2]; // 返回状态 [18]
  const number = data[3]; // 语音编号 [13]
  // 文件大小占用4字节，小端序
  const size = combineUint8ToUint32LittleEndian(data[4], data[5], data[6], data[7]);
  // 语音文件名占用36字节，从data[8]开始
  const fileNameBytes = new Uint8Array(data.slice(8, 44)); // 36字节
  const fileName = new TextDecoder('utf-8').decode(fileNameBytes).replace(/\0+$/, ''); // 移除末尾的0字节

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    number,
    size,
    fileName, // 包含语音文件名
  };
};

// 解析读取语音信息响应数据
export const getReadVoiceInfoRecData = (data: REPORT_DATA_TYPE): IReadVoiceInfoResponse => {
  const status = data[2]; // 返回状态 [18]
  const number = data[3]; // 语音编号 [13]
  // 文件大小占用4字节，小端序
  const size = combineUint8ToUint32LittleEndian(data[4], data[5], data[6], data[7]);
  // 语音文件名占用36字节，从data[8]开始
  const fileNameBytes = new Uint8Array(data.slice(8, 44)); // 36字节

  const isAll255 = fileNameBytes.every((item) => item === 255);
  const fileName = isAll255 ? '' : new TextDecoder('utf-8').decode(fileNameBytes).replace(/\0+$/, ''); // 移除末尾的0字节

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    number,
    size,
    fileName,
  };
};

// 解析读取语音文件响应数据
export const getReadVoiceFileRecData = (data: REPORT_DATA_TYPE): IReadVoiceFileResponse => {
  const status = data[2]; // 返回状态 [18]
  const number = data[3]; // 语音编号 [13]
  // 数据偏移量占用4字节，小端序
  const offset = combineUint8ToUint32LittleEndian(data[4], data[5], data[6], data[7]);
  // 语音数据从data[8]开始
  const voiceData = new Uint8Array(data.slice(8));
  // 检查是否读取完成（通过数据长度或其他标志）
  const isComplete = voiceData.length > 0 && status === VoiceUpdateStatus.Success;

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    number,
    offset,
    data: voiceData,
    isComplete,
  };
};

// 解析启动读取语音文件响应数据
export const getStartReadVoiceFileRecData = (data: REPORT_DATA_TYPE): IStartReadVoiceFileResponse => {
  const status = data[2]; // 返回状态 [18]
  const number = data[3]; // 语音编号 [13]
  // 文件大小占用4字节，小端序
  const size = combineUint8ToUint32LittleEndian(data[4], data[5], data[6], data[7]);
  // 语音文件名占用36字节，从data[8]开始
  const fileNameBytes = new Uint8Array(data.slice(8, 44)); // 36字节
  const fileName = new TextDecoder('utf-8').decode(fileNameBytes).replace(/\0+$/, ''); // 移除末尾的0字节

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    number,
    size,
    fileName,
  };
};

// 解析停止读取语音文件响应数据
export const getStopReadVoiceFileRecData = (data: REPORT_DATA_TYPE): IStopReadVoiceFileResponse => {
  const status = data[2]; // 返回状态 [18]

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
  };
};

// 解析实时播放语音响应数据
export const getPlayVoiceRealTimeRecData = (data: REPORT_DATA_TYPE): IVoicePlayResponse => {
  const status = data[2]; // 返回状态 [18]
  const index = data[3]; // 喇叭索引 [13]

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    index,
  };
};

// 解析播放语音文件响应数据
export const getPlayVoiceRecData = (data: REPORT_DATA_TYPE): IVoicePlayResponse => {
  const status = data[2]; // 返回状态 [18]

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
  };
};

// 解析语音空间管理响应数据
export const getVoiceSpaceManagementRecData = (data: REPORT_DATA_TYPE): IVoiceSpaceManagementResponse => {
  const status = data[2]; // 返回状态 [18]

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
  };
};

// 解析键值语音响应数据
export const getKeyVoiceRecData = (data: REPORT_DATA_TYPE): IKeyVoiceResponse => {
  const status = data[2]; // 返回状态 [18]
  // 键码占用4字节，小端序
  const keyCode = combineUint8ToUint32LittleEndian(data[3], data[4], data[5], data[6]);
  const voiceNumber = data[7]; // 语音编号 [18]

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    keyCode,
    voiceNumber,
  };
};

// 解析根据位置读取键值响应数据
export const getKeyVoiceByPositionRecData = (data: REPORT_DATA_TYPE): IKeyVoiceResponse => {
  const status = data[2]; // 返回状态 [18]
  // 索引值占用2字节，小端序
  // const index = u8ToU16(data[3], data[4]); // 索引值 [18]
  // 键码占用2字节，小端序
  const keyCode = u8ToU16(data[4], data[5]); // 键码 [18]
  const volume = data[6]; // 音量 [13]
  const voiceNumber = data[7]; // 语音编号 [18]

  // 状态中文描述 - 使用枚举映射
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;

  return {
    status,
    statusText,
    keyCode,
    voiceNumber,
    volume,
  };
};

// 解析写入键值对应语音响应数据
export const getWriteKeyVoiceRecData = (data: REPORT_DATA_TYPE): IWriteKeyVoiceResponse => {
  const status = data[2]; // 返回状态 [18]
  const statusText =
    STATUS_TEXT_MAP[status as VoiceUpdateStatus] || `未知状态 (0x${status.toString(16).padStart(2, '0')})`;
  return { status, statusText };
};
