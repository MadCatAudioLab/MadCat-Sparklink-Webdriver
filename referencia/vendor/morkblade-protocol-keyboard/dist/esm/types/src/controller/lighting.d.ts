import { IKRGBDesc, ILightMode, KRGBDescs } from '../types/interface';
export declare class LightingController {
    cmdPRGB(isrw: boolean, param?: ILightMode): Uint8Array;
    getPRGB(data: Uint8Array): ILightMode;
    cmdLogoRGB(isrw: boolean, param: ILightMode): Uint8Array;
    private RGB;
    cmdSingleRGB(isrw: boolean, param: IKRGBDesc): Uint8Array;
    getSingleRGB(data: Uint8Array): IKRGBDesc;
    cmdKRGB(isrw: boolean, krgbDescs: KRGBDescs): Uint8Array;
    cmdRGBSaturation(isrw: boolean, param: number[]): Uint8Array;
}
