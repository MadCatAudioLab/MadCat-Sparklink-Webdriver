import { CRWType, GlobalFeatureAxisLibraryType, GlobalFeatureCalibrationType, GlobalFeatureRateOfReturnType, GlobalFeatureResetType, GlobalFeatureSaveType, GlobalFeatureSwitchConfigType, GlobalFeatureSystemType, REPORT_DATA_TYPE } from '../types/index';
export declare class GlobalSettingController {
    getBlackoutProtocol: () => Uint8Array;
    getBlackoutProtocolResult: (data: REPORT_DATA_TYPE) => {
        value: boolean;
    };
    getOpenBlackoutProtocol: () => Uint8Array;
    getCloseBlackoutProtocol: () => Uint8Array;
    GFSRestore: (type: GlobalFeatureResetType) => Uint8Array;
    GFSRestoreResult: (data: REPORT_DATA_TYPE) => {
        key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis";
        value: number;
    };
    GFSParamSave: (type: GlobalFeatureSaveType) => Uint8Array;
    GFSParamSaveResult: (data: REPORT_DATA_TYPE) => {
        key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis";
        value: number;
    };
    GFSSystemSettingList: (crwType: CRWType, setType: GlobalFeatureSystemType) => Uint8Array;
    GFSSystemSettingResultList: (data: REPORT_DATA_TYPE) => {
        total: number;
        list: ("WIN" | "MAC")[];
    };
    GFSSystemSetting: (crwType: CRWType, setType: GlobalFeatureSystemType) => Uint8Array;
    GFSSystemSettingResult: (data: REPORT_DATA_TYPE) => {
        key: "WIN" | "MAC";
        value: number;
    };
    GFSRateOfReturnList: () => Uint8Array;
    GFSRateOfReturnListResult: (data: REPORT_DATA_TYPE) => {
        total: number;
        list: ("R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz")[];
    };
    GFSRateOfReturn: (rwType: CRWType, setType: GlobalFeatureRateOfReturnType) => Uint8Array;
    GFSRateOfReturnResult: (data: REPORT_DATA_TYPE) => {
        key: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
        value: number;
    };
    GFSConfigSwitchList: (rwType: CRWType) => Uint8Array;
    GFSConfigNameGet: (Index: number) => Uint8Array;
    GFSRtPrecisionGet: () => Uint8Array;
    GFSConfigNameGetResult: (data: REPORT_DATA_TYPE) => string;
    GFSConfigNameSet: (Index: number, configName: string) => Uint8Array;
    GFSConfigNameSetResult: (data: REPORT_DATA_TYPE) => REPORT_DATA_TYPE;
    GFSConfigSwitchListResult: (data: REPORT_DATA_TYPE) => {
        total: number;
        list: ("Config1" | "Config2" | "Config3" | "Config4")[];
    };
    GFSRtPrecisionGetResult: (data: REPORT_DATA_TYPE) => {
        min: number;
    };
    GFSMacroSpaceInfoGet: () => Uint8Array;
    GFSMacroSpaceInfoGetResult: (data: REPORT_DATA_TYPE) => {
        macroCount: number;
        macroNumber: number;
    };
    GFSConfigSwitch: (rwType: CRWType, setType: GlobalFeatureSwitchConfigType) => Uint8Array;
    GFSConfigSwitchResult: (data: REPORT_DATA_TYPE) => {
        key: "Config1" | "Config2" | "Config3" | "Config4";
        value: number;
    };
    customCommand: (data: Uint8Array) => {
        mode: number;
    };
    GFSCalibration: (type?: GlobalFeatureCalibrationType) => Uint8Array;
    GFSCalibrationResult: (data: REPORT_DATA_TYPE) => {
        key: "Close" | "Open";
        value: number;
    };
    GFSOpenWebDriver: (fn?: number, row?: number, col?: number) => Uint8Array;
    GFSAxisLibQuery: (type: GlobalFeatureAxisLibraryType) => Uint8Array;
    GFSAxisLibQueryAllResult: (data: REPORT_DATA_TYPE) => {
        total: number;
        list: number[];
    };
    GFSAxisLibQueryCurrentResult: (data: REPORT_DATA_TYPE) => {
        id: number;
    };
    GFSLightingAreaQuery: () => Uint8Array;
    GFSLightingAreaQueryResult: (data: REPORT_DATA_TYPE) => {
        total: number;
        areas: import("../constants/lightingByte").Area[];
    };
    GFSAxisLibQueryDefaultRecDataResult: (data: REPORT_DATA_TYPE) => number;
    GFSDefaultAxisSet: (data: number) => Uint8Array;
    GFSDefaultAxisGet: () => Uint8Array;
    GFSDoubleLightingQuery: () => Uint8Array;
    GFSDoubleLightingResult: (data: REPORT_DATA_TYPE) => {
        doubleLighting: number;
    };
    GFSSpecialLightingQuery: () => Uint8Array;
    GFSSpecialLightingResult: (data: REPORT_DATA_TYPE) => {
        specialLighting: number;
    };
    GFSLightingSleepTimeGet: () => Uint8Array;
    GFSLightingSleepTimeSet: (data: number) => Uint8Array;
    GFSLightingSleepTimeResult: (data: REPORT_DATA_TYPE) => number;
    getDeviceShellColor: (rwType: CRWType) => Uint8Array;
    getDeviceShellColorData: (data: REPORT_DATA_TYPE) => {
        R: number;
        G: number;
        B: number;
    };
    setDeviceShellColor: (rwType: CRWType, colors: number[]) => Uint8Array;
    setDeviceShellColorData: (data: REPORT_DATA_TYPE) => {
        R: number;
        G: number;
        B: number;
    };
    GFSShakeOptimizationSwitchSet: (enabled: number) => Uint8Array;
    GFSShakeOptimizationSwitchSetResult: (data: REPORT_DATA_TYPE) => {
        enabled: boolean;
        status: number;
    };
    GFSShakeOptimizationSwitchGet: () => Uint8Array;
    GFSShakeOptimizationSwitchGetResult: (data: REPORT_DATA_TYPE) => {
        enabled: boolean;
        status: number;
    };
}
