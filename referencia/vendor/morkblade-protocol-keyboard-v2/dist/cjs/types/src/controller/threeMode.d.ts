import { IThreeModeSleepTime } from '../types/interface';
export declare class ThreeModeController {
    getBasicInfo(): Uint8Array;
    setSleepTime(params: IThreeModeSleepTime): Uint8Array;
    getSleepTime(): Uint8Array;
    getThreeModeName(mode: number): string;
    parseThreeModeBasicInfo(data: Uint8Array): import("../types/interface").IThreeModeBasicInfoResponse;
    parseThreeModeBasicInfoData(data: Uint8Array): import("../types/interface").IThreeModeBasicInfo;
    parseThreeModeGetSleepTime(data: Uint8Array): import("../types/interface").IThreeModeGetSleepTimeResponse;
    parseThreeModeGetSleepTimeData(data: Uint8Array): {
        shallowSleepTime: number;
        deepSleepTime: number;
    };
    parseThreeModeSleepTime(data: Uint8Array): import("../types/interface").IThreeModeSleepTimeResponse;
}
