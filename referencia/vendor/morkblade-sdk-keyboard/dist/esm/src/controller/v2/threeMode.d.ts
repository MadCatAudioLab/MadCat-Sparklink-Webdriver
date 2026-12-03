import { IThreeModeBasicInfoV2 } from '../../types/v2/type';
import { DeviceBase } from '../../device/index';
export declare class ThreeModeControllerV2 {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getBasicInfo(): Promise<IThreeModeBasicInfoV2>;
    setSleepTime(shallowTime: number, deepTime: number): Promise<{
        shallowSleepTime: number;
        deepSleepTime: number;
    }>;
    getSleepTime(): Promise<{
        shallowSleepTime: number;
        deepSleepTime: number;
    }>;
    getModeName(mode: number): string;
}
