import { IFlashParams } from '../types/interface';
export declare class SystemController {
    getAppToBoot(): Uint8Array;
    getBootToApp(): Uint8Array;
    getValiDatePack(): Uint8Array;
    getFlash(params: IFlashParams): Uint8Array;
}
