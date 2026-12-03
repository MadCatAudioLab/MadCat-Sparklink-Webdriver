import { IFlashParams } from '@sparklinkplayjoy/protocol-keyboard-v2';
import { DeviceBase } from '../device';
import type { DisplayerInfo } from '../types/type';
export declare class DisplayerController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getDisplayerInfo(): Promise<DisplayerInfo>;
    setDisplayerBoot(idx: number): Promise<unknown>;
    setDisplayerFlash(params: IFlashParams): Promise<unknown>;
    setDisplayerGIF(idx: number, pictureNum: number, pictureSize: number, timeout?: number): Promise<{
        error: boolean;
    }>;
    setDisplayerImageResources(type?: number, size?: number): Promise<unknown>;
    updateDisplayerGIF(idx: number, pictureNum: number, pictureSize: number, bin: Uint8Array[], cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        updateStatus: string;
        index?: number;
    }) => void): Promise<void>;
}
