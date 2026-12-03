import { Protocol, ThreeModeSetting } from '../constants/byte';
import { IThreeModeSleepTime } from '../types/interface';
export declare const getThreeModeBasicInfoPack: () => (Protocol | ThreeModeSetting)[];
export declare const setThreeModeSleepTimePack: (params: IThreeModeSleepTime) => number[];
export declare const getThreeModeSleepTimePack: () => (Protocol | ThreeModeSetting)[];
