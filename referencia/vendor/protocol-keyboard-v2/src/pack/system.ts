import { FirmwareUpgradeMode, Protocol } from '../constants/byte';
import { IFlashParams } from '../types/interface';
import { computeHighLowByte, splitUint8ToUint32LittleEndian } from '../utils/index';

const { FirmwareUpgrade } = Protocol;
const { AppToBoot, Flash, ValiDate, BootToApp } = FirmwareUpgradeMode;

// APP跳转BOOT
export const getAppToBootPack = () => {
  return [FirmwareUpgrade, AppToBoot];
};

// 校验数据
export const getValiDatePack = () => {
  return [FirmwareUpgrade, ValiDate];
};

// APP跳转BOOT
export const getFlashPack = (params: IFlashParams) => {
  const { address, data } = params;
  const addressArray = splitUint8ToUint32LittleEndian(address);
  const sizeArray = computeHighLowByte(data.length);
  return [FirmwareUpgrade, Flash, ...addressArray, ...sizeArray, ...data];
};

// BOOT跳转
export const getBootToAppPack = () => {
  return [FirmwareUpgrade, BootToApp];
};
