import { DeviceBase } from '../../device/index';
import { IKRGBDesc, LightModeConfigs } from '../../types/v1/type';
export declare class LightingController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    private light;
    closedLighting(): Promise<any>;
    getLighting(): Promise<any>;
    setLighting(lightModeConfig: LightModeConfigs): Promise<any>;
    getLogoLighting(): Promise<any>;
    setLogoLighting(lightModeConfig: LightModeConfigs): Promise<any>;
    getCustomLighting(key?: number): Promise<any>;
    setCustomLighting(param: IKRGBDesc): Promise<any>;
    saveCustomLighting(): Promise<any>;
    setLightingSaturation(param: number[]): Promise<any>;
}
