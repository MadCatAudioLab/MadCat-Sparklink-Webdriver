import { DeviceBase } from '../device/index';
import { IADC, IAxisPerformance, IPerformance } from '../types/type';
export declare class PerformanceController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getPerformance(param: IPerformance): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IPerformanceData>;
    setPerformance(param: IAxisPerformance): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IPerformanceData>;
    getADC(param: IADC): Promise<{
        adc: number;
        row: number;
        data: number[];
    }>;
    getRoute(param: IADC): Promise<{
        route: number;
        row: number;
        data: number[];
    }>;
    getCalibrationStatus(param: IADC): Promise<{
        calibrate: number;
        row: number;
        data: number[];
    }>;
    getKeyStatus(param: IADC): Promise<{
        calibrate: number;
        row: number;
        data: number[];
    }>;
}
