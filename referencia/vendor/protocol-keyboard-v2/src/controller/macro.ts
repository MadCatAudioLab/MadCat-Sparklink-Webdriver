import { macroDataPack, macroModePack } from '../pack/macro';
import { getMacroModeRecData, getMacroRecData } from '../recdata/macro';
import { REPORT_DATA_TYPE } from '../types/index';
import { IMacroData, IMacroMode } from '../types/interface';
import { createProtocol } from '../utils/index';

export class MacroController {
  // 获取宏数据
  macroData(params: IMacroData) {
    const data = macroDataPack('Read', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 设置宏数据
  setMacroData(params: IMacroData) {
    const data = macroDataPack('Write', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  getMacroData(data: REPORT_DATA_TYPE) {
    return getMacroRecData(data);
  }

  // 获取宏模式
  macroMode(params: IMacroMode) {
    const data = macroModePack('Read', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 设置宏模式
  setMacroMode(params: IMacroMode) {
    const data = macroModePack('Write', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  macroRecData(data: REPORT_DATA_TYPE) {
    return getMacroRecData(data);
  }

  macroModeRecData(data: REPORT_DATA_TYPE) {
    return getMacroModeRecData(data);
  }
}
