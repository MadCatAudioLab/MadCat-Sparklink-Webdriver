import { higherKeyDataPack } from '../pack/higherKey';
import {
  higherKeyDKSRecData,
  higherKeyENDRecData,
  higherKeyMDSRecData,
  higherKeyMPTRecData,
  higherKeyMTRecData,
  higherKeyNoneRecData,
  higherKeyRSRecData,
  higherKeySOCD4RecData,
  higherKeySOCDRecData,
  higherKeySOCDV2RecData,
  higherKeyTGLRecData,
  higherKeyTURBORecData,
} from '../recdata/higherKey';
import { REPORT_DATA_TYPE } from '../types/index';
import { HigherKeyParams } from '../types/interface';
import { createProtocol } from '../utils';

export class HigherKeyController {
  // 查询
  getHigherKeyData(params: HigherKeyParams) {
    const data = higherKeyDataPack('Read', params);
    const protocol = createProtocol(data as number[]);
    return protocol;
  }

  // 设置
  setHigherKeyData(params: HigherKeyParams): Uint8Array[] | Uint8Array {
    const data = higherKeyDataPack('Write', params);
    if (params.mode === 'SOCD' || params.mode === 'RS') {
      const protocol = createProtocol(data[0] as number[]);
      const protocol2 = createProtocol(data[1] as number[]);
      return [protocol, protocol2];
    }
    if (params.mode === 'SOCDV2') {
      const protocol = createProtocol(data[0] as number[]);
      const protocol2 = createProtocol(data[1] as number[]);
      const protocol3 = createProtocol(data[2] as number[]);
      return [protocol, protocol2, protocol3];
    }
    if (params.mode === 'SOCD4') return (data as number[][]).map((packet) => createProtocol(packet));
    const protocol = createProtocol(data as number[]);
    return protocol;
  }

  higherKeyUnpackData = (data: REPORT_DATA_TYPE) => {
    const mode = data[4];
    switch (mode) {
      case 0:
        return this.higherKeyNoneData(data);
      case 1:
        return this.higherKeyDKSData(data);
      case 2:
        return this.higherKeyMPTData(data);
      case 3:
        return this.higherKeyMTData(data);
      case 4:
        return this.higherKeyTGLData(data);
      case 5:
        return this.higherKeyENDData(data);
      case 6:
        return this.higherKeySOCDData(data);
      case 7:
        return this.higherKeyRSData(data);
      case 8:
        return this.higherKeyMDSData(data);
      case 9:
        return this.higherKeyTURBOData(data);
      case 10:
        return this.higherKeySOCDV2Data(data);
      case 15:
        return this.higherKeySOCD4Data(data);
      default:
        return null;
    }
  };

  higherKeyNoneData = (data: REPORT_DATA_TYPE) => higherKeyNoneRecData(data);

  higherKeyDKSData = (data: REPORT_DATA_TYPE) => higherKeyDKSRecData(data);

  higherKeyMPTData = (data: REPORT_DATA_TYPE) => higherKeyMPTRecData(data);

  higherKeyMTData = (data: REPORT_DATA_TYPE) => higherKeyMTRecData(data);

  higherKeyTGLData = (data: REPORT_DATA_TYPE) => higherKeyTGLRecData(data);

  higherKeyENDData = (data: REPORT_DATA_TYPE) => higherKeyENDRecData(data);

  higherKeySOCDData = (data: REPORT_DATA_TYPE) => higherKeySOCDRecData(data);

  higherKeyRSData = (data: REPORT_DATA_TYPE) => higherKeyRSRecData(data);

  higherKeyMDSData = (data: REPORT_DATA_TYPE) => higherKeyMDSRecData(data);

  higherKeyTURBOData = (data: REPORT_DATA_TYPE) => higherKeyTURBORecData(data);

  higherKeySOCDV2Data = (data: REPORT_DATA_TYPE) => higherKeySOCDV2RecData(data);

  higherKeySOCD4Data = (data: REPORT_DATA_TYPE) => higherKeySOCD4RecData(data);
}
