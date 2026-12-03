import { Area, REPORT_DATA_TYPE } from '../types/index';
export declare const getRestoreRecData: (data: REPORT_DATA_TYPE) => {
    value: boolean;
};
export declare const GFSRestoreRecData: (data: REPORT_DATA_TYPE) => {
    key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis";
    value: number;
};
export declare const GFSParamSaveRecData: (data: REPORT_DATA_TYPE) => {
    key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis";
    value: number;
};
export declare const GFSSystemSettingListRecData: (data: REPORT_DATA_TYPE) => {
    total: number;
    list: ("WIN" | "MAC")[];
};
export declare const GFSSystemSettingRecData: (data: REPORT_DATA_TYPE) => {
    key: "WIN" | "MAC";
    value: number;
};
export declare const GFSRateOfReturnListRecData: (data: REPORT_DATA_TYPE) => {
    total: number;
    list: ("R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz")[];
};
export declare const GFSRateOfReturnRecData: (data: REPORT_DATA_TYPE) => {
    key: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
    value: number;
};
export declare const GFSConfigSwitchListRecData: (data: REPORT_DATA_TYPE) => {
    total: number;
    list: ("Config1" | "Config2" | "Config3" | "Config4")[];
};
export declare const GFSRtPrecisionGetRecData: (data: REPORT_DATA_TYPE) => {
    min: number;
};
export declare const GFSConfigGetNameRecData: (data: REPORT_DATA_TYPE) => string;
export declare const GFSConfigSetNameRecData: (data: REPORT_DATA_TYPE) => REPORT_DATA_TYPE;
export declare const GFSConfigSwitchRecData: (data: REPORT_DATA_TYPE) => {
    key: "Config1" | "Config2" | "Config3" | "Config4";
    value: number;
};
export declare const GFSMacroSpaceInfoRecData: (data: REPORT_DATA_TYPE) => {
    macroCount: number;
    macroNumber: number;
};
export declare const customCommandRecData: (data: REPORT_DATA_TYPE) => {
    mode: number;
};
export declare const GFSCalibrationRecData: (data: REPORT_DATA_TYPE) => {
    key: "Close" | "Open";
    value: number;
};
export declare const GFSAxisLibQueryAllRecData: (data: REPORT_DATA_TYPE) => {
    total: number;
    list: number[];
};
export declare const GFSAxisLibQueryCurrentRecData: (data: REPORT_DATA_TYPE) => {
    id: number;
};
export declare const GFSLightingAreaQueryRecData: (data: REPORT_DATA_TYPE) => {
    total: number;
    areas: Area[];
};
export declare const GFSLightingLibQueryRecData: (data: REPORT_DATA_TYPE) => {
    total: number;
    list: number[];
};
export declare const GFSAxisLibQueryDefaultRecData: (data: REPORT_DATA_TYPE) => number;
export declare const GFSGFSDoubleLightingRecData: (data: REPORT_DATA_TYPE) => {
    doubleLighting: number;
};
export declare const GFSGFSSpecialLightingRecData: (data: REPORT_DATA_TYPE) => {
    specialLighting: number;
};
export declare const GFSLightingSleepTimeRecData: (data: REPORT_DATA_TYPE) => number;
export declare const GFSDeviceShellColorRecData: (data: REPORT_DATA_TYPE) => {
    R: number;
    G: number;
    B: number;
};
export declare const GFSShakeOptimizationSwitchRecData: (data: REPORT_DATA_TYPE) => {
    enabled: boolean;
    status: number;
};
