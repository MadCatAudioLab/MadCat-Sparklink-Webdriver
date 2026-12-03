import { REPORT_DATA_TYPE } from '../types/index';
export declare class DeviceController {
    getDeviceProtocol: () => Uint8Array;
    getDeviceProtocolData: (data: REPORT_DATA_TYPE) => import("../types/interface").IVersion;
    getDeviceInfo: () => Uint8Array;
    getDeviceInfoData: (data: REPORT_DATA_TYPE) => {
        type: number;
        subType: number;
        boardId: number;
        appVersion: string;
        pcbVersion: string;
        runModeVersion: number;
        sn: string;
        timestamp: string;
    };
}
