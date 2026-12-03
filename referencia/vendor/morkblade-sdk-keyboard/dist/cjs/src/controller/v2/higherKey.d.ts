import { DeviceBase } from '../../device';
import { HigherKeyParamsV2 } from '../../types/v2/type';
export declare class HigherKeyControllerV2 {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    getHigherKey: (params: HigherKeyParamsV2) => Promise<any>;
    setHigherKeyNONE(params: HigherKeyParamsV2): Promise<any>;
    setHigherKeyDKS(params: HigherKeyParamsV2): Promise<any>;
    setHigherKeyMPT(params: HigherKeyParamsV2): Promise<any>;
    setHigherKeyMT(params: HigherKeyParamsV2): Promise<any>;
    setHigherKeyTGL(params: HigherKeyParamsV2): Promise<any>;
    setHigherKeyEND(params: HigherKeyParamsV2): Promise<any>;
    setHigherKeySOCD(params: HigherKeyParamsV2): Promise<any>;
    setHigherKeyRS(params: HigherKeyParamsV2): Promise<any>;
}
