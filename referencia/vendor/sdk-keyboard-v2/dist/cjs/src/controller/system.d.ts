import { IFlashParams } from '@sparklinkplayjoy/protocol-keyboard-v2';
import { DeviceBase } from '../device/index';
export declare class SystemController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    appToBoot(timeout?: number): Promise<Uint8Array>;
    bootToApp(): Promise<Uint8Array>;
    getValiDate(): Promise<boolean>;
    getFlash(params: IFlashParams): Promise<boolean>;
    delay(ms: number): Promise<unknown>;
    upgrade(bin: Uint8Array, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        updateStatus?: string;
        systemInfo?: object;
    }) => void, config?: {
        toBootDelay: number;
        toAppDelay: number;
    }): Promise<boolean>;
    resetUpgradeStatus(): void;
}
