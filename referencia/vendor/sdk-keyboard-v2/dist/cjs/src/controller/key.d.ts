import { IKeyCode, IKeyDefaultKeyLayout, IKeyLayout, IKeyLayoutStyle } from '@sparklinkplayjoy/protocol-keyboard-v2';
import { DeviceBase } from '../device/index';
export declare class KeyController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getKeyLayoutStyle(param: IKeyLayoutStyle): Promise<{
        keyLayoutStyle: {
            row: number;
            col: number;
            ratio: number;
            type: string;
        }[];
    }>;
    getKeyLayout(param: IKeyLayout): Promise<{
        layer: number;
        row: number;
        keyboardLayout: number[];
    }>;
    setKeyLayout(param: IKeyLayout): Promise<{
        layer: number;
        row: number;
        keyboardLayout: number[];
    }>;
    getKeyCode(param: IKeyCode): Promise<{
        layer: number;
        row: number;
        col: number;
        keycode: number;
    }>;
    setKeyCode(param: IKeyCode): Promise<{
        layer: number;
        row: number;
        col: number;
        keycode: number;
    }>;
    getDefaultKeyLayout(param: IKeyDefaultKeyLayout): Promise<{
        system: number;
        fn: number;
        row: number;
        keyCodes: number[];
    }>;
}
