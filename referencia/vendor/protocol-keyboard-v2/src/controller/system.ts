import { getAppToBootPack, getBootToAppPack, getFlashPack, getValiDatePack } from '../pack/system';
import { IFlashParams } from '../types/interface';
import { createProtocol } from '../utils/index';

export class SystemController {
  getAppToBoot() {
    const cmd = getAppToBootPack();
    const protocol = createProtocol(cmd);
    return protocol;
  }

  getBootToApp() {
    const cmd = getBootToAppPack();
    const protocol = createProtocol(cmd);
    return protocol;
  }

  getValiDatePack() {
    const cmd = getValiDatePack();
    const protocol = createProtocol(cmd);
    return protocol;
  }

  getFlash(params: IFlashParams) {
    const cmd = getFlashPack(params);
    const protocol = createProtocol(cmd);
    return protocol;
  }
}
