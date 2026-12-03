import { constantsParam, DefKeyValue, ICmd, IDB, IDefKeyInfo, IDKSMode, IEndMode, IKey, IKRGBDesc, ILightMode, ILoGoLightMode, IMacroMode, IMPTMode, IMTMode, IRSMode, ISOCDMode, ISOCDModeV2, ISOCDModeV3, ITGLMode, IWriteParam, Keys, KRGBDescs, VersionString } from '@sparklinkplayjoy/protocol-keyboard';
export type { DefKeyValue, ICmd, IDB, IDefKeyInfo, IDKSMode, IEndMode, IKey, IKRGBDesc, ILightMode, ILoGoLightMode, IMacroMode, IMPTMode, IMTMode, IRSMode, ISOCDMode, ISOCDModeV2, ISOCDModeV3, ITGLMode, IWriteParam, Keys, KRGBDescs, VersionString, };
export type EventHandler = (...args: (object | string | number)[]) => void;
export type LightModeConfigs = Omit<ILightMode, 'open'>;
export type LogoLightModeConfigs = Omit<ILoGoLightMode, 'open'>;
export type CommandQueueArgs = [number, Array<number>] | Uint8Array | (() => Promise<void>);
export type CommandQueueEntry = {
    res: (val?: any) => void;
    rej: (error?: any) => void;
    args: CommandQueueArgs;
};
export type Config = {
    log: boolean;
    configs: [];
};
export type CommandQueue = Array<CommandQueueEntry>;
export type DksType = 'Layout_DKS1' | 'Layout_DKS2' | 'Layout_DKS3' | 'Layout_DKS4';
export type TrpsLayoutType = 'Layout_TRPS1' | 'Layout_TRPS2' | 'Layout_TRPS3' | 'Layout_TRPS4';
export type DksLayoutType = 'Layout_DB1' | 'Layout_DB2' | 'Layout_DB3';
export type TouchModeType = keyof typeof constantsParam.KeyTouchMode;
export type MacroType = {
    keyCode: number;
    timeDifference: number;
    status: string;
};
