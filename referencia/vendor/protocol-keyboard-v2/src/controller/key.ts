import {
  getDefaultKeyLayoutDataPack,
  getKeyCodeDataPack,
  getKeyLayoutDataPack,
  getKeyLayoutStyleDataPack,
  setKeyCodeDataPack,
  setKeyLayoutDataPack,
} from '../pack/key';
import {
  defaultKeyLayouRecData,
  keyCodeRecData,
  keyLayoutRecData,
  keyLayoutStyleRecData,
} from '../recdata/key';
import { REPORT_DATA_TYPE } from '../types/index';
import { IKeyCode, IKeyDefaultKeyLayout, IKeyLayout, IKeyLayoutStyle } from '../types/interface';
import { createProtocol } from '../utils/index';

export class KeyController {
  // 获取按键布局样式
  getKeyLayoutStylePack(param: IKeyLayoutStyle) {
    const data = getKeyLayoutStyleDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 解包按键布局样式
  keyLayoutStyleResult(data: REPORT_DATA_TYPE) {
    return keyLayoutStyleRecData(data);
  }

  // 获取按键布局
  getKeyLayoutPack(param: IKeyLayout) {
    const data = getKeyLayoutDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 设置按键布局
  setKeyLayoutPack(param: IKeyLayout) {
    const data = setKeyLayoutDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 解包按键布局
  keyLayoutResult(data: REPORT_DATA_TYPE) {
    return keyLayoutRecData(data);
  }

  // 获取按键keycode
  getKeyCodePack(param: IKeyCode) {
    const data = getKeyCodeDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 设置按键keycode
  setKeyCodePack(param: IKeyCode) {
    const data = setKeyCodeDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 解包按键keycode
  keyCodeResult(data: REPORT_DATA_TYPE) {
    return keyCodeRecData(data);
  }

  // 获取按键defultKeycode
  getDefaultKeyLayoutPack(param: IKeyDefaultKeyLayout) {
    const data = getDefaultKeyLayoutDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 获取按键defultKeycode
  getDefaultKeyLayoutResult(data: REPORT_DATA_TYPE) {
    return defaultKeyLayouRecData(data);
  }
}
