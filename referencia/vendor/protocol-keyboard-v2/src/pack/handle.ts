import { CompatibilityProtocol, HandleProtocol, HandleSetting, Protocol } from '../constants/byte';

const { Handle } = Protocol;

// 读取键盘模式
export const getHandleModeDataPack = () => {
  return [Handle, HandleProtocol.Read];
};

// 开启手柄模式
export const openHandleDataPack = (handleMode: number) => {
  let settingValue;

  if (handleMode === 1) {
    // 开启Xbox手柄 - 设置Bit0
    settingValue = 0x01;
  } else if (handleMode === 2) {
    // 开启普通手柄 - 设置Bit1
    settingValue = 0x02;
  }

  return [Handle, HandleProtocol.Setting, settingValue];
  // return [Handle, HandleProtocol.Setting, HandleSetting.Open];
};

// 关闭手柄模式
export const closeHandleDataPack = () => {
  return [Handle, HandleProtocol.Setting, HandleSetting.Close];
};

// 开启兼容模式
export const openCompatibilityDataPack = () => {
  return [Handle, HandleProtocol.Setting, CompatibilityProtocol.Compatibility, HandleSetting.Open];
};

// 关闭兼容模式
export const closeCompatibilityDataPack = () => {
  return [Handle, HandleProtocol.Setting, CompatibilityProtocol.Compatibility, HandleSetting.Close];
};
