import { DeviceBase } from '../device/index';
import { ThreeModeBasicInfo } from '../types/type';
export declare class ThreeModeController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getBasicInfo(): Promise<ThreeModeBasicInfo>;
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
