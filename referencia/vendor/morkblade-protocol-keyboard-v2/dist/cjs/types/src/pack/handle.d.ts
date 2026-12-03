import { HandleProtocol, HandleSetting, Protocol } from '../constants/byte';
export declare const getHandleModeDataPack: () => (Protocol | HandleProtocol)[];
export declare const openHandleDataPack: (handleMode: number) => number[];
export declare const closeHandleDataPack: () => (Protocol | HandleProtocol | HandleSetting)[];
