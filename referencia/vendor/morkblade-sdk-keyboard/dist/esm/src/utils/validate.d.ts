import type { LightModeType } from '@sparklinkplayjoy/protocol-keyboard';
interface LightConfig {
    open: boolean;
    mode: LightModeType;
    staticColors: string[];
    selectStaticColor: number;
    luminance: number;
    speed: number;
    sleepTime: number;
    direction: boolean;
    dynamic: number;
}
interface PerformanceConfig {
    isGlobalTriggering: boolean;
    globalTriggeringValue: number;
    isRt: boolean;
    isSingle: boolean;
    singleTriggeringValue: number;
    rtPressValue: number;
    rtReleaseValue: number;
    axisID: number;
    deadBandPressValue: number;
    deadBandReleaseValue: number;
    advancedKeyMode: number;
}
interface AdvancedKeyConfig {
    advancedType?: string;
    value?: number;
    dks?: any;
    mpt?: any;
    mt?: any;
    tgl?: any;
    end?: any;
    socd?: any;
    macro?: any;
}
interface CustomKeyConfig {
    fn0: {
        keyValue: number;
        bindKeyValue: number;
    } | null;
    fn1: {
        keyValue: number;
        bindKeyValue: number;
    } | null;
    fn2: {
        keyValue: number;
        bindKeyValue: number;
    } | null;
    fn3: {
        keyValue: number;
        bindKeyValue: number;
    } | null;
}
interface KeyboardLightConfig {
    custom: {
        R: number;
        G: number;
        B: number;
        key: number;
    };
}
export interface Keyboards {
    col: number;
    row: number;
    keyValue: number;
    performance: PerformanceConfig;
    advancedKeys: AdvancedKeyConfig;
    customKeys: CustomKeyConfig;
    light: KeyboardLightConfig;
}
export interface KeyboardConfig {
    light: {
        main: LightConfig;
        logo: LightConfig;
        other: LightConfig;
    };
    keyboards: Array<Keyboards>;
    macro: {
        list: Array<{
            date: string;
            id: number;
            name: string;
            step: Array<{
                id: number;
                keyValue: number;
                status: number;
                delay: number;
            }>;
        }>;
        v2list: any[];
    };
    system: {
        rateOfReturn: number;
        topDeadBandSwitch: number;
        productId: number;
        vendorId: number;
        keyboardName: string;
        usage: number;
        usagePage: number;
    };
    other?: any;
    version?: string;
    firmwareVersion?: string;
    protocolVersion?: string;
}
export interface ImportResult {
    success: boolean;
    error?: string;
}
export declare class ConfigValidator {
    private static validateLightConfig;
    private static validatePerformance;
    private static validateAdvancedKey;
    private static validateCustomKey;
    private static validateKeyboards;
    static validateConfig(config: KeyboardConfig): {
        isValid: boolean;
        error?: string;
    };
}
export {};
