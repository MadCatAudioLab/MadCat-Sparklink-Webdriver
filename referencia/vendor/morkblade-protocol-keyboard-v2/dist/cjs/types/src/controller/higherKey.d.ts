import { REPORT_DATA_TYPE } from '../types/index';
import { HigherKeyParams } from '../types/interface';
export declare class HigherKeyController {
    getHigherKeyData(params: HigherKeyParams): Uint8Array;
    setHigherKeyData(params: HigherKeyParams): Uint8Array[] | Uint8Array;
    higherKeyUnpackData: (data: REPORT_DATA_TYPE) => {
        row: number;
        col: number;
        mode: number;
    };
    higherKeyNoneData: (data: REPORT_DATA_TYPE) => {
        row: number;
        col: number;
        mode: number;
    };
    higherKeyDKSData: (data: REPORT_DATA_TYPE) => {
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            trps: number[];
            dbs: number[];
        };
    };
    higherKeyMPTData: (data: REPORT_DATA_TYPE) => {
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            dbs: number[];
        };
    };
    higherKeyMTData: (data: REPORT_DATA_TYPE) => {
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            time: number;
        };
    };
    higherKeyTGLData: (data: REPORT_DATA_TYPE) => {
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number;
            time: number;
        };
    };
    higherKeyENDData: (data: REPORT_DATA_TYPE) => {
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            delay: number;
        };
    };
    higherKeySOCDData: (data: REPORT_DATA_TYPE) => {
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
    higherKeyRSData: (data: REPORT_DATA_TYPE) => {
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
}
