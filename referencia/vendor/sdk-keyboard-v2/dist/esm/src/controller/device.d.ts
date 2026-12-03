import { DeviceBase } from '../device';
export declare class DeviceController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getDeviceProtocol(): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVersion>;
    getDevicesInfo(): Promise<{
        type: number;
        subType: number;
        boardId: number;
        appVersion: string;
        pcbVersion: string;
        runModeVersion: number;
        sn: string;
        timestamp: string;
    }>;
    getDeviceFeature(): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IDeviceFeature>;
}
