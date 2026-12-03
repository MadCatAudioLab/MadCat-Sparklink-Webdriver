import { DeviceBase } from '../../device/index';
export declare class SystemController {
    private deviceBase;
    private sn;
    private KeyboardRunMode;
    private addr;
    private device;
    private static instance;
    private baseInfo;
    private initPromise;
    constructor(deviceBase: DeviceBase);
    private init;
    private getDevice;
    private getDeviceBaseInfo;
    private getSignProtocol;
    private getEraseProtocol;
    private getSwitchBoot;
    private getWriteProtocol;
    private receiveReport;
    private timeout;
    private getCrcProtocol;
    private getSwitchAPPProtocol;
    toBoot(): Promise<void>;
    updateDrive(binU8Data: Uint8Array, cb?: (data: {
        current: number;
        total: number;
        updateStatus?: string;
    }) => void, config?: {
        toBootDelay: number;
        writeDelay: number;
        toAppDelay: number;
    }): Promise<{
        success: boolean;
    }>;
    private updateStart;
    private toApp;
    resetUpgradeStatus(): void;
}
