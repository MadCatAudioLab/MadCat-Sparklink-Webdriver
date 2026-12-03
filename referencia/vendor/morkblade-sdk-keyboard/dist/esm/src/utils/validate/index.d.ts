import type { LightModeType } from '@sparklinkplayjoy/morkblade-protocol-keyboard';
interface CustomLightData {
    key: number;
    x: number;
    y: number;
    color: number[];
}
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
    custom: {
        data: CustomLightData[];
    };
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
    axisV2Id: number;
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
type PrimitiveType = 'string' | 'number' | 'boolean' | 'null' | 'undefined';
type ArrayType = {
    type: 'array';
    itemType: TypeDefinition;
};
type ObjectType = {
    type: 'object';
    properties: Record<string, TypeDefinition>;
};
type OptionalType = {
    type: 'optional';
    valueType: TypeDefinition;
};
type EnumType = {
    type: 'enum';
    values: (string | number)[];
};
type UnionType = {
    type: 'union';
    types: TypeDefinition[];
};
type CustomValidator = {
    type: 'custom';
    validate: (value: any) => boolean;
    message?: string;
};
type RangeType = {
    type: 'range';
    min?: number;
    max?: number;
    exclusive?: boolean;
};
type PatternType = {
    type: 'pattern';
    pattern: RegExp;
    message?: string;
};
type LengthType = {
    type: 'length';
    min?: number;
    max?: number;
};
export type TypeDefinition = PrimitiveType | ArrayType | ObjectType | OptionalType | EnumType | UnionType | CustomValidator | RangeType | PatternType | LengthType;
interface ValidationResult {
    valid: boolean;
    errors: ValidationError[];
}
interface ValidationError {
    path: string;
    message: string;
    value: any;
    expected: string;
}
export interface Keyboards {
    x: number;
    y: number;
    keyValue: number;
    performance: PerformanceConfig;
    advancedKeys: AdvancedKeyConfig;
    customKeys: CustomKeyConfig;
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
export declare const lightingBase: TypeDefinition;
export declare const blSignatureKey: number[];
export declare const blSignatureParams: number[];
export declare const blSignatureUnlock: number[];
export declare const compareVersions: (version1: string, version2: string) => string;
export declare const padFirmwareDataTo512: (firmwareData: Uint8Array) => Uint8Array;
export declare const getAPackData: (pos: number, FWData: Uint8Array) => any[];
export declare const delay: (ms: number) => Promise<unknown>;
export declare const convertByte: (datas: number) => number[];
export declare const blSignature: (Datas: number[], KEYS: number[], params: number[], unlock: number) => number[];
export declare const crc16CCITTIteration: (wCRCin: any, data: any, datalen: any) => any;
export declare const crc16: (fw: Uint8Array) => number;
export declare const getType: (obj: any) => string;
export declare const isObject: (obj: any) => boolean;
export declare const isArray: (obj: any) => boolean;
export declare class ConfigValidator {
    private static validateLightConfig;
    private static validatePerformance;
    private static validateAdvancedKey;
    private static validateCustomKey;
    private static validateKeyboards;
    static validateType(value: any, typeDef: TypeDefinition, path?: string): ValidationResult;
    static validatePrimitive(value: any, type: PrimitiveType): boolean;
    static getTypeName(typeDef: TypeDefinition): string;
    static validateConfig(config: KeyboardConfig): {
        isValid: boolean;
        error?: string;
    };
}
export {};
