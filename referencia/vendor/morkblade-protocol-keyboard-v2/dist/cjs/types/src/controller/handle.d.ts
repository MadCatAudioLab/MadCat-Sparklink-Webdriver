import { REPORT_DATA_TYPE } from '../types/index';
export declare class HandleController {
    getKeyboardModeProticol: () => Uint8Array;
    getKeyboardTypeProtocolData: (data: REPORT_DATA_TYPE) => {
        xboxSupported: boolean;
        normalSupported: boolean;
        handleEnabled: boolean;
        mode: number;
        xVid: number;
        xPid: number;
        nVid: number;
        nPid: number;
    };
    openHandleModeProtocol: (handleMode: number) => Uint8Array;
    closeHandleModeProtocol: () => Uint8Array;
}
