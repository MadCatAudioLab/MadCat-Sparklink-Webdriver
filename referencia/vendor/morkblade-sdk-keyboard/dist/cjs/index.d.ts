import { DeviceInit, EVENT, HIDDevice, UsbDetect } from '@sparklinkplayjoy/morkblade-hid';
import { DksLayoutType, DksType, EventHandler, ICmd, IDB, IDKSMode, IEndMode, IKRGBDesc, IMacroMode, IMPTMode, IMTMode, IRSMode, ISOCDMode, ISOCDModeV2, ISOCDModeV3, ITGLMode, Keys, LightModeConfigs, MacroType, TouchModeType, TrpsLayoutType } from './src/types/v1/type';
import { GlobalFeatureRateOfReturnTypeV2, GlobalFeatureResetTypeV2, GlobalFeatureSaveTypeV2, GlobalFeatureSwitchConfigTypeV2, GlobalFeatureSystemTypeV2, HigherKeyParamsV2, IADCV2, IAxisPerformanceV2, IKeyCodeV2, IKeyLayoutStyleV2, IKeyLayoutV2, ILightingParamsV2, IMacroDataV2, IMacroModeV2, IPerformanceV2, LightConfigColorCorrectionV2, LightDecorate1ParamsV2, LightingCustomParamsV2 } from './src/types/v2/type';
export declare class XDKeyboard {
    private deviceBase;
    private higherKeyController;
    private infoController;
    private keyController;
    private lightingController;
    private performanceController;
    private exportController;
    private deviceControllerV2;
    private globalSettingControllerV2;
    private higherKeyControllerV2;
    private keyControllerV2;
    private lightingControllerV2;
    private macroControllerV2;
    private performanceControllerV2;
    private systemControllerV2;
    private threeModeControllerV2;
    constructor(options: DeviceInit);
    getDevices: () => Promise<import("@sparklinkplayjoy/morkblade-hid").Device[]>;
    init: (id: string) => Promise<import("@sparklinkplayjoy/morkblade-hid").Device>;
    on: (eventName: EVENT | string, handler: EventHandler) => void;
    off: (eventName: EVENT | string) => void;
    closeDevice: () => Promise<void>;
    reconnection: (device: HIDDevice, id: string) => Promise<boolean>;
    getBaseInfo: () => Promise<any>;
    getApi: (param: ICmd) => Promise<any>;
    setRateOfReturn: (value: number) => Promise<number>;
    calibrationStart: () => Promise<any>;
    calibrationEnd: () => Promise<any>;
    switchConfig: (config: number) => Promise<any>;
    switchSystemMode: (value: "win" | "mac") => Promise<any>;
    getLighting: () => Promise<any>;
    setLighting: (lightModeConfig: LightModeConfigs) => Promise<any>;
    getLogoLighting: () => Promise<any>;
    setLogoLighting: (lightModeConfig: LightModeConfigs) => Promise<any>;
    getCustomLighting: (key: number) => Promise<any>;
    setCustomLighting: (param: IKRGBDesc) => Promise<any>;
    saveCustomLighting: () => Promise<any>;
    getSaturation: () => Promise<any>;
    setLightingSaturation: (param: number[]) => Promise<any>;
    closedLighting: () => Promise<any>;
    defKey: () => Promise<any>;
    getLayoutKeyInfo: (params: Keys) => Promise<any>;
    setKey: (params: Keys) => Promise<Keys>;
    getGlobalTouchTravel: () => Promise<any>;
    setDB: (param: IDB) => Promise<any>;
    getPerformanceMode: (key: number) => Promise<any>;
    setPerformanceMode: (key: number, mode: TouchModeType, advancedKeyMode: number) => Promise<any>;
    getDksTravel: (key: number, dksLayout?: DksLayoutType) => Promise<any>;
    setDksTravel: (key: number, value: number, dksLayout?: DksLayoutType) => Promise<any>;
    getDbTravel: (key: number, dbLayout?: DksLayoutType) => Promise<any>;
    setDbTravel: (key: number, value: number, dbLayout?: DksLayoutType) => Promise<any>;
    getRtTravel: (key: number) => Promise<any>;
    setRtPressTravel: (key: number, value: number) => Promise<any>;
    setRtReleaseTravel: (key: number, value: number) => Promise<any>;
    getSingleTravel: (key: number, decimal?: number) => Promise<any>;
    setSingleTravel: (key: number, value: number, decimal?: number) => Promise<any>;
    getDpDr: (key: number) => Promise<any>;
    setDp: (key: number, value: number) => Promise<any>;
    setDr: (key: number, value: number) => Promise<any>;
    getAxisList: () => Promise<any>;
    getAxis: (key: number) => Promise<any>;
    setAxis: (key: number, value: number) => Promise<any>;
    getRm6X21Travel: () => Promise<any>;
    getRm6X21Calibration: () => Promise<any>;
    setDks: (param: IDKSMode) => Promise<any>;
    getDks: (key: number, type?: DksType) => Promise<any>;
    getDksAll: (key: number) => Promise<any>;
    getTrps: (key: number, type: TrpsLayoutType) => Promise<any>;
    getTrpsAll: (key: number) => Promise<any>;
    getMtorTgl: (key: number) => Promise<any>;
    setMT: (param: IMTMode) => Promise<any>;
    getMT: (key: number) => Promise<any>;
    setTGL: (param: ITGLMode) => Promise<any>;
    getTGL: (key: number) => Promise<any>;
    setEND: (param: IEndMode, v?: string) => Promise<any>;
    getEND: (key: number) => Promise<any>;
    getSocd: (key: number, v?: string) => Promise<any>;
    setSocd: (param: ISOCDMode | ISOCDModeV2 | ISOCDModeV3, v?: string) => Promise<any>;
    getMpt: (key: number) => Promise<any>;
    setMpt: (param: IMPTMode) => Promise<any>;
    getRS: (key: number) => Promise<any>;
    setRS: (param: IRSMode) => Promise<any>;
    setMacro: (param: IMacroMode, macros: MacroType[], touchMode: string) => Promise<any>;
    getMacro: (key: number) => Promise<any>;
    deleteKey: (key: number, mode: TouchModeType) => Promise<any>;
    setTopDeadSwitch: (value: number) => Promise<boolean>;
    updateBin: (bin: ArrayBuffer, cb: (data: {
        current: number;
        total: number;
        updateStatus?: string;
    }) => void, config?: {
        toBootDelay: number;
        writeDelay: number;
        toAppDelay: number;
    }) => Promise<{
        success: boolean;
    }>;
    exportConfig: (data: any, filename?: string) => void;
    importConfig: (file: File) => Promise<import("./src/utils/validate").ImportResult>;
    toBoot: () => Promise<void>;
    factoryDataReset: () => Promise<any>;
    getProtocolVersionV2: () => Promise<any>;
    getDevicesInfoV2: () => Promise<any>;
    getLightingBaseV2: (params: ILightingParamsV2, lamp?: "SingleLighting" | "DoubleLighting") => Promise<any>;
    setLightingBaseV2: (params: ILightingParamsV2, lamp?: "SingleLighting" | "DoubleLighting") => Promise<{
        area: "Keyboard" | "Decorate1" | "Decorate2" | "Decorate3" | "Decorate4" | "Decorate5";
        open: "Open" | "OpenUp" | "OpenDown" | "Close";
        mode: number;
        luminance: number;
        speed: number;
        direction: "Forward" | "Backward";
        selectStaticColor: number;
    }>;
    getLightingPaletteV2: (params: ILightingParamsV2) => Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").LightConfigPalette>;
    setLightingPaletteV2: (params: ILightingParamsV2) => Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").LightConfigPalette>;
    getLightingColorCorrectionV2: (params: ILightingParamsV2) => Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").LightConfigColorCorrection>;
    setLightingColorCorrectionV2: (params: ILightingParamsV2) => Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").LightConfigColorCorrection>;
    getLightingCustomV2: () => Promise<any>;
    setLightingCustomV2: (params: LightingCustomParamsV2) => Promise<any>;
    getDecorate1CustomV2: (params: LightDecorate1ParamsV2) => Promise<any>;
    setDecorate1CustomV2: (params: LightingCustomParamsV2) => Promise<any>;
    setLightingCapsV2: (params: LightConfigColorCorrectionV2) => Promise<any>;
    GFSRestoreV2: (type: GlobalFeatureResetTypeV2) => Promise<{
        key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis";
        value: number;
    }>;
    GFSParamSaveV2: (type: GlobalFeatureSaveTypeV2) => Promise<{
        key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis";
        value: number;
    }>;
    getSystemTypeListV2: () => Promise<{
        total: number;
        list: ("WIN" | "MAC")[];
    }>;
    getSystemTypeV2: () => Promise<{
        key: "WIN" | "MAC";
        value: number;
    }>;
    setSystemTypeV2: (type: GlobalFeatureSystemTypeV2) => Promise<{
        key: "WIN" | "MAC";
        value: number;
    }>;
    getRateOfReturnListV2: () => Promise<{
        key: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
        value: number;
    }>;
    getRateOfReturnV2: () => Promise<{
        key: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
        value: number;
    }>;
    setRateOfReturnV2: (type: GlobalFeatureRateOfReturnTypeV2) => Promise<{
        key: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
        value: number;
    }>;
    getDoubleLightingV2: () => Promise<{
        doubleLighting: number;
    }>;
    getConfigListV2: () => Promise<{
        total: number;
        list: ("Config1" | "Config2" | "Config3" | "Config4")[];
    }>;
    getConfigV2: () => Promise<{
        key: "Config1" | "Config2" | "Config3" | "Config4";
        value: number;
    }>;
    setConfigV2: (type: GlobalFeatureSwitchConfigTypeV2) => Promise<{
        key: "Config1" | "Config2" | "Config3" | "Config4";
        value: number;
    }>;
    calibrationStartV2: () => Promise<{
        key: "Open" | "Close";
        value: number;
    }>;
    calibrationEndV2: () => Promise<{
        key: "Open" | "Close";
        value: number;
    }>;
    getAxisListV2: () => Promise<{
        total: number;
        list: number[];
    }>;
    getLightingAreaV2: () => Promise<{
        total: number;
        areas: import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").Area[];
    }>;
    getKeyLayoutStyleV2: (param: IKeyLayoutStyleV2) => Promise<any>;
    getKeyLayoutV2: (param: IKeyLayoutV2) => Promise<any>;
    setKeyLayoutV2: (param: IKeyLayoutV2) => Promise<any>;
    getKeyCodeV2: (param: IKeyCodeV2) => Promise<any>;
    setKeyCodeV2: (param: IKeyCodeV2) => Promise<any>;
    getPerformanceV2: (param: IPerformanceV2) => Promise<any>;
    setPerformanceV2: (param: IAxisPerformanceV2) => Promise<any>;
    getADCSampleV2: (param: IADCV2) => Promise<any>;
    getRouteV2: (param: IADCV2) => Promise<any>;
    getCalibrationStatusV2: (param: IADCV2) => Promise<any>;
    getHigherKeyV2: (param: HigherKeyParamsV2) => Promise<any>;
    setHigherKeyNONEV2: (param: HigherKeyParamsV2) => Promise<any>;
    setHigherKeyDKSV2: (param: HigherKeyParamsV2) => Promise<any>;
    setHigherKeyMPTV2: (param: HigherKeyParamsV2) => Promise<any>;
    setHigherKeyMTV2: (param: HigherKeyParamsV2) => Promise<any>;
    setHigherKeyTGLV2: (param: HigherKeyParamsV2) => Promise<any>;
    setHigherKeyENDV2: (param: HigherKeyParamsV2) => Promise<any>;
    setHigherKeySOCDV2: (param: HigherKeyParamsV2) => Promise<any>;
    setHigherKeyRSV2: (param: HigherKeyParamsV2) => Promise<any>;
    getMacroDataV2: (param: IMacroDataV2) => Promise<any>;
    setMacroDataV2: (param: IMacroDataV2) => Promise<any>;
    getMacroModeV2: (param: IMacroModeV2) => Promise<any>;
    setMacroModeV2: (param: IMacroModeV2) => Promise<any>;
    upgradeV2: (bin: Uint8Array, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
    }) => void) => Promise<boolean>;
    appToBootV2: () => Promise<Uint8Array>;
    bootToAppV2: () => Promise<Uint8Array>;
    getLightingSleepTimeV2: () => Promise<number>;
    setLightingSleepTimeV2: (data: number) => Promise<number>;
    getThreeModeBasicInfoV2: () => Promise<import("@sparklinkplayjoy/morkblade-protocol-keyboard-v2").IThreeModeBasicInfo>;
    setThreeModeSleepTimeV2: (shallowTime: number, deepTime: number) => Promise<{
        shallowSleepTime: number;
        deepSleepTime: number;
    }>;
    getThreeModeSleepTimeV2: () => Promise<{
        shallowSleepTime: number;
        deepSleepTime: number;
    }>;
    getThreeModeNameV2: (mode: number) => string;
    setShakeOptimizationSwitch: (enabled: number) => Promise<{
        enabled: boolean;
        status: number;
    }>;
    getShakeOptimizationSwitch: () => Promise<{
        enabled: boolean;
        status: number;
    }>;
}
export { UsbDetect };
export default XDKeyboard;
