import {
  getTrumpetListAndPositionDataPack,
  getVoiceParamsDataPack,
  playVoiceDataPack,
  playVoiceRealTimeDataPack,
  readKeyVoiceByPositionDataPack,
  readKeyVoiceDataPack,
  readVoiceFileDataPack,
  readVoiceInfoDataPack,
  sendVoiceFileDataPack,
  startReadVoiceFileDataPack,
  startVoiceUpdateDataPack,
  stopReadVoiceFileDataPack,
  stopVoiceUpdateDataPack,
  voiceSpaceManagementDataPack,
  writeKeyVoiceDataPack,
} from '../pack/voice';
import {
  getKeyVoiceByPositionRecData,
  getKeyVoiceRecData,
  getPlayVoiceRealTimeRecData,
  getPlayVoiceRecData,
  getReadVoiceFileRecData,
  getReadVoiceInfoRecData,
  getSendVoiceFileRecData,
  getStartReadVoiceFileRecData,
  getStartVoiceUpdateRecData,
  getStopReadVoiceFileRecData,
  getStopVoiceUpdateRecData,
  getTrumpetListAndPositionRecData,
  getVoiceParamsRecData,
  getVoiceSpaceManagementRecData,
  getWriteKeyVoiceRecData,
  voiceFlowRecData,
} from '../recdata/vocie';
import { REPORT_DATA_TYPE } from '../types/index';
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
import { createProtocol } from '../utils/index';

export class VoiceController {
  // 监听实时语音
  voiceFlow(data: REPORT_DATA_TYPE) {
    return voiceFlowRecData(data);
  }

  // 语音参数读取
  getVoiceParams() {
    const data = getVoiceParamsDataPack();
    const protocol = createProtocol(data);
    return protocol;
  }

  getVoiceParamsData(data: REPORT_DATA_TYPE) {
    return getVoiceParamsRecData(data);
  }

  // 获取喇叭列表和位置信息
  getTrumpetListAndPosition() {
    const data = getTrumpetListAndPositionDataPack();
    const protocol = createProtocol(data);
    return protocol;
  }

  getTrumpetListAndPositionData(data: REPORT_DATA_TYPE) {
    return getTrumpetListAndPositionRecData(data);
  }

  // 启动语音更新
  startVoiceUpdate(param: IStartVoiceUpdate) {
    const data = startVoiceUpdateDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getStartVoiceUpdateData(data: REPORT_DATA_TYPE) {
    return getStartVoiceUpdateRecData(data);
  }

  // 传输语音文件
  sendVoiceFile(param: ISendVoiceFile) {
    const data = sendVoiceFileDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getSendVoiceFileData(data: REPORT_DATA_TYPE) {
    return getSendVoiceFileRecData(data);
  }

  // 停止语音更新
  stopVoiceUpdate(param: IStopVoiceUpdate) {
    const data = stopVoiceUpdateDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getStopVoiceUpdateData(data: REPORT_DATA_TYPE) {
    return getStopVoiceUpdateRecData(data);
  }

  // 读取语音信息
  readVoiceInfo(param: IReadVoiceInfo) {
    const data = readVoiceInfoDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getReadVoiceInfoData(data: REPORT_DATA_TYPE) {
    return getReadVoiceInfoRecData(data);
  }

  // 启动读取语音文件
  startReadVoiceFile(param: IStartReadVoiceFile) {
    const data = startReadVoiceFileDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 读取语音文件
  readVoiceFile(param: IReadVoiceFile) {
    const data = readVoiceFileDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 停止读取语音文件
  stopReadVoiceFile() {
    const data = stopReadVoiceFileDataPack();
    const protocol = createProtocol(data);
    return protocol;
  }

  // 获取启动读取语音文件响应数据
  getStartReadVoiceFileData(data: REPORT_DATA_TYPE) {
    return getStartReadVoiceFileRecData(data);
  }

  // 获取读取语音文件响应数据
  getReadVoiceFileData(data: REPORT_DATA_TYPE) {
    return getReadVoiceFileRecData(data);
  }

  // 获取停止读取语音文件响应数据
  getStopReadVoiceFileData(data: REPORT_DATA_TYPE) {
    return getStopReadVoiceFileRecData(data);
  }

  // 实时播放语音
  playVoiceRealTime(param: IPlayVoiceRealTime) {
    const data = playVoiceRealTimeDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 播放语音文件
  playVoice(param: IPlayVoice) {
    const data = playVoiceDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 语音空间管理
  voiceSpaceManagement(param: IVoiceSpaceManagement) {
    const data = voiceSpaceManagementDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 写入键值对应语音
  writeKeyVoice(param: IWriteKeyVoice) {
    const data = writeKeyVoiceDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 获取写入键值对应语音响应数据
  getWriteKeyVoiceData(data: REPORT_DATA_TYPE) {
    return getWriteKeyVoiceRecData(data);
  }

  // 读取键值对应语音
  readKeyVoice(param: IReadKeyVoice) {
    const data = readKeyVoiceDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 根据位置读取键值
  readKeyVoiceByPosition(param: IReadKeyVoiceByPosition) {
    const data = readKeyVoiceByPositionDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 获取实时播放语音响应数据
  getPlayVoiceRealTimeData(data: REPORT_DATA_TYPE) {
    return getPlayVoiceRealTimeRecData(data);
  }

  // 获取播放语音文件响应数据
  getPlayVoiceData(data: REPORT_DATA_TYPE) {
    return getPlayVoiceRecData(data);
  }

  // 获取语音空间管理响应数据
  getVoiceSpaceManagementData(data: REPORT_DATA_TYPE) {
    return getVoiceSpaceManagementRecData(data);
  }

  // 获取键值语音响应数据
  getKeyVoiceData(data: REPORT_DATA_TYPE) {
    return getKeyVoiceRecData(data);
  }

  // 获取根据位置读取键值响应数据
  getKeyVoiceByPositionData(data: REPORT_DATA_TYPE) {
    return getKeyVoiceByPositionRecData(data);
  }
}
