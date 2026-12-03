import { REPORT_DATA_TYPE } from '../types/index';
import { IADC, IAxisPerformance, IPerformance } from '../types/interface';
export declare class PerformanceController {
    getPerformance(param: IPerformance): Uint8Array;
    setPerformance(param: IAxisPerformance): Uint8Array;
    getPerformanceData(data: REPORT_DATA_TYPE): import("../types/interface").IPerformanceData;
    getADC(param: IADC): Uint8Array;
    getADCData(data: REPORT_DATA_TYPE): {
        adc: number;
        row: number;
        data: number[];
    };
    getRoute(param: IADC): Uint8Array;
    getRouteData(data: REPORT_DATA_TYPE): {
        route: number;
        row: number;
        data: number[];
    };
    getCalibrate(param: IADC): Uint8Array;
    getCalibrateData(data: REPORT_DATA_TYPE): {
        calibrate: number;
        row: number;
        data: number[];
    };
}
