import { REPORT_DATA_TYPE } from '../types/index';
import { IVersion } from '../types/interface';
export declare const deviceProtocolRecData: (data: REPORT_DATA_TYPE) => IVersion;
export declare const deviceInfoRecData: (data: REPORT_DATA_TYPE) => {
    type: number;
    subType: number;
    boardId: number;
    appVersion: string;
    pcbVersion: string;
    runModeVersion: number;
    sn: string;
    timestamp: string;
};
