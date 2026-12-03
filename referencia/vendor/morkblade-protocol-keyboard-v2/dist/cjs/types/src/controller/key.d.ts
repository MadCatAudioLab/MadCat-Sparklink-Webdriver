import { REPORT_DATA_TYPE } from '../types/index';
import { IKeyCode, IKeyLayout, IKeyLayoutStyle } from '../types/interface';
export declare class KeyController {
    getKeyLayoutStylePack(param: IKeyLayoutStyle): Uint8Array;
    keyLayoutStyleResult(data: REPORT_DATA_TYPE): {
        keyLayoutStyle: {
            row: number;
            col: number;
            ratio: number;
        }[];
    };
    getKeyLayoutPack(param: IKeyLayout): Uint8Array;
    setKeyLayoutPack(param: IKeyLayout): Uint8Array;
    keyLayoutResult(data: REPORT_DATA_TYPE): {
        layer: number;
        row: number;
        keyboardLayout: number[];
    };
    getKeyCodePack(param: IKeyCode): Uint8Array;
    setKeyCodePack(param: IKeyCode): Uint8Array;
    keyCodeResult(data: REPORT_DATA_TYPE): {
        layer: number;
        row: number;
        col: number;
        keycode: number;
    };
}
