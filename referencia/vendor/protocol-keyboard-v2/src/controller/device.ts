import { deviceDataPack, deviceFeatureDataPack, deviceInfoDataPack } from '../pack/device';
import { deviceFeatureRecData, deviceInfoRecData, deviceProtocolRecData } from '../recdata/device';
import { REPORT_DATA_TYPE } from '../types/index';
import { createProtocol } from '../utils';

export class DeviceController {
  getDeviceProtocol = () => {
    const data = deviceDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  getDeviceProtocolData = (data: REPORT_DATA_TYPE) => deviceProtocolRecData(data);

  getDeviceInfo = () => {
    const data = deviceInfoDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  getDeviceInfoData = (data: REPORT_DATA_TYPE) => deviceInfoRecData(data);

  getDeviceFeature = () => {
    const data = deviceFeatureDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  getDeviceFeatureData = (data: REPORT_DATA_TYPE) => deviceFeatureRecData(data);
}
