import { CRWType, GlobalFeatureAxisLibraryType, GlobalFeatureCalibrationType, GlobalFeatureRateOfReturnType, GlobalFeatureResetType, GlobalFeatureSaveType, GlobalFeatureSwitchConfigType, GlobalFeatureSystemType, USBModePollingRateType, USBRunModeType } from '@sparklinkplayjoy/protocol-keyboard-v2';
import { DeviceBase } from '../device/index';
export declare class GlobalSettingController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getBlackoutStatus(): Promise<{
        value: boolean;
    }>;
    openBlackout(): Promise<unknown>;
    closeBlackout(): Promise<unknown>;
    GFSRestore(type: GlobalFeatureResetType): Promise<{
        key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis";
        value: number;
    }>;
    GFSParamSave(type: GlobalFeatureSaveType): Promise<{
        key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis" | "HighPollingRateReset";
        value: number;
    }>;
    getSystemTypeList({ crwType, writeType }: {
        crwType: CRWType;
        writeType?: GlobalFeatureSystemType;
    }): Promise<{
        total: number;
        list: ("WIN" | "MAC")[];
    }>;
    GFSSystemSetting({ crwType, writeType }: {
        crwType: CRWType;
        writeType?: GlobalFeatureSystemType;
    }): Promise<{
        key: "WIN" | "MAC";
        value: number;
    }>;
    GFSRateOfReturnList(): Promise<{
        total: number;
        list: ("R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz")[];
    }>;
    GFSRateOfReturn({ crwType, writeType }: {
        crwType: CRWType;
        writeType?: GlobalFeatureRateOfReturnType;
    }): Promise<{
        key: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
        value: number;
    }>;
    getConfigList(crwType: CRWType): Promise<{
        total: number;
        list: ("Config1" | "Config2" | "Config3" | "Config4")[];
    }>;
    getRtPrecision(): Promise<{
        min: number;
    }>;
    getMacroSpaceInfo(): Promise<{
        macroCount: number;
        macroNumber: number;
    }>;
    getConfigName(Index: number): Promise<string>;
    setConfigName(Index: number, configName: string): Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").REPORT_DATA_TYPE>;
    GFSConfigSwitch(crwType: CRWType, writeType?: GlobalFeatureSwitchConfigType): Promise<{
        key: "Config1" | "Config2" | "Config3" | "Config4";
        value: number;
    }>;
    GFSCalibration(type: GlobalFeatureCalibrationType): Promise<{
        key: "Close" | "Open";
        value: number;
    }>;
    getAxisList(type: GlobalFeatureAxisLibraryType): Promise<{
        total: number;
        list: number[];
    }>;
    getCurrentAxis(type: GlobalFeatureAxisLibraryType): Promise<{
        id: number;
    }>;
    getLightingArea(): Promise<{
        total: number;
        areas: import("@sparklinkplayjoy/protocol-keyboard-v2").Area[];
    }>;
    openWebDriver(fn?: number, row?: number, col?: number): Promise<unknown>;
    setDefaultAxis(data: number): Promise<unknown>;
    getDefaultAxis(): Promise<unknown>;
    getDoubleColorLightingSupport(): Promise<boolean>;
    getDoubleLighting(): Promise<{
        doubleLighting: number;
    }>;
    getSpecialLighting(): Promise<{
        specialLighting: number;
    }>;
    getLightingSleepTime(): Promise<number>;
    setLightingSleepTime(data: number): Promise<number>;
    getDeviceShellColor(crwType: CRWType): Promise<{
        R: number;
        G: number;
        B: number;
    }>;
    setDeviceShellColor(crwType: CRWType, colors: number[]): Promise<{
        R: number;
        G: number;
        B: number;
    }>;
    setShakeOptimizationSwitch(enabled: number): Promise<{
        enabled: boolean;
        status: number;
    }>;
    getShakeOptimizationSwitch(): Promise<{
        enabled: boolean;
        status: number;
    }>;
    getUSBModeStatus(): Promise<{
        mode: number;
        driverStatus: number;
        vid: number;
        pid: number;
        bootVid: number;
        bootPid: number;
        needInstallDriver: number;
    }>;
    getUSBModeStored(): Promise<{
        mode: number;
        pollingRate: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
    }>;
    setUSBMode(mode: USBRunModeType, pollingRate?: USBModePollingRateType): Promise<{
        success: boolean;
    }>;
    getKeyboardColor(): Promise<{
        r: number;
        g: number;
        b: number;
    }>;
    setKeyboardColor(color: {
        r: number;
        g: number;
        b: number;
    }): Promise<{
        r: number;
        g: number;
        b: number;
    }>;
    highPollingRateReset(): Promise<{
        success: boolean;
    }>;
}
