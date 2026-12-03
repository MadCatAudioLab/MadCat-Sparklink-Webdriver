import { REPORT_DATA_TYPE } from '../types/index';
import { IPerformanceData } from '../types/interface';
export declare const getPerformanceRecData: (data: REPORT_DATA_TYPE) => IPerformanceData;
export declare const getADCRecData: (data: REPORT_DATA_TYPE) => {
    adc: number;
    row: number;
    data: number[];
};
export declare const getRouteRecData: (data: REPORT_DATA_TYPE) => {
    route: number;
    row: number;
    data: number[];
};
export declare const getCalibrateRecData: (data: REPORT_DATA_TYPE) => {
    calibrate: number;
    row: number;
    data: number[];
};
