import { LightConfigColorCorrection, LightConfigPalette, LightingCustomParamsType, REPORT_DATA_TYPE } from '../types/index';
export declare const lightingBaseDataRecData: (data: REPORT_DATA_TYPE, lamp?: LightingCustomParamsType) => {
    area: "Keyboard" | "Decorate1" | "Decorate2" | "Decorate3" | "Decorate4" | "Decorate5";
    open: "Close" | "OpenDown" | "OpenUp" | "Open";
    mode: number;
    luminance: number;
    speed: number;
    direction: "Forward" | "Backward";
    selectStaticColor: number;
};
export declare const lightingPaletteRecData: (data: REPORT_DATA_TYPE) => LightConfigPalette;
export declare const lightingColorCorrectionRecData: (data: REPORT_DATA_TYPE) => LightConfigColorCorrection;
export declare const lightingCustomRecData: (data: REPORT_DATA_TYPE) => {
    R: number;
    G: number;
    B: number;
    isCustom: boolean;
}[];
