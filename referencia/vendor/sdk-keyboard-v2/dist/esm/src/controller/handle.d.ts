import { DeviceBase } from '../device';
export declare class HandleController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getKeyboardMode(): Promise<{
        xboxSupported: boolean;
        normalSupported: boolean;
        handleEnabled: boolean;
        mode: number;
        xVid: number;
        xPid: number;
        nVid: number;
        nPid: number;
        compatibilityMode: boolean;
    }>;
    openHandleMode(handleMode: number): Promise<unknown>;
    closeHandleMode(): Promise<unknown>;
    openCompatibility(): Promise<unknown>;
    closeCompatibility(): Promise<unknown>;
}
