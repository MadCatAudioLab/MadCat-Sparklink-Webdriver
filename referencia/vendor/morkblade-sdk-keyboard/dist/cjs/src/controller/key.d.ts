import { DeviceBase } from '../device/index';
import { Keys } from '../types/type';
export declare class KeyController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    defKey(): Promise<any>;
    getLayoutKeyInfo(params: Keys): Promise<any>;
    updateKey(params: Keys): Promise<Keys>;
}
