import { REPORT_DATA_TYPE } from '../types/index';
export declare const higherKeyNoneRecData: (data: REPORT_DATA_TYPE) => {
    row: number;
    col: number;
    mode: number;
};
export declare const higherKeyDKSRecData: (data: REPORT_DATA_TYPE) => {
    row: number;
    col: number;
    mode: number;
    data: {
        kcs: number[];
        trps: number[];
        dbs: number[];
    };
};
export declare const higherKeyMPTRecData: (data: REPORT_DATA_TYPE) => {
    row: number;
    col: number;
    mode: number;
    data: {
        kcs: number[];
        dbs: number[];
    };
};
export declare const higherKeyMTRecData: (data: REPORT_DATA_TYPE) => {
    row: number;
    col: number;
    mode: number;
    data: {
        kcs: number[];
        time: number;
    };
};
export declare const higherKeyTGLRecData: (data: REPORT_DATA_TYPE) => {
    row: number;
    col: number;
    mode: number;
    data: {
        kcs: number;
        time: number;
    };
};
export declare const higherKeyENDRecData: (data: REPORT_DATA_TYPE) => {
    row: number;
    col: number;
    mode: number;
    data: {
        kcs: number[];
        delay: number;
    };
};
export declare const higherKeySOCDRecData: (data: REPORT_DATA_TYPE) => {
    row: number;
    col: number;
    mode: number;
    data: {
        row2: number;
        col2: number;
        kcs: number[];
        delay: number;
        socdMode: number;
    };
};
export declare const higherKeyRSRecData: (data: REPORT_DATA_TYPE) => {
    row: number;
    col: number;
    mode: number;
    data: {
        row2: number;
        col2: number;
        kcs: number[];
        delay: number;
    };
};
