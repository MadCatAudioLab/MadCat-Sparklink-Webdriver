import {
  displayerBootDataPack,
  displayerFlashDataPack,
  displayerGIFDataPack,
  displayerImageResourcesDataPack,
  displayerInfoDataPack,
} from '../pack/displayer';
import { displayerGIFRecData, displayerInfoRecData } from '../recdata/displayer';
import { IFlashParams, REPORT_DATA_TYPE } from '../types/index';
import { createProtocol } from '../utils';

export class DisplayerController {
  getDisplayerInfoProtocol = () => {
    const data = displayerInfoDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  getDisplayerImageResourcesProtocol = (type: number = 0, size: number = 0) => {
    const data = displayerImageResourcesDataPack(type, size);
    const protocol = createProtocol(data);
    return protocol;
  };

  getDisplayerFlashProtocol = (params: IFlashParams) => {
    const data = displayerFlashDataPack(params);
    const protocol = createProtocol(data);
    return protocol;
  };

  getDisplayerGIFProtocol = (idx: number, pictureNum: number, pictureSize: number) => {
    const data = displayerGIFDataPack(idx, pictureNum, pictureSize);
    const protocol = createProtocol(data);
    return protocol;
  };

  getDisplayerBootProtocol = (idx: number) => {
    const data = displayerBootDataPack(idx);
    const protocol = createProtocol(data);
    return protocol;
  };

  getDeviceProtocolData = (data: REPORT_DATA_TYPE) => displayerInfoRecData(data);

  getDisplayerGIFData = (data: REPORT_DATA_TYPE) => displayerGIFRecData(data);
}
