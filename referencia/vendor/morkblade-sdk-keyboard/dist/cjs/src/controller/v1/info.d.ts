import { DeviceBase } from '../../device/index';
import { ICmd } from '../../types/v1/type';
export declare class InfoController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    delay(ms?: number): Promise<unknown>;
    getBaseInfo(): Promise<any>;
    getApi(param: ICmd): Promise<any>;
    setRateOfReturn(value: number): Promise<any>;
    calibrationStart(): Promise<any>;
    calibrationEnd(): Promise<any>;
    setPic(size: number, picId: number, addr: number, value: number[]): Promise<any>;
    switchConfig(config: number): Promise<any>;
    switchSystemMode(value: 'win' | 'mac'): Promise<any>;
    setTopDeadSwitch(value: number): Promise<any>;
    factoryDataReset(): Promise<any>;
    getSaturation(): Promise<any>;
}
