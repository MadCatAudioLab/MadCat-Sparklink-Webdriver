import { VoicePlayControl, VoiceRealTimeControl, VoiceSpaceControl } from '@sparklinkplayjoy/protocol-keyboard-v2';
import { DeviceBase } from '../device/index';
export declare class VoiceController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getVoiceParams(): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").VoiceInfo>;
    getTrumpetListAndPosition(): Promise<{
        row1: number;
        row2: number;
        col1: number;
        col2: number;
    }>;
    startVoiceUpdate(param: {
        number: number;
        size: number;
        wavHead: Uint8Array;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoiceUpdateResponse>;
    sendVoiceFile(param: {
        offset: number;
        data: Uint8Array;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").ISendVoiceFileResponse>;
    stopVoiceUpdate(param: {
        number: number;
        size: number;
        fileName: string;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoiceUpdateResponse>;
    readVoiceInfo(param: {
        number: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IReadVoiceInfoResponse>;
    startReadVoiceFile(param: {
        number: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStartReadVoiceFileResponse>;
    readVoiceFile(param: {
        offset: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IReadVoiceFileResponse>;
    stopReadVoiceFile(): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStopReadVoiceFileResponse>;
    playVoiceRealTime(param: {
        ctl: VoiceRealTimeControl;
        index: number;
        data?: Uint8Array;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoicePlayResponse>;
    playVoice(param: {
        ctl: VoicePlayControl;
        number?: number;
        volume?: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoicePlayResponse>;
    voiceSpaceManagement(param: {
        ctl: VoiceSpaceControl;
        number?: number;
        key?: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoiceSpaceManagementResponse>;
    writeKeyVoice(param: {
        keyCode: number;
        volume: number;
        voiceNumber: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IWriteKeyVoiceResponse>;
    readKeyVoice(param: {
        keyCode: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IKeyVoiceResponse>;
    readKeyVoiceByPosition(param: {
        index: number;
    }): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IKeyVoiceResponse>;
    updateVoiceFile(params: {
        number: number;
        fileName: string;
        wav: Uint8Array;
        chunkSize?: number;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        updateStatus: string;
    }) => void): Promise<any>;
    readVoiceFileAll(params: {
        number: number;
        chunkSize?: number;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        readStatus: string;
        fileName?: string;
    }) => void): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStopReadVoiceFileResponse | {
        number: number;
        size: number;
        fileName: string;
        data: Uint8Array;
    }>;
    playVoiceRealTimeFlow(params: {
        index: number;
        data: Uint8Array;
        chunkSize?: number;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        rtStatus: string;
    }) => void): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoicePlayResponse>;
}
