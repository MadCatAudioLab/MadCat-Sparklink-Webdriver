import { REPORT_DATA_TYPE } from '../types/index';
export declare const keyLayoutStyleRecData: (data: REPORT_DATA_TYPE) => {
    keyLayoutStyle: {
        row: number;
        col: number;
        ratio: number;
    }[];
};
export declare const keyLayoutRecData: (data: REPORT_DATA_TYPE) => {
    layer: number;
    row: number;
    keyboardLayout: number[];
};
export declare const keyCodeRecData: (data: REPORT_DATA_TYPE) => {
    layer: number;
    row: number;
    col: number;
    keycode: number;
};
