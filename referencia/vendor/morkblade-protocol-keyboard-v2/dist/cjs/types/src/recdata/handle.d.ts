import { REPORT_DATA_TYPE } from '../types/index';
export declare const keyboardTypeRecData: (data: REPORT_DATA_TYPE) => {
    xboxSupported: boolean;
    normalSupported: boolean;
    handleEnabled: boolean;
    mode: number;
    xVid: number;
    xPid: number;
    nVid: number;
    nPid: number;
};
