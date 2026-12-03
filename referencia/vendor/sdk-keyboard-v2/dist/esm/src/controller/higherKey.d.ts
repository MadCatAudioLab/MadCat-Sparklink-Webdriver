import { DeviceBase } from '../device/index';
import { HigherKeyParams, HigherKeySOCD4Params, HigherKeySOCD4Result, HigherKeySOCDV2Params } from '../types/type';
export declare class HigherKeyController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getHigherKey: (params: HigherKeyParams) => Promise<{
        row: number;
        col: number;
        mode: number;
    }>;
    setHigherKeyNONE(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
    }>;
    setHigherKeyDKS(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            trps: number[];
            dbs: number[];
        };
    }>;
    setHigherKeyMPT(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            dbs: number[];
        };
    }>;
    setHigherKeyMT(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            time: number;
        };
    }>;
    setHigherKeyTGL(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number;
            time: number;
        };
    }>;
    setHigherKeyEND(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            kcs: number[];
            delay: number;
        };
    }>;
    setHigherKeySOCD(params: HigherKeyParams): Promise<any>;
    setHigherKeySOCDV2(params: HigherKeySOCDV2Params): Promise<any>;
    setHigherKeySOCD4(params: HigherKeySOCD4Params): Promise<HigherKeySOCD4Result[]>;
    setHigherKeyRS(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            row2: number;
            col2: number;
            kcs: number[];
            delay: number;
        };
    }>;
    setHigherKeyMDS(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
        len: number;
        data: {
            row2: number[];
            col2: number[];
            kcs: number[];
            delay: number;
        };
    }>;
    setHigherKeyTURBO(params: HigherKeyParams): Promise<{
        row: number;
        col: number;
        mode: number;
        data: {
            row2: number;
            col2: number;
            kcs: number;
            delay: number;
        };
    }>;
}
