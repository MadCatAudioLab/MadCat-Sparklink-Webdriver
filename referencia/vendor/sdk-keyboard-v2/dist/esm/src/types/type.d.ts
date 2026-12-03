import { CRWType, DoubleColorLightingBase, DoubleColorLightingColor, DoubleColorLightingConfigType, DoubleColorLightingPacket, DoubleColorLightingParams, DoubleColorLightingQuery, GlobalFeatureAxisLibraryType, GlobalFeatureCalibrationType, GlobalFeatureKeyboardLightLibraryType, GlobalFeatureLightAreaType, GlobalFeatureLightLibraryType, GlobalFeatureRateOfReturnType, GlobalFeatureResetType, GlobalFeatureSaveType, GlobalFeatureSwitchConfigType, GlobalFeatureSystemType, HigherKeyModeType, HigherKeyParams, HigherKeySOCD4, HigherKeySOCD4Params, HigherKeySOCD4Result, HigherKeySOCDV2Params, IADC, IAxisPerformance, IFlashParams, IKeyCode, IKeyDefaultKeyLayout, IKeyLayout, IKeyLayoutStyle, ILightingCustomParams, ILightingParams, IMacroData, IMacroMode, IPerformance, IPerformanceData, LightAreaType, LightConfigColorCorrection, LightDecorate1Params, LightDirType, LightDynamicModeType, LightingCustomLayoutParams, LightingCustomParams, LightSleepType, REPORT_DATA_TYPE, RWType, USBDriverStatusType, USBRunModeType } from '@sparklinkplayjoy/protocol-keyboard-v2';
export type { CRWType, DoubleColorLightingBase, DoubleColorLightingColor, DoubleColorLightingConfigType, DoubleColorLightingPacket, DoubleColorLightingParams, DoubleColorLightingQuery, GlobalFeatureAxisLibraryType, GlobalFeatureCalibrationType, GlobalFeatureKeyboardLightLibraryType, GlobalFeatureLightAreaType, GlobalFeatureLightLibraryType, GlobalFeatureRateOfReturnType, GlobalFeatureResetType, GlobalFeatureSaveType, GlobalFeatureSwitchConfigType, GlobalFeatureSystemType, HigherKeyModeType, HigherKeyParams, HigherKeySOCD4, HigherKeySOCD4Params, HigherKeySOCD4Result, HigherKeySOCDV2Params, IADC, IAxisPerformance, IFlashParams, IKeyCode, IKeyDefaultKeyLayout, IKeyLayout, IKeyLayoutStyle, ILightingCustomParams, ILightingParams, IMacroData, IMacroMode, IPerformance, IPerformanceData, LightAreaType, LightConfigColorCorrection, LightDecorate1Params, LightDirType, LightDynamicModeType, LightingCustomLayoutParams, LightingCustomParams, LightSleepType, REPORT_DATA_TYPE, RWType, USBDriverStatusType, USBRunModeType, };
export type DisplayerType = 0 | 1 | 2 | 3;
export interface DisplayerInfo {
    displayerType: DisplayerType;
    gifNum: number;
    hasDisplay: boolean;
}
export type EventHandler = <T>(...args: [T]) => void;
export type CommandQueueArgs = [number, Array<number>] | Uint8Array | (() => Promise<void>);
export type CommandQueueEntry = {
    res: (val?: any) => void;
    rej: (error?: any) => void;
    args: CommandQueueArgs;
};
export type Config = {
    log: boolean;
};
export type CommandQueue = Array<CommandQueueEntry>;
export type DksType = 'Layout_DKS1' | 'Layout_DKS2' | 'Layout_DKS3' | 'Layout_DKS4';
export type TrpsLayoutType = 'Layout_TRPS1' | 'Layout_TRPS2' | 'Layout_TRPS3' | 'Layout_TRPS4';
export type DksLayoutType = 'Layout_DB1' | 'Layout_DB2' | 'Layout_DB3';
export interface LightParam {
    area: string;
    open: string;
    mode: number;
    luminance: number;
    speed: number;
    direction: string;
    selectStaticColor: number;
}
export interface CustomLightColor {
    R: number;
    G: number;
    B: number;
    isCustom: boolean;
}
export interface LightConfigPalette {
    staticColors: Array<{
        R: number;
        G: number;
        B: number;
        H: number;
    }>;
}
export interface LightData {
    light: LightParam;
    area: string;
    lamp: string;
    customLight: CustomLightColor[][];
    saveCustomLight: CustomLightColor[][];
    paletteLight: LightConfigPalette;
}
export interface MacroAction {
    status: number;
    delay: number;
    keyCode: number;
}
export interface MacroItem {
    name: string;
    macroId: number;
    mode: number;
    valid: boolean;
    actNum: number;
    repNum: number;
    data: MacroAction[];
}
export interface KeyboardItem {
    keyboards: KeyboardItemInfo[][];
    v2light: Record<string, LightData>;
    macro: {
        v2list: MacroItem[];
    };
    system: System;
    config: ImportConfig;
}
export interface ImportConfig {
    configName: string;
}
export interface System {
    currentKeyboardSystem?: 'WIN' | 'MAC';
    keyboardName?: string;
    pid?: number;
    rateOfReturn?: number;
    topDeadBandSwitch?: number;
    usage?: number;
    usagePage?: number;
    vid?: number;
    isAxisStatus?: string;
}
export interface CustomKeysItem {
    fn0: {
        keyValue: number;
        bindKeyValue: number;
    };
    fn1: {
        keyValue: number;
        bindKeyValue: number;
    };
    fn2: {
        keyValue: number;
        bindKeyValue: number;
    };
    fn3: {
        keyValue: number;
        bindKeyValue: number;
    };
}
export interface CustomKeys {
    win: CustomKeysItem;
    mac: CustomKeysItem;
}
export interface KeyboardItemInfo {
    col: number;
    row: number;
    keyValue: number;
    customLight: Color;
    performance: PerformanceData;
    advancedKeys: AdvancedKeys;
    customKeys: CustomKeys;
}
export interface Color {
    R: number;
    G: number;
    B: number;
    isCustom?: boolean;
}
export interface PerformanceData {
    isGlobalTriggering: boolean;
    globalTriggeringValue: number;
    isRt: boolean;
    isSingle: boolean;
    normalPress: number;
    normalRelease?: number;
    rtFirstTouch: number;
    rtPress: number;
    rtRelease: number;
    axis: number;
    mode: number;
    pressDeadStroke: number;
    releaseDeadStroke: number;
    advancedKeyMode: number;
    calibrationData: number;
    calibrations: number;
    calibrate: number;
    travels: number;
    row: number;
    col: number;
    keyValue: number;
    singleTriggeringValue: number;
    rtPressValue: number;
    rtReleaseValue: number;
    deadBandPressValue: number;
    deadBandReleaseValue: number;
    axisV2Id: number;
    axisCoefficient: number;
    axisRangeMax: number;
}
export interface AdvancedKeys {
    advancedType: number | string;
    value?: number;
    dks?: DksData | null;
    mpt?: MptData | null;
    mt?: MtData | null;
    tgl?: TglData | null;
    end?: EndData | null;
    socd?: SocdData | null;
    rs?: RsData | null;
    macro?: any | null;
}
export interface DksData {
    keyValue: number;
    type: 'dks';
    mode: number;
    dks: number[];
    trps: number[];
    db: number;
    db2: number;
}
export interface MptData {
    keyValue: number;
    type: 'mpt';
    mode: number;
    dks: number[];
    dbs: number[];
}
export interface MtData {
    keyValue: number;
    type: 'mt';
    mode: number;
    mt: {
        delay: number;
        dksAll: number[];
    };
}
export interface TglData {
    keyValue: number;
    type: 'tgl';
    mode: number;
    tgl: {
        kc: number[];
        delay: number;
    };
}
export interface EndData {
    keyValue: number;
    type: 'end';
    mode: number;
    end: {
        dks: number[];
        delay: number;
    };
}
export interface SocdData {
    keyValue: number;
    type: 'socd';
    mode: number;
    socdMode: number;
    socd: {
        row2: number;
        col2: number;
        socdMode: number;
        delay: number;
        kcs: number[];
        mode: number;
    };
}
export interface RsData {
    keyValue: number;
    type: 'rs';
    mode: number;
    rsMode: number;
    rs: {
        row2: number;
        col2: number;
        kcs: number[];
        delay: number;
    };
}
export type { IThreeModeBasicInfo as ThreeModeBasicInfo, IThreeModeBasicInfoResponse as ThreeModeBasicInfoResponse, IThreeModeGetSleepTimeResponse as ThreeModeGetSleepTimeResponse, IThreeModeSleepTime as ThreeModeSleepTime, IThreeModeSleepTimeResponse as ThreeModeSleepTimeResponse, } from '@sparklinkplayjoy/protocol-keyboard-v2';
export type { ChargeStatusType, IThreeDAxisCount, IThreeDAxisPosition, IThreeDKeycodes, IThreeDParams, IThreeDPerformance, ThreeModeType, } from '@sparklinkplayjoy/protocol-keyboard-v2';
