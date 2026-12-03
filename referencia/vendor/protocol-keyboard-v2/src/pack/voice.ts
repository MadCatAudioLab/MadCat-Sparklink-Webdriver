import { Protocol, RESERVE_VALUE, VoiceSpaceControl, VoiceType } from '../constants/byte';
import {
  IPlayVoice,
  IPlayVoiceRealTime,
  IReadKeyVoice,
  IReadKeyVoiceByPosition,
  IReadVoiceFile,
  IReadVoiceInfo,
  ISendVoiceFile,
  IStartReadVoiceFile,
  IStartVoiceUpdate,
  IStopVoiceUpdate,
  IVoiceSpaceManagement,
  IWriteKeyVoice,
} from '../types/interface';

const { Voice } = Protocol;
const {
  StartVoiceUpdate,
  SendVoiceFile,
  StopVoiceUpdate,
  ReadVoiceInfo,
  StartReadVoiceFile,
  ReadVoiceFile,
  StopReadVoiceFile,
  PlayVoiceRealTime,
  PlayVoice,
  VoiceSpaceManagement,
  WriteKeyVoice,
  ReadKeyVoice,
  ReadKeyVoiceByPosition,
} = VoiceType;
import { computeHighLowByte, splitUint8ToUint32LittleEndian } from '../utils/index';

export const getVoiceParamsDataPack = () => {
  return [Voice, 0x01];
};

export const getTrumpetListAndPositionDataPack = () => {
  return [Voice, 0x02];
};

// 启动语音更新数据打包
export const startVoiceUpdateDataPack = (param: IStartVoiceUpdate) => {
  const { number, size, wavHead } = param;

  return [
    Voice,
    StartVoiceUpdate,
    number, // 语音编号 [18]
    RESERVE_VALUE, // 预留，使用公共常量
    ...splitUint8ToUint32LittleEndian(size), // 文件大小 (4字节，小端序)
    ...wavHead.slice(0, 44), // WAV文件头信息 [44]
  ];
};

// 传输语音文件数据打包
export const sendVoiceFileDataPack = (param: ISendVoiceFile) => {
  const { offset, data } = param;

  return [
    Voice,
    SendVoiceFile,
    ...splitUint8ToUint32LittleEndian(offset), // 数据偏移量 (4字节，小端序)
    ...data, // 语音数据
  ];
};

// 停止语音更新数据打包
export const stopVoiceUpdateDataPack = (param: IStopVoiceUpdate) => {
  const { number, size, fileName } = param;
  // 将文件名转换为字节数组，最大36字节，不足的用0填充
  const fileNameBytes = new Uint8Array(36);
  const fileNameArray = new TextEncoder().encode(fileName);
  fileNameBytes.set(fileNameArray.slice(0, 36));

  return [
    Voice,
    StopVoiceUpdate,
    number, // 语音编号 [18]
    RESERVE_VALUE, // 预留，使用公共常量
    ...splitUint8ToUint32LittleEndian(size), // 文件大小 (4字节，小端序)
    ...fileNameBytes, // 语音文件名 (36字节)
  ];
};

// 读取语音信息数据打包
export const readVoiceInfoDataPack = (param: IReadVoiceInfo) => {
  const { number } = param;

  return [
    Voice,
    ReadVoiceInfo,
    number, // 语音编号 [18]
  ];
};

// 启动读取语音文件数据打包
export const startReadVoiceFileDataPack = (param: IStartReadVoiceFile) => {
  const { number } = param;

  return [
    Voice,
    StartReadVoiceFile,
    number, // 语音编号 [18]
  ];
};

// 读取语音文件数据打包
export const readVoiceFileDataPack = (param: IReadVoiceFile) => {
  const { offset } = param;

  return [
    Voice,
    ReadVoiceFile,
    ...splitUint8ToUint32LittleEndian(offset), // 数据索引offset (4字节，小端序)
  ];
};

// 停止读取语音文件数据打包
export const stopReadVoiceFileDataPack = () => {
  return [Voice, StopReadVoiceFile];
};

// 实时播放语音数据打包
export const playVoiceRealTimeDataPack = (param: IPlayVoiceRealTime) => {
  const { ctl, index, data = new Uint8Array(60) } = param;
  return [
    Voice,
    PlayVoiceRealTime,
    ctl, // 控制类型 [18]
    index, // 喇叭索引 [13]
    ...data.slice(0, 60), // 语音数据 (60字节)
  ];
};

// 播放语音文件数据打包
export const playVoiceDataPack = (param: IPlayVoice) => {
  const { ctl, number, volume } = param;
  if (ctl === 0x02) {
    return [
      Voice,
      PlayVoice,
      ctl, // 设置音量
      volume ?? 0, // 音量 [13]
    ];
  }
  // 0x00 停止播放 / 0x01 开始播放 → 发送语音编号
  return [
    Voice,
    PlayVoice,
    ctl, // 控制类型 [18]
    number ?? 0, // 语音编号 [13]
  ];
};

// 语音空间管理数据打包
export const voiceSpaceManagementDataPack = (param: IVoiceSpaceManagement) => {
  const { ctl, number, key } = param;

  // 根据控制类型自动填写参数值
  let finalNumber: number;
  let finalKey: number;

  if (ctl === VoiceSpaceControl.DeleteVoiceByNumber) {
    // 0x04: 按照语音编号删除语音
    finalNumber = number; // 使用实际语音编号
    finalKey = 0xffff; // 键值写0xFFFF
  } else if (ctl === VoiceSpaceControl.DeleteKeyMapping) {
    // 0x03: 按照键值删除对应关系
    finalNumber = 0xff; // 语音编号写0xFF
    finalKey = key; // 使用实际键值
  } else {
    // 其他情况：删除全部语音、删除全部按键对应关系、整理空间碎片
    finalNumber = 0xff; // 语音编号写0xFF
    finalKey = 0xffff; // 键值写0xFFFF
  }

  return [
    Voice,
    VoiceSpaceManagement,
    ctl, // 控制类型 [18]
    finalNumber, // 语音编号 [13]
    ...splitUint8ToUint32LittleEndian(finalKey).slice(0, 2), // 键值 (2字节，小端序)
  ];
};

// 写入键值对应语音数据打包
export const writeKeyVoiceDataPack = (param: IWriteKeyVoice) => {
  const { keyCode, volume, voiceNumber } = param;
  return [
    Voice,
    WriteKeyVoice,
    ...computeHighLowByte(keyCode), // 键码 (2字节，小端序)
    volume, // 音量 [13]
    voiceNumber, // 语音编号 [18]
  ];
};

// 读取键值对应语音数据打包
export const readKeyVoiceDataPack = (param: IReadKeyVoice) => {
  const { keyCode } = param;
  return [
    Voice,
    ReadKeyVoice,
    ...computeHighLowByte(keyCode), // 键码 (2字节，小端序)
  ];
};

// 根据位置读取键值数据打包
export const readKeyVoiceByPositionDataPack = (param: IReadKeyVoiceByPosition) => {
  const { index } = param;
  return [
    Voice,
    ReadKeyVoiceByPosition,
    ...computeHighLowByte(index), // 索引值 (2字节，小端序)
  ];
};
