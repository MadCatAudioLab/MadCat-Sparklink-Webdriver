import { Protocol, ThreeModeSetting } from '../constants/byte';
import { IThreeModeSleepTime } from '../types/interface';
import { splitUint8ToUint32LittleEndian } from '../utils/index';

const { ThreeMode } = Protocol;
const { GetBasicInfo, SetSleepTime, GetSleepTime } = ThreeModeSetting;

/**
 * 获取三模基本信息协议包
 * 命令: 0x0D 0x01
 */
export const getThreeModeBasicInfoPack = () => {
  return [ThreeMode, GetBasicInfo];
};

/**
 * 设置三模休眠时间协议包
 * 命令: 0x0D 0x02 + 浅度休眠时间(4字节) + 深度休眠时间(4字节)
 * @param params 休眠时间参数
 */
export const setThreeModeSleepTimePack = (params: IThreeModeSleepTime) => {
  const { shallowSleepTime, deepSleepTime } = params;
  const shallowBytes = splitUint8ToUint32LittleEndian(shallowSleepTime);
  const deepBytes = splitUint8ToUint32LittleEndian(deepSleepTime);
  return [ThreeMode, SetSleepTime, ...shallowBytes, ...deepBytes];
};

/**
 * 获取三模休眠时间协议包
 * 命令: 0x0D 0x03
 */
export const getThreeModeSleepTimePack = () => {
  return [ThreeMode, GetSleepTime];
};
