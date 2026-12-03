import {
  closeCompatibilityDataPack,
  closeHandleDataPack,
  getHandleModeDataPack,
  openCompatibilityDataPack,
  openHandleDataPack,
} from '../pack/handle';
import { keyboardTypeRecData } from '../recdata/handle';
import { REPORT_DATA_TYPE } from '../types/index';
import { createProtocol } from '../utils';

export class HandleController {
  getKeyboardModeProticol = () => {
    const data = getHandleModeDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  getKeyboardTypeProtocolData = (data: REPORT_DATA_TYPE) => keyboardTypeRecData(data);

  openHandleModeProtocol = (handleMode: number) => {
    const data = openHandleDataPack(handleMode);
    const protocol = createProtocol(data);
    return protocol;
  };

  closeHandleModeProtocol = () => {
    const data = closeHandleDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  openCompatibilityProtocol = () => {
    const data = openCompatibilityDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  closeCompatibilityProtocol = () => {
    const data = closeCompatibilityDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };
}
