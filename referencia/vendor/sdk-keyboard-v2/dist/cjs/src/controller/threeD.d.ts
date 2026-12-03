import { IThreeDAxisCount, IThreeDAxisPosition, IThreeDKeycodes, IThreeDParams, IThreeDPerformance } from '@sparklinkplayjoy/protocol-keyboard-v2';
import { DeviceBase } from '../device/index';
export declare class ThreeDController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getThreeDPerformanceData(params: IThreeDParams): Promise<IThreeDPerformance>;
    setThreeDPerformanceData(params: IThreeDPerformance): Promise<IThreeDPerformance>;
    threeDCalibrate(params: {
        setting: number;
    }): Promise<IThreeDPerformance>;
    threeDCalibrateStart(): Promise<IThreeDPerformance>;
    threeDCalibrateStop(): Promise<IThreeDPerformance>;
    getThreeDData(params: IThreeDParams): Promise<{
        row: number;
        col: number;
        zAngle: number;
        yAngle: number;
        zTravel: number;
        zADC: number;
        yADC: number;
        lzADC: number;
        isCalibrate: 0 | 1 | 2;
        threeDStatus: {
            key1: boolean;
            key2: boolean;
            key3: boolean;
            key4: boolean;
            rawValue: number;
        };
    }>;
    threeDKeycodesSetting(params: Omit<IThreeDKeycodes, 'operation'>): Promise<IThreeDKeycodes>;
    getThreeDKeycodes(params: IThreeDParams): Promise<IThreeDKeycodes>;
    getThreeDAxisCount(params: {
        row: number;
    }): Promise<IThreeDAxisCount>;
    getThreeDAxisPosition(params: {
        row: number;
    }): Promise<IThreeDAxisPosition>;
}
