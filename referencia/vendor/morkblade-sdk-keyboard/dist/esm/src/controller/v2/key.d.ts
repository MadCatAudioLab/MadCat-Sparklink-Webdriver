import { IKeyCode, IKeyLayout, IKeyLayoutStyle } from '@sparklinkplayjoy/morkblade-protocol-keyboard-v2';
import { DeviceBase } from '../../device/index';
export declare class KeyControllerV2 {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getKeyLayoutStyle(param: IKeyLayoutStyle): Promise<any>;
    getKeyLayout(param: IKeyLayout): Promise<any>;
    setKeyLayout(param: IKeyLayout): Promise<any>;
    getKeyCode(param: IKeyCode): Promise<any>;
    setKeyCode(param: IKeyCode): Promise<any>;
}
