import { FirmwareUpgradeMode, Protocol } from '../constants/byte';
import { IFlashParams } from '../types/interface';
export declare const getAppToBootPack: () => (Protocol | FirmwareUpgradeMode)[];
export declare const getValiDatePack: () => (Protocol | FirmwareUpgradeMode)[];
export declare const getFlashPack: (params: IFlashParams) => number[];
export declare const getBootToAppPack: () => (Protocol | FirmwareUpgradeMode)[];
