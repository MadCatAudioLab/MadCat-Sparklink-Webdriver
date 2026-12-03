import { IADC, IAxisPerformance, IPerformance } from '../types/interface';
export declare const getPerformanceDataPack: (param: IPerformance) => number[];
export declare const setPerformanceDataPack: (param: IAxisPerformance) => number[];
export declare const adcDataPack: (param: IADC) => number[];
export declare const routeDataPack: (param: IADC) => number[];
export declare const calibrateDataPack: (param: IADC) => number[];
