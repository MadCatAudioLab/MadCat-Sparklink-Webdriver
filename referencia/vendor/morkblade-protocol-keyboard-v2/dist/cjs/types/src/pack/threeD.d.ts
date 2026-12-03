import { CalibrateSetting, Protocol, ThreeDProtocol } from '../constants/byte';
import { IThreeDKeycodes, IThreeDParams, IThreeDPerformance } from '../types/interface';
export declare const getThreeDPerformanceDataPack: (param: IThreeDParams) => number[];
export declare const setThreeDPerformanceDataPack: (param: IThreeDPerformance) => number[];
export declare const threeDCalibrateDataPack: (param: {
    setting: CalibrateSetting;
}) => (Protocol | CalibrateSetting | ThreeDProtocol)[];
export declare const getThreeDDataPack: (param: IThreeDParams) => number[];
export declare const threeDKeycodesDataPack: (param: IThreeDKeycodes) => number[];
export declare const getThreeDAxisCountPack: (param: {
    row: number;
}) => number[];
export declare const getThreeDAxisPositionPack: (param: {
    row: number;
}) => number[];
