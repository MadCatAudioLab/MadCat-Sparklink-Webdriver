import { DeviceBase } from '../../device/index';
import { IMacroDataV2, IMacroModeV2 } from '../../types/v2/type';
export declare class MacroControllerV2 {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getMacroData(params: IMacroDataV2): Promise<any>;
    setMacroData(params: IMacroDataV2): Promise<any>;
    getMacroMode(params: IMacroModeV2): Promise<any>;
    setMacroMode(params: IMacroModeV2): Promise<any>;
}
