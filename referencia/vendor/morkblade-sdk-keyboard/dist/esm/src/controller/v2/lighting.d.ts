import { DeviceBase } from '../../device/index';
import { ILightingParamsV2, LightDecorate1ParamsV2, LightingCustomParamsV2 } from '../../types/v2/type';
export declare class LightingControllerV2 {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getLightingBase(params: ILightingParamsV2, lamp?: 'SingleLighting' | 'DoubleLighting'): Promise<any>;
    setLightingBase(params: ILightingParamsV2, lamp?: 'SingleLighting' | 'DoubleLighting'): Promise<{
        area: "Keyboard" | "Decorate1" | "Decorate2" | "Decorate3" | "Decorate4" | "Decorate5";
        open: "Open" | "OpenUp" | "OpenDown" | "Close";
        mode: number;
        luminance: number;
        speed: number;
        direction: "Forward" | "Backward";
        selectStaticColor: number;
    }>;
    getLightingPalette(params: ILightingParamsV2): Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").LightConfigPalette>;
    setLightingPalette(params: ILightingParamsV2): Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").LightConfigPalette>;
    setLightingColorCorrection(params: ILightingParamsV2): Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").LightConfigColorCorrection>;
    getLightingColorCorrection(params: ILightingParamsV2): Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").LightConfigColorCorrection>;
    getLightingCustom(): Promise<any>;
    saveLightingCustom(): Promise<any>;
    getDecorate1Custom(params: LightDecorate1ParamsV2): Promise<any>;
    setLightingCustom(params: LightingCustomParamsV2): Promise<any>;
    setDecorate1Custom(params: LightingCustomParamsV2): Promise<any>;
    setLightingDirectDrive(params: LightingCustomParamsV2, { rows, cols }?: {
        rows: number;
        cols: number;
    }): Promise<{
        rows: number;
        cols: number;
    }>;
    setLightingCaps(rgb: {
        R: number;
        G: number;
        B: number;
    }): Promise<any>;
}
