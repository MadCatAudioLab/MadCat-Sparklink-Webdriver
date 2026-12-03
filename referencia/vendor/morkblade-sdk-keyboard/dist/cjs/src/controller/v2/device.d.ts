import { DeviceBase } from '../../device';
export declare class DeviceControllerV2 {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getDeviceProtocol(): Promise<any>;
    getDevicesInfo(): Promise<any>;
}
