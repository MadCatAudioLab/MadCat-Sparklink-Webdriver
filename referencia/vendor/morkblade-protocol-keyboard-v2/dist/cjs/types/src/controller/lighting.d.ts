import { LightAreaType, LightingDirectDriveDataType, REPORT_DATA_TYPE } from '../types/index';
import { ILightingParams, LightingCustomParams } from '../types/interface';
export declare class LightingController {
    getLightingBaseProtocol(params: ILightingParams): Uint8Array;
    setLightingBaseProtocol(params: ILightingParams): Uint8Array;
    getLightingPaletteProtocol(params: ILightingParams): Uint8Array;
    setLightingPaletteProtocol(params: ILightingParams): Uint8Array;
    getLightingColorCorrectionProtocol(params: ILightingParams): Uint8Array;
    setLightingColorCorrectionProtocol(params: ILightingParams): Uint8Array;
    getLightingCustomProtocol(params: LightingCustomParams, index: number): Uint8Array;
    getLightingCustom(area: LightAreaType, index: number): Uint8Array;
    lightingBaseData(data: REPORT_DATA_TYPE, lamp?: 'SingleLighting' | 'DoubleLighting'): {
        area: "Keyboard" | "Decorate1" | "Decorate2" | "Decorate3" | "Decorate4" | "Decorate5";
        open: "Close" | "OpenDown" | "OpenUp" | "Open";
        mode: number;
        luminance: number;
        speed: number;
        direction: "Forward" | "Backward";
        selectStaticColor: number;
    };
    lightingPaletteData(data: REPORT_DATA_TYPE): import("../types/interface").LightConfigPalette;
    lightingColorCorrectionData(data: REPORT_DATA_TYPE): import("../types/interface").LightConfigColorCorrection;
    lightingCustomData(data: REPORT_DATA_TYPE): {
        R: number;
        G: number;
        B: number;
        isCustom: boolean;
    }[];
    setLightingDirectDrive(area: LightAreaType, datas: LightingDirectDriveDataType, index: number): Uint8Array;
    setLightingCapsProtocol(rgb: {
        R: number;
        G: number;
        B: number;
    }): Uint8Array;
}
