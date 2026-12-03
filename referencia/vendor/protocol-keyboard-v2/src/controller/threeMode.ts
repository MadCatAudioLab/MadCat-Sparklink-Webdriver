import { getThreeModeBasicInfoPack, getThreeModeSleepTimePack, setThreeModeSleepTimePack } from '../pack/threeMode';
import {
  getThreeModeName,
  parseThreeModeBasicInfoData,
  parseThreeModeGetSleepTimeData,
  parseThreeModeSleepTime,
} from '../recdata/threeMode';
import { REPORT_DATA_TYPE } from '../types/index';
import { IThreeModeSleepTime } from '../types/interface';
import { createProtocol } from '../utils/index';

export class ThreeModeController {
  /**
   * 获取三模基本信息协议
   * @returns 协议数据
   */
  getBasicInfo() {
    const cmd = getThreeModeBasicInfoPack();
    const protocol = createProtocol(cmd);
    return protocol;
  }

  getBasicInfoData(data: REPORT_DATA_TYPE) {
    return parseThreeModeBasicInfoData(new Uint8Array(data));
  }

  /**
   * 设置三模休眠时间协议
   * @param params 休眠时间参数
   * @returns 协议数据
   */
  setSleepTime(params: IThreeModeSleepTime) {
    const cmd = setThreeModeSleepTimePack(params);
    const protocol = createProtocol(cmd);
    return protocol;
  }

  getSetSleepTimeData(data: REPORT_DATA_TYPE) {
    return parseThreeModeSleepTime(new Uint8Array(data));
  }

  /**
   * 获取三模休眠时间协议
   * @returns 协议数据
   */
  getSleepTime() {
    const cmd = getThreeModeSleepTimePack();
    const protocol = createProtocol(cmd);
    return protocol;
  }

  getSleepTimeData(data: REPORT_DATA_TYPE) {
    return parseThreeModeGetSleepTimeData(new Uint8Array(data));
  }

  /**
   * 获取模式名称
   * @param mode 模式值
   * @returns 模式名称
   */
  getModeName(mode: number): string {
    return getThreeModeName(mode);
  }
}
