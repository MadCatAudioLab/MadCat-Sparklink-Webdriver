import { DeviceBase } from '../device/index';
import { CustomLightColor, DoubleColorLightingColor, DoubleColorLightingPacket, DoubleColorLightingParams, DoubleColorLightingQuery, ILightingParams, LightDecorate1Params, LightingCustomLayoutParams, LightingCustomParams } from '../types/type';
export declare class LightingController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getDoubleColorLighting(params: DoubleColorLightingQuery): Promise<DoubleColorLightingParams>;
    setDoubleColorLighting(params: DoubleColorLightingParams): Promise<DoubleColorLightingParams>;
    getDoubleColorLightingFrame(area: number, pack: number): Promise<DoubleColorLightingPacket>;
    setDoubleColorLightingCustom(params: DoubleColorLightingPacket): Promise<DoubleColorLightingPacket>;
    setDoubleColorLightingDirectDrive(params: DoubleColorLightingPacket): Promise<DoubleColorLightingPacket>;
    setDoubleColorLightingCaps(color: DoubleColorLightingColor): Promise<DoubleColorLightingColor>;
    getDoubleColorLightingEnabled(): Promise<boolean>;
    setDoubleColorLightingEnabled(enabled: boolean): Promise<boolean>;
    getLightingBase(params: ILightingParams, lamp?: 'SingleLighting' | 'DoubleLighting'): Promise<any>;
    setLightingBase(params: ILightingParams, lamp?: 'SingleLighting' | 'DoubleLighting'): Promise<{
        area: "Keyboard" | "Decorate1" | "Decorate2" | "Decorate3" | "Decorate4" | "Decorate5";
        open: "Close" | "OpenDown" | "OpenUp" | "Open";
        mode: number;
        luminance: number;
        speed: number;
        direction: "Forward" | "Backward";
        selectStaticColor: number;
    }>;
    getLightingPalette(params: ILightingParams): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").LightConfigPalette>;
    setLightingPalette(params: ILightingParams): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").LightConfigPalette>;
    setLightingColorCorrection(params: ILightingParams): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").LightConfigColorCorrection>;
    getLightingColorCorrection(params: ILightingParams): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").LightConfigColorCorrection>;
    getLightingCustom(params?: LightingCustomLayoutParams): Promise<CustomLightColor[][]>;
    saveLightingCustom(): Promise<any>;
    getDecorate1Custom(params: LightDecorate1Params): Promise<any>;
    setLightingCustom(params: LightingCustomParams): Promise<any>;
    setDecorate1Custom(params: LightingCustomParams): Promise<any>;
    setLightingDirectDrive(params: LightingCustomParams, { rows, cols }?: {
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
