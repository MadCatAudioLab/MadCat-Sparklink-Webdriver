import { IThreeModeBasicInfo, IThreeModeBasicInfoResponse, IThreeModeGetSleepTimeResponse, IThreeModeSleepTimeResponse } from '../types/interface';
export declare const parseThreeModeBasicInfoRecData: (data: Uint8Array) => IThreeModeBasicInfo;
export declare const parseThreeModeBasicInfoRec: (data: Uint8Array) => IThreeModeBasicInfoResponse;
export declare const parseThreeModeSleepTimeRec: (data: Uint8Array) => IThreeModeSleepTimeResponse;
export declare const parseThreeModeGetSleepTimeRecData: (data: Uint8Array) => {
    shallowSleepTime: number;
    deepSleepTime: number;
};
export declare const parseThreeModeGetSleepTimeRec: (data: Uint8Array) => IThreeModeGetSleepTimeResponse;
export declare const getThreeModeNameRec: (mode: number) => string;
