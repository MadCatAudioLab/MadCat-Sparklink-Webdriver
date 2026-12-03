import { REPORT_DATA_TYPE } from '../types/index';
export declare const getMacroModeRecData: (data: REPORT_DATA_TYPE) => {
    macroId: number;
    mode: number;
    valid: boolean;
    actNum: number;
    repNum: number;
};
export declare const getMacroRecData: (data: REPORT_DATA_TYPE) => {
    macroId: number;
    offset: number;
    macros: {
        status: number;
        delay: number;
        keyCode: number;
    }[];
};
