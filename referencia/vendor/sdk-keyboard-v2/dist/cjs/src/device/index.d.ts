import { Device, DeviceInfo, DeviceInit } from '@sparklinkplayjoy/hid';
type CommandQueueArgs = [number, Array<number>] | Uint8Array | (() => Promise<void>);
type CommandQueueEntry = {
    res: (val?: any) => void;
    rej: (error?: any) => void;
    sendTime: number;
    args: CommandQueueArgs;
    timeout?: number;
    expectedResponses?: number;
};
type CommandQueue = Array<CommandQueueEntry>;
export declare class DeviceBase {
    private static instance;
    private hidService;
    private eventHandlers;
    configs: DeviceInfo[];
    usage: number[];
    uagePage: number[];
    devices: Device[];
    id: string;
    globalCommandQueue: {
        [id: string]: {
            isFlushing: boolean;
            commandQueue: CommandQueue;
        };
    };
    globalCommandQueueMultiple: {
        [id: string]: {
            isFlushing: boolean;
            commandQueue: CommandQueue;
        };
    };
    lamp: 'SingleLighting' | 'DoubleLighting';
    constructor({ configs, usage, usagePage }: DeviceInit);
    static getInstance(config: DeviceInit): DeviceBase;
    private setupEventListeners;
    private getSdkEventKey;
    on(eventName: string, handler: (data: any) => void): void;
    private emit;
    off(eventName: string, handler?: (data: any) => void): void;
    getDevices(options?: {
        isUpgrading?: boolean;
    }): Promise<Device[]>;
    init(id: string): Promise<Device | null>;
    closeDevice(): Promise<void>;
    reconnection(device: any, id: string, isUpgrading?: boolean): Promise<boolean>;
    sendData(data: Uint8Array, timeout?: number): Promise<Uint8Array | null>;
    get commandQueueWrapper(): {
        isFlushing: boolean;
        commandQueue: CommandQueue;
    };
    flushQueue(): Promise<void>;
    sendDataAndWaitMultiple(data: Uint8Array, expectedResponses: number, timeout?: number): Promise<DataView[]>;
    flushQueueMultiple(): Promise<void>;
    get commandQueueWrapperMultiple(): {
        isFlushing: boolean;
        commandQueue: CommandQueue;
    };
    destroy(): void;
    sendProtocol<T>(buildProtocol: () => Uint8Array, parseResult?: (res: Uint8Array) => T, timeout?: number): Promise<T>;
    sendDataNoResponse(data: Uint8Array): Promise<void>;
}
export {};
