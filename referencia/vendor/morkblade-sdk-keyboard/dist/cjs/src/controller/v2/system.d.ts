import { IFlashParams } from '@sparklinkplayjoy/morkblade-protocol-keyboard-v2';
import { DeviceBase } from '../../device/index';
export declare class SystemControllerV2 {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    appToBoot(): Promise<Uint8Array>;
    bootToApp(): Promise<Uint8Array>;
    getValiDate(): Promise<boolean>;
    getFlash(params: IFlashParams): Promise<boolean>;
    delay(ms: number): Promise<unknown>;
    upgrade(bin: Uint8Array, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
    }) => void): Promise<boolean>;
    resetUpgradeStatus(): void;
}
