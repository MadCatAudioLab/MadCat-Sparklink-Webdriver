import { DeviceBase } from '../../device/index';
import { IADCV2, IAxisPerformanceV2, IPerformanceV2 } from '../../types/v2/type';
export declare class PerformanceControllerV2 {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getPerformance(param: IPerformanceV2): Promise<any>;
    setPerformance(param: IAxisPerformanceV2): Promise<any>;
    getADC(param: IADCV2): Promise<any>;
    getRoute(param: IADCV2): Promise<any>;
    getCalibrationStatus(param: IADCV2): Promise<any>;
}
