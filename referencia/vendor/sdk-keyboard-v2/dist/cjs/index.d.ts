import { DeviceInit, EVENT, HIDDevice } from '@sparklinkplayjoy/hid';
import { CustomAnimationCommand, CustomAnimationDataQuery, CustomAnimationNameCommand, EightPlaceKnobVolumeStepCommand, EightPlaceSW6Command, EightPlaceTournamentLockDisabledKeysCommand, VoicePlayControl, VoiceRealTimeControl, VoiceSpaceControl } from '@sparklinkplayjoy/protocol-keyboard-v2';
import { DoubleColorLightingColor, DoubleColorLightingPacket, DoubleColorLightingParams, DoubleColorLightingQuery, EventHandler, GlobalFeatureRateOfReturnType, GlobalFeatureResetType, GlobalFeatureSaveType, GlobalFeatureSwitchConfigType, GlobalFeatureSystemType, HigherKeyParams, HigherKeySOCD4Params, HigherKeySOCDV2Params, IADC, IAxisPerformance, IKeyCode, IKeyDefaultKeyLayout, IKeyLayout, IKeyLayoutStyle, ILightingParams, IMacroData, IMacroMode, IPerformance, IThreeDAxisCount, IThreeDAxisPosition, IThreeDKeycodes, IThreeDParams, IThreeDPerformance, KeyboardItemInfo, LightConfigColorCorrection, LightDecorate1Params, LightingCustomLayoutParams, LightingCustomParams, System, USBRunModeType } from './src/types/type';
export declare class XDKeyboardV2 {
    private deviceBase;
    private configs;
    private deviceController;
    private displayerController;
    private lightingController;
    private globalSettingController;
    private handleController;
    private exportController;
    private keyController;
    private performanceController;
    private higherKeyController;
    private macroController;
    private systemController;
    private voiceController;
    private touchController;
    private threeModeController;
    private threeDController;
    private customController;
    constructor(configs: DeviceInit);
    getDevices: () => Promise<import("@sparklinkplayjoy/hid").Device[]>;
    init: (id: string) => Promise<import("@sparklinkplayjoy/hid").Device>;
    closeDevice: () => Promise<void>;
    reconnection: (device: HIDDevice, id: string) => Promise<void>;
    on: (eventName: EVENT, handler: EventHandler) => void;
    off: (eventName: EVENT) => void;
    private ensureCustomBand;
    private ensureEightPlaceSW6FunctionId;
    sendCustomProtocol: <T>(data: Uint8Array, parseResult?: (res: Uint8Array) => T, timeout?: number) => Promise<T>;
    sendCustomCommandProtocol: <T>(data: Uint8Array | number[], parseResult?: (res: Uint8Array) => T, timeout?: number) => Promise<T>;
    sendRawData: (data: Uint8Array) => Promise<void>;
    setCustomAnimation: (params: CustomAnimationCommand & {
        band: string;
    }) => Promise<{
        animationIdx: number;
        totalFrame: number;
        targetFrame: number;
        packIdx: number;
        dataLen: number;
        reserved: number;
        data: number[];
        success: boolean;
    }>;
    setCustomAnimationIndex: ({ band, animationIdx }: {
        band: string;
        animationIdx: number;
    }) => Promise<{
        animationIdx: number;
        success: boolean;
    }>;
    getEightPlaceSW6: ({ band }: {
        band: string;
    }) => Promise<{
        functionId: number;
        status: number;
        success: boolean;
    }>;
    setEightPlaceSW6: ({ band, functionId }: EightPlaceSW6Command & {
        band: string;
    }) => Promise<{
        functionId: number;
        status: number;
        success: boolean;
    }>;
    getEightPlaceTournamentLockDisabledKeys: ({ band }: {
        band: string;
    }) => Promise<{
        count: number;
        status: number;
        disabledKeys: number[];
        success: boolean;
    }>;
    setEightPlaceTournamentLockDisabledKeys: (params: EightPlaceTournamentLockDisabledKeysCommand & {
        band: string;
    }) => Promise<{
        count: number;
        status: number;
        disabledKeys: number[];
        success: boolean;
    }>;
    getEightPlaceKnobVolumeStep: ({ band }: {
        band: string;
    }) => Promise<{
        step: number;
        percentage: number;
        status: number;
        success: boolean;
    }>;
    setEightPlaceKnobVolumeStep: ({ band, step }: EightPlaceKnobVolumeStepCommand & {
        band: string;
    }) => Promise<{
        step: number;
        percentage: number;
        status: number;
        success: boolean;
    }>;
    getCurrentCustomAnimationInfo: ({ band }: {
        band: string;
    }) => Promise<{
        animationIdx: number;
        totalFrame: number;
        nameSetFlag: number;
        reserved: number;
        success: boolean;
    }>;
    setCustomAnimationName: (params: CustomAnimationNameCommand & {
        band: string;
    }) => Promise<{
        animationIdx: number;
        success: boolean;
    }>;
    getCustomAnimationName: ({ band, animationIdx }: {
        band: string;
        animationIdx: number;
    }) => Promise<{
        animationIdx: number;
        name: string;
        rawName: number[];
        success: boolean;
    }>;
    getCustomAnimationData: (params: CustomAnimationDataQuery & {
        band: string;
    }) => Promise<{
        animationIdx: number;
        frameIdx: number;
        packIdx: number;
        dataLen: number;
        totalFrame: number;
        reserved: number;
        data: number[];
        rawData: number[];
        success: boolean;
    }>;
    getDeviceFeature: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IDeviceFeature>;
    getProtocolVersion: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVersion>;
    getDevicesInfo: () => Promise<{
        type: number;
        subType: number;
        boardId: number;
        appVersion: string;
        pcbVersion: string;
        runModeVersion: number;
        sn: string;
        timestamp: string;
    }>;
    getKeyboardMode: () => Promise<{
        xboxSupported: boolean;
        normalSupported: boolean;
        handleEnabled: boolean;
        mode: number;
        xVid: number;
        xPid: number;
        nVid: number;
        nPid: number;
        compatibilityMode: boolean;
    }>;
    openHandleMode: (handleMode: number) => Promise<unknown>;
    closeHandleMode: () => Promise<unknown>;
    openCompatibility: () => Promise<unknown>;
    closeCompatibility: () => Promise<unknown>;
    getDisplayerInfo: () => Promise<import("./src/types/type").DisplayerInfo>;
    setDisplayerBoot: (idx: number) => Promise<unknown>;
    updateDisplayerGIF: (index: number, pictureNum: number, pictureSize: number, bin: Uint8Array[], cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        updateStatus: string;
        index?: number;
    }) => void) => Promise<void>;
    getDoubleColorLightingSupport: () => Promise<boolean>;
    getDoubleColorLighting: (params: DoubleColorLightingQuery) => Promise<DoubleColorLightingParams>;
    setDoubleColorLighting: (params: DoubleColorLightingParams) => Promise<DoubleColorLightingParams>;
    getDoubleColorLightingFrame: (area: number, pack: number) => Promise<DoubleColorLightingPacket>;
    setDoubleColorLightingCustom: (params: DoubleColorLightingPacket) => Promise<DoubleColorLightingPacket>;
    setDoubleColorLightingDirectDrive: (params: DoubleColorLightingPacket) => Promise<DoubleColorLightingPacket>;
    setDoubleColorLightingCaps: (color: DoubleColorLightingColor) => Promise<DoubleColorLightingColor>;
    getDoubleColorLightingEnabled: () => Promise<boolean>;
    setDoubleColorLightingEnabled: (enabled: boolean) => Promise<boolean>;
    getLightingBase: (params: ILightingParams, lamp?: "SingleLighting" | "DoubleLighting") => Promise<any>;
    setLightingBase: (params: ILightingParams, lamp?: "SingleLighting" | "DoubleLighting") => Promise<{
        area: "Keyboard" | "Decorate1" | "Decorate2" | "Decorate3" | "Decorate4" | "Decorate5";
        open: "Close" | "OpenDown" | "OpenUp" | "Open";
        mode: number;
        luminance: number;
        speed: number;
        direction: "Forward" | "Backward";
        selectStaticColor: number;
    }>;
    getLightingPalette: (params: ILightingParams) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").LightConfigPalette>;
    setLightingPalette: (params: ILightingParams) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").LightConfigPalette>;
    getLightingColorCorrection: (params: ILightingParams) => Promise<LightConfigColorCorrection>;
    setLightingColorCorrection: (params: ILightingParams) => Promise<LightConfigColorCorrection>;
    getLightingCustom: (params?: LightingCustomLayoutParams) => Promise<import("./src/types/type").CustomLightColor[][]>;
    saveLightingCustom: () => Promise<any>;
    setLightingCustom: (params: LightingCustomParams) => Promise<any>;
    getDecorate1Custom: (params: LightDecorate1Params) => Promise<any>;
    setDecorate1Custom: (params: LightingCustomParams) => Promise<any>;
    setLightingCaps: (params: LightConfigColorCorrection) => Promise<any>;
    setLightingDirectDrive: (params: LightingCustomParams, { rows, cols }?: {
        rows: number;
        cols: number;
    }) => Promise<{
        rows: number;
        cols: number;
    }>;
    getBlackoutStatus: () => Promise<{
        value: boolean;
    }>;
    openBlackout: () => Promise<unknown>;
    closeBlackout: () => Promise<unknown>;
    GFSRestore: (type: GlobalFeatureResetType) => Promise<{
        key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis";
        value: number;
    }>;
    GFSParamSave: (type: GlobalFeatureSaveType) => Promise<{
        key: "All" | "Calibration" | "Performance" | "Lighting" | "Layout" | "HigherKey" | "Macro" | "Axis" | "HighPollingRateReset";
        value: number;
    }>;
    getSystemTypeList: () => Promise<{
        total: number;
        list: ("WIN" | "MAC")[];
    }>;
    exportConfiguration: (data: any, filename?: string) => Promise<void>;
    openWebDriver: (fn?: number, row?: number, col?: number) => Promise<unknown>;
    exportNOEncryptConfiguration: (data: any, filename?: string) => Promise<void>;
    importNOEncryptConfiguration: (file: File, keyboardLayout: KeyboardItemInfo[], system: System) => Promise<any>;
    importConfiguration: (file: File, keyboardLayout: KeyboardItemInfo[], system: System) => Promise<any>;
    importConfigurationData: (data: any, keyboardLayout: KeyboardItemInfo[], system: System) => Promise<any>;
    importNOEncryptConfigurationData: (data: any, keyboardLayout: KeyboardItemInfo[], system: System) => Promise<any>;
    exportConfigurationData: (data: any) => Promise<any>;
    getMacroSpaceInfo: () => Promise<{
        macroCount: number;
        macroNumber: number;
    }>;
    getRtPrecision: () => Promise<{
        min: number;
    }>;
    getSystemType: () => Promise<{
        key: "WIN" | "MAC";
        value: number;
    }>;
    setSystemType: (type: GlobalFeatureSystemType) => Promise<{
        key: "WIN" | "MAC";
        value: number;
    }>;
    getRateOfReturnList: () => Promise<{
        total: number;
        list: ("R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz")[];
    }>;
    getRateOfReturn: () => Promise<{
        key: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
        value: number;
    }>;
    setRateOfReturn: (type: GlobalFeatureRateOfReturnType) => Promise<{
        key: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
        value: number;
    }>;
    setDefaultAxis: (data: number) => Promise<unknown>;
    getDefaultAxis: () => Promise<unknown>;
    getConfigList: () => Promise<{
        total: number;
        list: ("Config1" | "Config2" | "Config3" | "Config4")[];
    }>;
    getConfig: () => Promise<{
        key: "Config1" | "Config2" | "Config3" | "Config4";
        value: number;
    }>;
    setConfig: (type: GlobalFeatureSwitchConfigType) => Promise<{
        key: "Config1" | "Config2" | "Config3" | "Config4";
        value: number;
    }>;
    getConfigName: (Index: number) => Promise<string>;
    setConfigName: (Index: number, configName: string) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").REPORT_DATA_TYPE>;
    calibrationStart: () => Promise<{
        key: "Close" | "Open";
        value: number;
    }>;
    calibrationEnd: () => Promise<{
        key: "Close" | "Open";
        value: number;
    }>;
    getAxisList: () => Promise<{
        total: number;
        list: number[];
    }>;
    getLightingArea: () => Promise<{
        total: number;
        areas: import("@sparklinkplayjoy/protocol-keyboard-v2").Area[];
    }>;
    getDoubleLighting: () => Promise<{
        doubleLighting: number;
    }>;
    getSpecialLighting: () => Promise<{
        specialLighting: number;
    }>;
    getLightingSleepTime: () => Promise<number>;
    setLightingSleepTime: (data: number) => Promise<number>;
    getDeviceShellColor: () => Promise<{
        R: number;
        G: number;
        B: number;
    }>;
    setDeviceShellColor: (colors: number[]) => Promise<{
        R: number;
        G: number;
        B: number;
    }>;
    getUSBModeStatus: () => Promise<{
        mode: number;
        driverStatus: number;
        vid: number;
        pid: number;
        bootVid: number;
        bootPid: number;
        needInstallDriver: number;
    }>;
    getUSBModeStored: () => Promise<{
        mode: number;
        pollingRate: "R8KHz" | "R4KHz" | "R2KHz" | "R1KHz" | "R500Hz" | "R250Hz" | "R125Hz";
    }>;
    setUSBMode: (mode: USBRunModeType, pollingRate?: GlobalFeatureRateOfReturnType) => Promise<{
        success: boolean;
    }>;
    getKeyboardColor: () => Promise<{
        r: number;
        g: number;
        b: number;
    }>;
    setKeyboardColor: (color: {
        r: number;
        g: number;
        b: number;
    }) => Promise<{
        r: number;
        g: number;
        b: number;
    }>;
    highPollingRateReset: () => Promise<{
        success: boolean;
    }>;
    getKeyLayoutStyle: (param: IKeyLayoutStyle) => Promise<{
        keyLayoutStyle: {
            row: number;
            col: number;
            ratio: number;
            type: string;
        }[];
    }>;
    getKeyLayout: (param: IKeyLayout) => Promise<{
        layer: number;
        row: number;
        keyboardLayout: number[];
    }>;
    setKeyLayout: (param: IKeyLayout) => Promise<{
        layer: number;
        row: number;
        keyboardLayout: number[];
    }>;
    getKeyCode: (param: IKeyCode) => Promise<{
        layer: number;
        row: number;
        col: number;
        keycode: number;
    }>;
    setKeyCode: (param: IKeyCode) => Promise<{
        layer: number;
        row: number;
        col: number;
        keycode: number;
    }>;
    getDefaultKeyLayout: (param: IKeyDefaultKeyLayout) => Promise<{
        system: number;
        fn: number;
        row: number;
        keyCodes: number[];
    }>;
    getPerformance: (param: IPerformance) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IPerformanceData>;
    setPerformance: (param: IAxisPerformance) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IPerformanceData>;
    getADCSample: (param: IADC) => Promise<{
        adc: number;
        row: number;
        data: number[];
    }>;
    getRoute: (param: IADC) => Promise<{
        route: number;
        row: number;
        data: number[];
    }>;
    getCalibrationStatus: (param: IADC) => Promise<{
        calibrate: number;
        row: number;
        data: number[];
    }>;
    getKeyStatus: (param: IADC) => Promise<{
        calibrate: number;
        row: number;
        data: number[];
    }>;
    getHigherKey: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
    }>;
    setHigherKeyNONE: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
    }>;
    setHigherKeyDKS: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            trps: number[];
            dbs: number[];
        };
    }>;
    setHigherKeyMPT: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            dbs: number[];
        };
    }>;
    setHigherKeyMT: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            time: number;
        };
    }>;
    setHigherKeyTGL: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number;
            time: number;
        };
    }>;
    setHigherKeyEND: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            delay: number;
        };
    }>;
    setHigherKeySOCD: (param: HigherKeyParams) => Promise<any>;
    setHigherKeyRS: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            row2: number;
            col2: number;
            kcs: number[];
            delay: number;
        };
    }>;
    setHigherKeyMDS: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
        len: number;
        data: {
            row2: number[];
            col2: number[];
            kcs: number[];
            delay: number;
        };
    }>;
    setHigherKeyTURBO: (param: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            row2: number;
            col2: number;
            kcs: number;
            delay: number;
        };
    }>;
    setHigherKeySOCDV2: (param: HigherKeySOCDV2Params) => Promise<any>;
    setHigherKeySOCD4: (param: HigherKeySOCD4Params) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").HigherKeySOCD4Result[]>;
    getMacroMode: (param: IMacroMode) => Promise<{
        macroId: number;
        mode: number;
        valid: boolean;
        actNum: number;
        repNum: number;
    }>;
    setMacroMode: (param: IMacroMode) => Promise<{
        macroId: number;
        mode: number;
        valid: boolean;
        actNum: number;
        repNum: number;
    }>;
    getMacroData: (param: IMacroData) => Promise<{
        macroId: number;
        offset: number;
        macros: {
            status: number;
            delay: number;
            keyCode: number;
        }[];
    }>;
    setMacroData: (param: IMacroData) => Promise<{
        macroId: number;
        offset: number;
        macros: {
            status: number;
            delay: number;
            keyCode: number;
        }[];
    }>;
    upgrade: (bin: Uint8Array, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        updateStatus?: string;
        systemInfo?: object;
    }) => void, config?: {
        toBootDelay: number;
        toAppDelay: number;
    }) => Promise<boolean>;
    appToBoot: () => Promise<Uint8Array>;
    bootToApp: () => Promise<Uint8Array>;
    resetUpgradeStatus: () => void;
    getVoiceParams: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").VoiceInfo>;
    getTrumpetListAndPosition: () => Promise<{
        row1: number;
        row2: number;
        col1: number;
        col2: number;
    }>;
    startVoiceUpdate: (param: {
        number: number;
        size: number;
        wavHead: Uint8Array;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoiceUpdateResponse>;
    sendVoiceFile: (param: {
        offset: number;
        data: Uint8Array;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").ISendVoiceFileResponse>;
    stopVoiceUpdate: (param: {
        number: number;
        size: number;
        fileName: string;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoiceUpdateResponse>;
    updateVoiceFile: (params: {
        number: number;
        fileName: string;
        wav: Uint8Array;
        chunkSize?: number;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        updateStatus: string;
    }) => void) => Promise<any>;
    readVoiceInfo: (param: {
        number: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IReadVoiceInfoResponse>;
    startReadVoiceFile: (param: {
        number: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStartReadVoiceFileResponse>;
    readVoiceFile: (param: {
        offset: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IReadVoiceFileResponse>;
    stopReadVoiceFile: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStopReadVoiceFileResponse>;
    readVoiceFileAll: (params: {
        number: number;
        chunkSize?: number;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        readStatus: string;
        fileName?: string;
    }) => void) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStopReadVoiceFileResponse | {
        number: number;
        size: number;
        fileName: string;
        data: Uint8Array;
    }>;
    playVoiceRealTime: (param: {
        ctl: VoiceRealTimeControl;
        index: number;
        data?: Uint8Array;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoicePlayResponse>;
    playVoiceRealTimeFlow: (params: {
        index: number;
        data: Uint8Array;
        chunkSize?: number;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        rtStatus: string;
    }) => void) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoicePlayResponse>;
    playVoice: (param: {
        ctl: VoicePlayControl;
        number?: number;
        volume?: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoicePlayResponse>;
    voiceSpaceManagement: (param: {
        ctl: VoiceSpaceControl;
        number?: number;
        key?: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IVoiceSpaceManagementResponse>;
    writeKeyVoice: (param: {
        keyCode: number;
        volume: number;
        voiceNumber: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IWriteKeyVoiceResponse>;
    readKeyVoice: (param: {
        keyCode: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IKeyVoiceResponse>;
    readKeyVoiceByPosition: (param: {
        index: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IKeyVoiceResponse>;
    getHapticParams: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticParams>;
    getHapticListAndPosition: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticListAndPosition>;
    startHapticUpdate: (param: {
        size: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStartHapticUpdateResponse>;
    sendHapticData: (param: {
        offset: number;
        data: Uint8Array;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").ISendHapticDataResponse>;
    stopHapticUpdate: (param: {
        size: number;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IStopHapticUpdateResponse>;
    updateHapticFile: (params: {
        data: Uint8Array;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        updateStatus: string;
    }) => void) => Promise<any>;
    hapticRealTime: (param: {
        ctl: number;
        index: number;
        data?: Uint8Array;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticRealTimeResponse>;
    hapticRealTimeFlow: (params: {
        index: number;
        data: Uint8Array;
        chunkSize?: number;
    }, cb?: (data: {
        current: number;
        total: number;
        percentage: number;
        rtStatus: string;
    }) => void) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticRealTimeResponse>;
    hapticFunction: (param: {
        play: number;
        index: number;
        time?: number;
        loop?: number;
        wave?: number;
        gain?: number;
        data?: Uint8Array;
    }) => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticResponse>;
    getHapticRuntimeStatus: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticRuntimeStatusResponse>;
    setLocalHapticSwitch: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IHapticLocalSwitchResponse>;
    getThreeModeBasicInfo: () => Promise<import("@sparklinkplayjoy/protocol-keyboard-v2").IThreeModeBasicInfo>;
    setThreeModeSleepTime: (shallowTime: number, deepTime: number) => Promise<{
        shallowSleepTime: number;
        deepSleepTime: number;
    }>;
    getThreeModeSleepTime: () => Promise<{
        shallowSleepTime: number;
        deepSleepTime: number;
    }>;
    getThreeModeName: (mode: number) => string;
    setShakeOptimizationSwitch: (enabled: number) => Promise<{
        enabled: boolean;
        status: number;
    }>;
    getShakeOptimizationSwitch: () => Promise<{
        enabled: boolean;
        status: number;
    }>;
    getThreeDPerformanceData: (param: IThreeDParams) => Promise<IThreeDPerformance>;
    setThreeDPerformanceData: (param: IThreeDPerformance) => Promise<IThreeDPerformance>;
    threeDCalibrate: (param: {
        setting: number;
    }) => Promise<IThreeDPerformance>;
    threeDCalibrateStart: () => Promise<IThreeDPerformance>;
    threeDCalibrateStop: () => Promise<IThreeDPerformance>;
    getThreeDData: (param: IThreeDParams) => Promise<{
        row: number;
        col: number;
        zAngle: number;
        yAngle: number;
        zTravel: number;
        zADC: number;
        yADC: number;
        lzADC: number;
        isCalibrate: 0 | 1 | 2;
        threeDStatus: {
            key1: boolean;
            key2: boolean;
            key3: boolean;
            key4: boolean;
            rawValue: number;
        };
    }>;
    threeDKeycodesSetting: (param: Omit<IThreeDKeycodes, "operation">) => Promise<IThreeDKeycodes>;
    getThreeDKeycodes: (params: IThreeDParams) => Promise<IThreeDKeycodes>;
    getThreeDAxisCount: (param: {
        row: number;
    }) => Promise<IThreeDAxisCount>;
    getThreeDAxisPosition: (param: {
        row: number;
    }) => Promise<IThreeDAxisPosition>;
}
export * from './src/types/type';
export default XDKeyboardV2;
