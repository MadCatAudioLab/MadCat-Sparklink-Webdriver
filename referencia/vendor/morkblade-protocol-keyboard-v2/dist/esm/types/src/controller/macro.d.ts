import { REPORT_DATA_TYPE } from '../types/index';
import { IMacroData, IMacroMode } from '../types/interface';
export declare class MacroController {
    macroData(params: IMacroData): Uint8Array;
    setMacroData(params: IMacroData): Uint8Array;
    getMacroData(data: REPORT_DATA_TYPE): {
        macroId: number;
        offset: number;
        macros: {
            status: number;
            delay: number;
            keyCode: number;
        }[];
    };
    macroMode(params: IMacroMode): Uint8Array;
    setMacroMode(params: IMacroMode): Uint8Array;
    getMacroModeData(data: REPORT_DATA_TYPE): {
        macroId: number;
        mode: number;
        valid: boolean;
        actNum: number;
        repNum: number;
    };
    macroRecData(data: REPORT_DATA_TYPE): {
        macroId: number;
        offset: number;
        macros: {
            status: number;
            delay: number;
            keyCode: number;
        }[];
    };
    macroModeRecData(data: REPORT_DATA_TYPE): {
        macroId: number;
        mode: number;
        valid: boolean;
        actNum: number;
        repNum: number;
    };
}
