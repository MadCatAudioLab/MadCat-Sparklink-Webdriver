import { DeviceBase } from '../../device/index';
import { DksType, IDKSMode, IEndMode, IMacroMode, IMPTMode, IMTMode, IRSMode, ISOCDMode, ISOCDModeV2, ISOCDModeV3, ITGLMode, MacroType, TouchModeType, TrpsLayoutType } from '../../types/v1/type';
type ISOCDModeV = ISOCDMode | ISOCDModeV2 | ISOCDModeV3;
export declare class HigherKeyController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getDks(key: number, type?: DksType): Promise<any>;
    getDksAll(key: number): Promise<any>;
    getTrps(key: number, type: TrpsLayoutType): Promise<any>;
    getTrpsAll(key: number): Promise<any>;
    getMtorTgl(key: number): Promise<any>;
    setDKS(param: IDKSMode): Promise<any>;
    getMPT(key: number): Promise<any>;
    setMPT(param: IMPTMode, v?: string): Promise<any>;
    setMT(param: IMTMode, v?: string): Promise<any>;
    getMT(key: number): Promise<any>;
    getTGL(key: number): Promise<any>;
    setTGL(param: ITGLMode, v?: string): Promise<any>;
    getEND(key: number): Promise<any>;
    setEND(param: IEndMode, v?: string): Promise<any>;
    oldSocd(key: number): Promise<{
        row1: number;
        col1: number;
        row2: number;
        col2: number;
        fromLayout: boolean;
    }>;
    getSocd(key: number, v?: string): Promise<any>;
    setSocd(param: ISOCDModeV, v?: string): Promise<any>;
    getRS(key: number): Promise<any>;
    setRS(param: IRSMode): Promise<any>;
    getMacro(key: number): Promise<any>;
    setMacro(param: IMacroMode, macros: MacroType[], touchMode: string, v?: string): Promise<any>;
    deleteKey(key: number, mode: TouchModeType): Promise<any>;
}
export {};
