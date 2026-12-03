import { ILightingParams, LightAreaType, LightingCustomParams, LightingDirectDriveDataType, RWType } from '../types/index';
export declare const lightingBaseDataPack: (rw: RWType, params: ILightingParams) => number[];
export declare const lightingPaletteDataPack: (rw: RWType, params: ILightingParams) => number[];
export declare const lightingColorCorrectionDataPack: (rw: RWType, params: ILightingParams) => number[];
export declare const lightingCustomDataPack: (params: LightingCustomParams, index: number) => number[];
export declare const getPresetCustomPack: (area: LightAreaType, packIdx: number) => number[];
export declare const lightingDirectDriveDataPack: (area: LightAreaType, data: LightingDirectDriveDataType, index: number) => number[];
export declare const lightingCapsDataPack: (rgb: {
    R: number;
    G: number;
    B: number;
}) => number[];
