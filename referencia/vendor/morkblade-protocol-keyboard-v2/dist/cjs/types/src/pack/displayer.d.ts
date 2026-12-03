import { DisplayerMode, Protocol } from '../constants/byte';
import { IFlashParams } from '../types/interface';
export declare const displayerInfoDataPack: () => (Protocol | DisplayerMode)[];
export declare const displayerImageResourcesDataPack: (type?: number, size?: number) => number[];
export declare const displayerFlashDataPack: (params: IFlashParams) => number[];
export declare const displayerGIFDataPack: (idx: number, pictureNum: number, pictureSize: number) => number[];
export declare const displayerBootDataPack: (idx: number) => number[];
