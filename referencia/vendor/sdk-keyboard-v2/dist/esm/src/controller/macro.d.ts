import { DeviceBase } from '../device/index';
import { IMacroData, IMacroMode } from '../types/type';
export declare class MacroController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getMacroData(params: IMacroData): Promise<{
        macroId: number;
        offset: number;
        macros: {
            status: number;
            delay: number;
            keyCode: number;
        }[];
    }>;
    setMacroData(params: IMacroData): Promise<{
        macroId: number;
        offset: number;
        macros: {
            status: number;
            delay: number;
            keyCode: number;
        }[];
    }>;
    getMacroMode(params: IMacroMode): Promise<{
        macroId: number;
        mode: number;
        valid: boolean;
        actNum: number;
        repNum: number;
    }>;
    setMacroMode(params: IMacroMode): Promise<{
        macroId: number;
        mode: number;
        valid: boolean;
        actNum: number;
        repNum: number;
    }>;
}
