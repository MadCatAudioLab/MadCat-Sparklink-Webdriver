import {
  getHapticListAndPositionDataPack,
  getHapticParamsDataPack,
  getHapticRuntimeStatusDataPack,
  hapticFunctionDataPack,
  hapticRealTimeDataPack,
  sendHapticDataPack,
  setLocalHapticSwitchDataPack,
  startHapticUpdateDataPack,
  stopHapticUpdateDataPack,
} from '../pack/touch';
import {
  getHapticFunctionRecData,
  getHapticListAndPositionRecData,
  getHapticParamsRecData,
  getHapticRealTimeRecData,
  getHapticRuntimeStatusRecData,
  getLocalHapticSwitchRecData,
  getSendHapticDataRecData,
  getStartHapticUpdateRecData,
  getStopHapticUpdateRecData,
  touchFlowRecData,
} from '../recdata/touch';
import { REPORT_DATA_TYPE } from '../types/index';
import {
  IHapticFunction,
  IHapticRealTime,
  ISendHapticData,
  IStartHapticUpdate,
  IStopHapticUpdate,
} from '../types/interface';
import { createProtocol } from '../utils/index';

export class TouchController {
  // 监听实时触感
  touchFlow(data: REPORT_DATA_TYPE) {
    return touchFlowRecData(data);
  }

  // 触感参数读取
  getHapticParams() {
    const data = getHapticParamsDataPack();
    const protocol = createProtocol(data);
    return protocol;
  }

  getHapticParamsData(data: REPORT_DATA_TYPE) {
    return getHapticParamsRecData(data);
  }

  // 获取触感列表和位置信息
  getHapticListAndPosition() {
    const data = getHapticListAndPositionDataPack();
    const protocol = createProtocol(data);
    return protocol;
  }

  getHapticListAndPositionData(data: REPORT_DATA_TYPE) {
    return getHapticListAndPositionRecData(data);
  }

  // 启动波形数据更新
  startHapticUpdate(param: IStartHapticUpdate) {
    const data = startHapticUpdateDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getStartHapticUpdateData(data: REPORT_DATA_TYPE) {
    return getStartHapticUpdateRecData(data);
  }

  // 传输波形数据
  sendHapticData(param: ISendHapticData) {
    const data = sendHapticDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getSendHapticDataData(data: REPORT_DATA_TYPE) {
    return getSendHapticDataRecData(data);
  }

  // 停止波形数据更新
  stopHapticUpdate(param: IStopHapticUpdate) {
    const data = stopHapticUpdateDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getStopHapticUpdateData(data: REPORT_DATA_TYPE) {
    return getStopHapticUpdateRecData(data);
  }

  // 实时数据震动
  hapticRealTime(param: IHapticRealTime) {
    const data = hapticRealTimeDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getHapticRealTimeData(data: REPORT_DATA_TYPE) {
    return getHapticRealTimeRecData(data);
  }

  // 功能设置
  hapticFunction(param: IHapticFunction) {
    const data = hapticFunctionDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getHapticFunctionData(data: REPORT_DATA_TYPE) {
    return getHapticFunctionRecData(data);
  }

  // 获取触感运行状态
  getHapticRuntimeStatus() {
    const data = getHapticRuntimeStatusDataPack();
    const protocol = createProtocol(data);
    return protocol;
  }

  getHapticRuntimeStatusData(data: REPORT_DATA_TYPE) {
    return getHapticRuntimeStatusRecData(data);
  }

  // 开关本地触感（保留线上）
  setLocalHapticSwitch() {
    const data = setLocalHapticSwitchDataPack();
    const protocol = createProtocol(data);
    return protocol;
  }

  getLocalHapticSwitchData(data: REPORT_DATA_TYPE) {
    return getLocalHapticSwitchRecData(data);
  }
}
