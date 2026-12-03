import {
  BlackoutMode,
  CRW,
  GlobalFeature,
  GlobalFeatureAxisLibrary,
  GlobalFeatureCalibration,
  // GlobalFeatureLightLibrary,
  GlobalFeatureRateOfReturn,
  GlobalFeatureReset,
  GlobalFeatureSave,
  GlobalFeatureSwitchConfig,
  GlobalFeatureSystem,
  KeyboardColor,
  KeyboardColorSubCommand,
  Protocol,
  RESERVE_VALUE,
  USBModeSubCommand,
  USBRunMode,
  // RW,
} from '../constants/byte';
import {
  CRWType,
  GlobalFeatureAxisLibraryType,
  GlobalFeatureCalibrationType,
  // GlobalFeatureLightLibraryType,
  GlobalFeatureRateOfReturnType,
  GlobalFeatureResetType,
  GlobalFeatureSaveType,
  GlobalFeatureSwitchConfigType,
  GlobalFeatureSystemType,
  USBModePollingRateType,
  USBRunModeType,
  // RWType,
} from '../types/index';
import { computeHighLowByte } from '../utils/index';

const { Global, CustomCommand } = Protocol;

const {
  ResetFactory,
  SaveParam,
  SystemSetting,
  ReportRateSetting,
  ConfigSwitch,
  RtPrecisionQuery,
  MacroSpaceInfoQuery,
  CalibrationSetting,
  AxisLibraryQuery,
  EffectAreaQuery,
  ModifyDefaultAxis,
  DoubleLightingQuery,
  SpecialLightingQuery,
  SleepTimeQuery,
  ShakeOptimizationSwitch,
} = GlobalFeature;

// 读取 断电之后恢复出厂设置 功能
export const getBlackoutDataPack = () => {
  return [CustomCommand, BlackoutMode.Mid, BlackoutMode.Close];
};

// 开启 断电之后恢复出厂设置 功能
export const openBlackoutDataPack = () => {
  return [CustomCommand, BlackoutMode.Mid, BlackoutMode.Mid, BlackoutMode.Open];
};

// 关闭 断电之后恢复出厂设置 功能
export const closeBlackoutDataPack = () => {
  return [CustomCommand, BlackoutMode.Mid, BlackoutMode.Mid, BlackoutMode.Close];
};

// 全局功能设置-恢复出厂设置
export const GFSRestorePack = (type: GlobalFeatureResetType) => {
  const value = Number(GlobalFeatureReset[type]);
  const pack = [Global, ResetFactory, value];
  return pack;
};

// 全局功能设置-参数保存
export const GFSParamSavePack = (type: GlobalFeatureSaveType) => {
  const value = GlobalFeatureSave[type];
  const pack = [Global, SaveParam, value];
  return pack;
};

// 全局功能设置-系统设置
export const GFSSystemSettingPack = (crwType: CRWType, type: GlobalFeatureSystemType = 'WIN') => {
  const value = GlobalFeatureSystem[type];
  const crw = CRW[crwType];
  const pack = [Global, SystemSetting, crw];
  return crwType === 'Write' ? [...pack, value] : pack;
};

// 全局功能设置-回报率设置
export const GFSRateOfReturnListPack = () => {
  const crw = CRW.ReadList;
  const pack = [Global, ReportRateSetting, crw];
  return pack;
};
export const GFSRateOfReturnPack = (crwType: CRWType, type: GlobalFeatureRateOfReturnType) => {
  const value = GlobalFeatureRateOfReturn[type];
  const crw = CRW[crwType];
  const pack = [Global, ReportRateSetting, crw];
  return crwType === 'Write' ? [...pack, value] : pack;
};

// 全局功能设置-配置切换
export const GFSConfigSwitchPack = (crwType: CRWType, type: GlobalFeatureSwitchConfigType = 'Config1') => {
  const value = GlobalFeatureSwitchConfig[type];
  const crw = CRW[crwType];
  const pack = [Global, ConfigSwitch, crw];
  return crwType === 'Write' ? [...pack, value] : pack;
};

export const GFSConfigNameGetPack = (Index: number) => {
  const pack = [Global, ConfigSwitch, 0x03, Index];
  return pack;
};

export const GFSRtPrecisionGetPack = () => {
  const pack = [Global, RtPrecisionQuery, 0x00];
  return pack;
};

export const GFSMacroSpaceInfoGetPack = () => {
  const pack = [Global, MacroSpaceInfoQuery, 0x00];
  return pack;
};
export const GFSConfigNameSetPack = (Index: number, configName: string) => {
  const encoder = new TextEncoder();
  let strBytes = encoder.encode(configName);
  if (strBytes.length > 32) {
    // 截断到前50个字节（注意可能会截断多字节字符）
    // 为了防止截断多字节字符，我们可以手动缩短原字符串
    let truncated = configName;
    while (encoder.encode(truncated).length > 32) {
      truncated = truncated.slice(0, -1); // 去掉最后一个字符
    }
    strBytes = encoder.encode(truncated);
  }
  const pack = [Global, ConfigSwitch, 0x04, Index, ...strBytes];
  return pack;
};

// 全局功能设置-校准设置
export const GFSCalibrationPack = (type: GlobalFeatureCalibrationType) => {
  const value = GlobalFeatureCalibration[type];
  const pack = [Global, CalibrationSetting, value];
  return pack;
};

// 全局功能设置-轴库查询
export const GFSAxisLibQueryPack = (type: GlobalFeatureAxisLibraryType) => {
  const value = GlobalFeatureAxisLibrary[type];
  const pack = [Global, AxisLibraryQuery, value];
  return pack;
};

// 全局功能设置-灯效区域查询
export const GFSLightingAreaQueryPack = () => {
  const r = 0x00;
  const pack = [Global, EffectAreaQuery, r];
  return pack;
};

// 全局功能设置-主键区双灯位查询
export const GFSDoubleLightingQueryPack = () => {
  const r = 0x00;
  const pack = [Global, DoubleLightingQuery, r];
  return pack;
};

export const GFSDoubleColorLightingQueryPack = () => {
  return [Global, GlobalFeature.DoubleColorLightingQuery, 0x00];
};

// 全局功能设置-特殊灯查询
export const GFSSpecialLightingQueryPack = () => {
  const r = 0x00;
  const pack = [Global, SpecialLightingQuery, r];
  return pack;
};

// 全局功能设置-灯效库查询
// export const GFSLightingLibQueryPack = (type: GlobalFeatureLightLibraryType) => {
//   const value = GlobalFeatureLightLibrary[type];
//   const pack = [Global, EffectLibraryQuery, value];
//   return pack;
// };
// 全局功能设置-灯效库查询
export const GFSDefaultAxisSetPack = (value: number) => {
  const pack = [Global, ModifyDefaultAxis, 0, value];
  return pack;
};

export const GFSOpenWebDriverPack = (fn: number = 1, row: number = 2, col: number = 0) => {
  const pack = [0x0a, 0x01, fn, row, col];
  return pack;
};

export const GFSDefaultAxisGetPack = () => {
  const pack = [Global, ModifyDefaultAxis, 1];
  return pack;
};

// 设置休眠时间
export const GFSLightingSleepTimeGetPack = () => {
  const pack = [Global, SleepTimeQuery, 1];
  return pack;
};

export const GFSLightingSleepTimeSetPack = (data: number) => {
  const value = computeHighLowByte(data);
  const pack = [Global, SleepTimeQuery, 0, ...value];
  return pack;
};

// 获取设备外壳颜色
export const GFSDeviceShellColorPack = (crwType: CRWType, colors?: number[]) => {
  const crw = CRW[crwType];
  const pack = [0x0a, 1, crw];
  // TODO colors补0保留高位
  return crwType === 'Write' ? [...pack, ...colors, 0] : pack;
};

// 设置防抖优化开关
export const GFSShakeOptimizationSwitchSetPack = (enabled: number) => {
  const pack = [Global, ShakeOptimizationSwitch, 0x00, enabled];
  return pack;
};

// 获取防抖优化开关状态
export const GFSShakeOptimizationSwitchGetPack = () => {
  const pack = [Global, ShakeOptimizationSwitch, 0x01];
  return pack;
};

// USB模式设置 - 获取键盘模式状态 (0x01)
export const GFSUSBModeGetStatusPack = () => {
  const { USBModeSetting } = GlobalFeature;
  const { GetStatus } = USBModeSubCommand;
  const pack = [USBModeSetting, GetStatus];
  return pack;
};

// USB模式设置 - 获取设置的键盘模式状态 (0x02)
export const GFSUSBModeGetStoredPack = () => {
  const { USBModeSetting } = GlobalFeature;
  const { GetStoredMode } = USBModeSubCommand;
  const pack = [USBModeSetting, GetStoredMode];
  return pack;
};

// USB模式设置 - 设置键盘模式状态 (0x03)
export const GFSUSBModeSetPack = (mode: USBRunModeType, pollingRate?: USBModePollingRateType) => {
  const { USBModeSetting } = GlobalFeature;
  const { SetMode } = USBModeSubCommand;
  const value = USBRunMode[mode];
  const pollingRateValue = pollingRate !== undefined ? GlobalFeatureRateOfReturn[pollingRate] : 0x00;
  const pack = [USBModeSetting, SetMode, value, pollingRateValue];
  return pack;
};

// 键盘颜色 - 读取 (0x0a 0x01 0x01)
export const GFSKeyboardColorGetPack = () => {
  const pack = [CustomCommand, KeyboardColor, KeyboardColorSubCommand.Read];
  return pack;
};

// 键盘颜色 - 写入 (0x0a 0x01 0x02 0xff b g r)
export const GFSKeyboardColorSetPack = (color: { r: number; g: number; b: number }) => {
  const { r, g, b } = color;
  const pack = [CustomCommand, KeyboardColor, KeyboardColorSubCommand.Write, RESERVE_VALUE, b, g, r];
  return pack;
};

// 16K/32K高回报率重置设备 (0x02 0x0f 0x01)
export const GFSHighPollingRateResetPack = () => {
  const { SaveParam } = GlobalFeature;
  const { HighPollingRateReset } = GlobalFeatureSave;
  const pack = [SaveParam, HighPollingRateReset, 0x01];
  return pack;
};
