import { REPORT_DATA_TYPE } from '../types/index';
import { IThreeDKeycodes, IThreeDParams, IThreeDPerformance } from '../types/interface';
export declare class ThreeDController {
    getThreeDPerformanceData: (param: IThreeDParams) => Uint8Array;
    setThreeDPerformanceData: (param: IThreeDPerformance) => Uint8Array;
    threeDCalibrate: (param: {
        setting: number;
    }) => Uint8Array;
    getThreeDData: (param: IThreeDParams) => Uint8Array;
    threeDKeycodesSetting: (param: IThreeDKeycodes) => Uint8Array;
    getThreeDPerformanceRecData: (data: REPORT_DATA_TYPE) => IThreeDPerformance;
    getThreeDAxisDataRecData: (data: REPORT_DATA_TYPE) => {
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
    };
    getThreeDKeycodesRecData: (data: REPORT_DATA_TYPE) => IThreeDKeycodes;
    getThreeDAxisCount: (param: {
        row: number;
    }) => Uint8Array;
    getThreeDAxisPosition: (param: {
        row: number;
    }) => Uint8Array;
    getThreeDAxisCountRecData: (data: REPORT_DATA_TYPE) => import("../types/interface").IThreeDAxisCount;
    getThreeDAxisPositionRecData: (data: REPORT_DATA_TYPE) => import("../types/interface").IThreeDAxisPosition;
}
export default ThreeDController;
