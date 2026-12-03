import { IThreeDAxisCount, IThreeDAxisPosition, IThreeDKeycodes, IThreeDPerformance } from '../types/interface';
import { REPORT_DATA_TYPE } from '../types/type';
export declare const getThreeDPerformanceRecData: (data: REPORT_DATA_TYPE) => IThreeDPerformance;
export declare const getThreeDAxisDataRecData: (data: REPORT_DATA_TYPE) => {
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
export declare const getThreeDKeycodesRecData: (data: REPORT_DATA_TYPE) => IThreeDKeycodes;
export declare const getThreeDAxisCountRecData: (data: REPORT_DATA_TYPE) => IThreeDAxisCount;
export declare const getThreeDAxisPositionRecData: (data: REPORT_DATA_TYPE) => IThreeDAxisPosition;
