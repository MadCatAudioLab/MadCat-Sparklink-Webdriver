import { REPORT_DATA_TYPE } from '../types/index';
export declare const displayerInfoRecData: (data: REPORT_DATA_TYPE) => {
    displayerType: number;
    gifNum: number;
    hasDisplay: boolean;
};
export declare const displayerGIFRecData: (data: REPORT_DATA_TYPE) => {
    error: boolean;
};
