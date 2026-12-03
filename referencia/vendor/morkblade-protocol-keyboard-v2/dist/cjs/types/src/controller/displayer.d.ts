import { IFlashParams, REPORT_DATA_TYPE } from '../types/index';
export declare class DisplayerController {
    getDisplayerInfoProtocol: () => Uint8Array;
    getDisplayerImageResourcesProtocol: (type?: number, size?: number) => Uint8Array;
    getDisplayerFlashProtocol: (params: IFlashParams) => Uint8Array;
    getDisplayerGIFProtocol: (idx: number, pictureNum: number, pictureSize: number) => Uint8Array;
    getDisplayerBootProtocol: (idx: number) => Uint8Array;
    getDeviceProtocolData: (data: REPORT_DATA_TYPE) => {
        displayerType: number;
        gifNum: number;
        hasDisplay: boolean;
    };
    getDisplayerGIFData: (data: REPORT_DATA_TYPE) => {
        error: boolean;
    };
}
