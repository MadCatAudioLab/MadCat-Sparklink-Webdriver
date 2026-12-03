import { DeviceBase } from '../device/index';
import { IKRGBDesc, ILoGoLightMode, LightModeConfigs, VersionString } from '../types/type';
export declare class LightingController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    private light;
    private logoLight;
    private version;
    closedLighting(): Promise<any>;
    getLighting(v?: VersionString): Promise<any>;
    setLighting(lightModeConfig: LightModeConfigs, v?: VersionString): Promise<any>;
    getLogoLighting(): Promise<any>;
    setLogoLighting(lightModeConfig: ILoGoLightMode): Promise<any>;
    getCustomLighting(key?: number): Promise<any>;
    saveCustomLighting(): Promise<any>;
    setCustomLighting(param: IKRGBDesc): Promise<any>;
    setSpecialLighting(lightModeConfig: LightModeConfigs): Promise<any>;
    getSpecialLighting(): Promise<any>;
    setLightingSaturation(param: number[]): Promise<any>;
}
