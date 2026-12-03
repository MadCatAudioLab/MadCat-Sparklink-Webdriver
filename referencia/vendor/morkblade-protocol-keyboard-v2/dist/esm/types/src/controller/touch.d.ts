import { REPORT_DATA_TYPE } from '../types/index';
import { IHapticFunction, IHapticRealTime, ISendHapticData, IStartHapticUpdate, IStopHapticUpdate } from '../types/interface';
export declare class TouchController {
    touchFlow(data: REPORT_DATA_TYPE): boolean;
    getHapticParams(): Uint8Array;
    getHapticParamsData(data: REPORT_DATA_TYPE): import("../types/interface").IHapticParams;
    getHapticListAndPosition(): Uint8Array;
    getHapticListAndPositionData(data: REPORT_DATA_TYPE): import("../types/interface").IHapticListAndPosition;
    startHapticUpdate(param: IStartHapticUpdate): Uint8Array;
    getStartHapticUpdateData(data: REPORT_DATA_TYPE): import("../types/interface").IStartHapticUpdateResponse;
    sendHapticData(param: ISendHapticData): Uint8Array;
    getSendHapticDataData(data: REPORT_DATA_TYPE): import("../types/interface").ISendHapticDataResponse;
    stopHapticUpdate(param: IStopHapticUpdate): Uint8Array;
    getStopHapticUpdateData(data: REPORT_DATA_TYPE): import("../types/interface").IStopHapticUpdateResponse;
    hapticRealTime(param: IHapticRealTime): Uint8Array;
    getHapticRealTimeData(data: REPORT_DATA_TYPE): import("../types/interface").IHapticRealTimeResponse;
    hapticFunction(param: IHapticFunction): Uint8Array;
    getHapticFunctionData(data: REPORT_DATA_TYPE): import("../types/interface").IHapticResponse;
    getHapticRuntimeStatus(): Uint8Array;
    getHapticRuntimeStatusData(data: REPORT_DATA_TYPE): import("../types/interface").IHapticRuntimeStatusResponse;
    setLocalHapticSwitch(): Uint8Array;
    getLocalHapticSwitchData(data: REPORT_DATA_TYPE): import("../types/interface").IHapticLocalSwitchResponse;
}
