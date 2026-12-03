import { DeviceBase } from '../device/index';
export declare class TouchController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getHapticParams(): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticParams>;
    getHapticListAndPosition(): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticListAndPosition>;
    startHapticUpdate(param: {
        size: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStartHapticUpdateResponse>;
    sendHapticData(param: {
        offset: number;
        data: Uint8Array;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").ISendHapticDataResponse>;
    stopHapticUpdate(param: {
        size: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStopHapticUpdateResponse>;
    hapticRealTime(param: {
        ctl: number;
        index: number;
        data?: Uint8Array;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticRealTimeResponse>;
    hapticFunction(param: {
        play: number;
        index: number;
        time?: number;
        loop?: number;
        wave?: number;
        gain?: number;
        data?: Uint8Array;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticResponse>;
    getHapticRuntimeStatus(): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticRuntimeStatusResponse>;
    setLocalHapticSwitch(): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticLocalSwitchResponse>;
    updateHapticFile(params: {
        data: Uint8Array;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        updateStatus: string;
    }) => void): Promise<any>;
    hapticRealTimeFlow(params: {
        index: number;
        data: Uint8Array;
        chunkSize?: number;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        rtStatus: string;
    }) => void): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticRealTimeResponse>;
}
