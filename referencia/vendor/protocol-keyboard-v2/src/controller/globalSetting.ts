import {
  closeBlackoutDataPack,
  getBlackoutDataPack,
  GFSAxisLibQueryPack,
  GFSCalibrationPack,
  GFSConfigNameGetPack,
  GFSConfigNameSetPack,
  GFSConfigSwitchPack,
  GFSDefaultAxisGetPack,
  GFSDefaultAxisSetPack,
  GFSDeviceShellColorPack,
  GFSDoubleColorLightingQueryPack,
  GFSDoubleLightingQueryPack,
  GFSHighPollingRateResetPack,
  GFSKeyboardColorGetPack,
  GFSKeyboardColorSetPack,
  GFSLightingAreaQueryPack,
  GFSLightingSleepTimeGetPack,
  GFSLightingSleepTimeSetPack,
  GFSMacroSpaceInfoGetPack,
  GFSOpenWebDriverPack,
  // GFSLightingLibQueryPack,
  GFSParamSavePack,
  GFSRateOfReturnListPack,
  GFSRateOfReturnPack,
  GFSRestorePack,
  GFSRtPrecisionGetPack,
  GFSShakeOptimizationSwitchGetPack,
  GFSShakeOptimizationSwitchSetPack,
  GFSSpecialLightingQueryPack,
  GFSSystemSettingPack,
  GFSUSBModeGetStatusPack,
  GFSUSBModeGetStoredPack,
  GFSUSBModeSetPack,
  openBlackoutDataPack,
} from '../pack/globalSetting';
import {
  customCommandRecData,
  // GFSLightingLibQueryRecData,
  getRestoreRecData,
  GFSAxisLibQueryAllRecData,
  GFSAxisLibQueryCurrentRecData,
  GFSAxisLibQueryDefaultRecData,
  GFSCalibrationRecData,
  GFSConfigGetNameRecData,
  GFSConfigSetNameRecData,
  GFSConfigSwitchListRecData,
  GFSConfigSwitchRecData,
  GFSDeviceShellColorRecData,
  GFSDoubleColorLightingRecData,
  GFSGFSDoubleLightingRecData,
  GFSGFSSpecialLightingRecData,
  GFSHighPollingRateResetRecData,
  GFSKeyboardColorRecData,
  GFSLightingAreaQueryRecData,
  GFSLightingSleepTimeRecData,
  GFSMacroSpaceInfoRecData,
  GFSParamSaveRecData,
  GFSRateOfReturnListRecData,
  GFSRateOfReturnRecData,
  GFSRestoreRecData,
  GFSRtPrecisionGetRecData,
  GFSShakeOptimizationSwitchRecData,
  GFSSystemSettingListRecData,
  GFSSystemSettingRecData,
  GFSUSBModeSetRecData,
  GFSUSBModeStatusRecData,
  GFSUSBModeStoredRecData,
} from '../recdata/globalSetting';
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
  REPORT_DATA_TYPE,
  USBModePollingRateType,
  USBRunModeType,
  // RWType,
} from '../types/index';
import { createProtocol } from '../utils';

export class GlobalSettingController {
  getBlackoutProtocol = () => {
    const data = getBlackoutDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  getBlackoutProtocolResult = (data: REPORT_DATA_TYPE) => {
    return getRestoreRecData(data);
  };

  getOpenBlackoutProtocol = () => {
    const data = openBlackoutDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  getCloseBlackoutProtocol = () => {
    const data = closeBlackoutDataPack();
    const protocol = createProtocol(data);
    return protocol;
  };

  // 恢复出厂设置
  GFSRestore = (type: GlobalFeatureResetType) => {
    const data = GFSRestorePack(type);
    return createProtocol(data);
  };

  GFSRestoreResult = (data: REPORT_DATA_TYPE) => {
    return GFSRestoreRecData(data);
  };

  // 参数保存
  GFSParamSave = (type: GlobalFeatureSaveType) => {
    const data = GFSParamSavePack(type);
    return createProtocol(data);
  };

  GFSParamSaveResult = (data: REPORT_DATA_TYPE) => {
    return GFSParamSaveRecData(data);
  };

  // 系统设置
  GFSSystemSettingList = (crwType: CRWType, setType: GlobalFeatureSystemType) => {
    const data = GFSSystemSettingPack(crwType, setType);
    return createProtocol(data);
  };

  GFSSystemSettingResultList = (data: REPORT_DATA_TYPE) => {
    return GFSSystemSettingListRecData(data);
  };

  GFSSystemSetting = (crwType: CRWType, setType: GlobalFeatureSystemType) => {
    const data = GFSSystemSettingPack(crwType, setType);
    return createProtocol(data);
  };

  GFSSystemSettingResult = (data: REPORT_DATA_TYPE) => {
    return GFSSystemSettingRecData(data);
  };

  // 回报率设置
  GFSRateOfReturnList = () => {
    const data = GFSRateOfReturnListPack();
    return createProtocol(data);
  };

  GFSRateOfReturnListResult = (data: REPORT_DATA_TYPE) => {
    return GFSRateOfReturnListRecData(data);
  };

  GFSRateOfReturn = (rwType: CRWType, setType: GlobalFeatureRateOfReturnType) => {
    const data = GFSRateOfReturnPack(rwType, setType);
    return createProtocol(data);
  };

  GFSRateOfReturnResult = (data: REPORT_DATA_TYPE) => {
    return GFSRateOfReturnRecData(data);
  };

  // 切换配置
  GFSConfigSwitchList = (rwType: CRWType) => {
    const data = GFSConfigSwitchPack(rwType);
    return createProtocol(data);
  };

  GFSConfigNameGet = (Index: number) => {
    const data = GFSConfigNameGetPack(Index);
    return createProtocol(data);
  };

  GFSRtPrecisionGet = () => {
    const data = GFSRtPrecisionGetPack();
    return createProtocol(data);
  };

  GFSConfigNameGetResult = (data: REPORT_DATA_TYPE) => {
    return GFSConfigGetNameRecData(data);
  };

  GFSConfigNameSet = (Index: number, configName: string) => {
    const data = GFSConfigNameSetPack(Index, configName);
    return createProtocol(data);
  };

  GFSConfigNameSetResult = (data: REPORT_DATA_TYPE) => {
    return GFSConfigSetNameRecData(data);
  };

  GFSConfigSwitchListResult = (data: REPORT_DATA_TYPE) => {
    return GFSConfigSwitchListRecData(data);
  };

  GFSRtPrecisionGetResult = (data: REPORT_DATA_TYPE) => {
    return GFSRtPrecisionGetRecData(data);
  };

  GFSMacroSpaceInfoGet = () => {
    const data = GFSMacroSpaceInfoGetPack();
    return createProtocol(data);
  };

  GFSMacroSpaceInfoGetResult = (data: REPORT_DATA_TYPE) => {
    return GFSMacroSpaceInfoRecData(data);
  };

  GFSConfigSwitch = (rwType: CRWType, setType: GlobalFeatureSwitchConfigType) => {
    const data = GFSConfigSwitchPack(rwType, setType);
    return createProtocol(data);
  };

  GFSConfigSwitchResult = (data: REPORT_DATA_TYPE) => {
    return GFSConfigSwitchRecData(data);
  };

  // 监听自定义命令
  customCommand = (data: Uint8Array) => {
    return customCommandRecData(data);
  };

  // 校准设置
  GFSCalibration = (type: GlobalFeatureCalibrationType = 'Open') => {
    const data = GFSCalibrationPack(type);
    return createProtocol(data);
  };

  GFSCalibrationResult = (data: REPORT_DATA_TYPE) => {
    return GFSCalibrationRecData(data);
  };

  // 一键打开网页驱动
  GFSOpenWebDriver = (fn: number = 1, row: number = 2, col: number = 0) => {
    const data = GFSOpenWebDriverPack(fn, row, col);
    return createProtocol(data);
  };

  // 轴体库查询
  GFSAxisLibQuery = (type: GlobalFeatureAxisLibraryType) => {
    const data = GFSAxisLibQueryPack(type);
    return createProtocol(data);
  };

  GFSAxisLibQueryAllResult = (data: REPORT_DATA_TYPE) => {
    return GFSAxisLibQueryAllRecData(data);
  };

  GFSAxisLibQueryCurrentResult = (data: REPORT_DATA_TYPE) => {
    return GFSAxisLibQueryCurrentRecData(data);
  };

  // 灯效区域查询
  GFSLightingAreaQuery = () => {
    const data = GFSLightingAreaQueryPack();
    return createProtocol(data);
  };

  GFSLightingAreaQueryResult = (data: REPORT_DATA_TYPE) => {
    return GFSLightingAreaQueryRecData(data);
  };

  GFSAxisLibQueryDefaultRecDataResult = (data: REPORT_DATA_TYPE) => {
    return GFSAxisLibQueryDefaultRecData(data);
  };

  // // 灯效库查询
  // GFSLightinglibQuery = (type: GlobalFeatureLightLibraryType) => {
  //   const data = GFSLightingLibQueryPack(type);
  //   return createProtocol(data);
  // };

  // GFSLightinglibQueryResult = (data: REPORT_DATA_TYPE) => {
  //   return GFSLightingLibQueryRecData(data);
  // };

  // 修改默认轴体
  GFSDefaultAxisSet = (data: number) => {
    return createProtocol(GFSDefaultAxisSetPack(data));
  };

  GFSDefaultAxisGet = () => {
    const protocol = GFSDefaultAxisGetPack();
    return createProtocol(protocol);
  };

  // 双灯位查询
  GFSDoubleLightingQuery = () => {
    const data = GFSDoubleLightingQueryPack();
    return createProtocol(data);
  };

  GFSDoubleLightingResult = (data: REPORT_DATA_TYPE) => {
    return GFSGFSDoubleLightingRecData(data);
  };

  GFSDoubleColorLightingQuery = () => {
    return createProtocol(GFSDoubleColorLightingQueryPack());
  };

  GFSDoubleColorLightingResult = (data: REPORT_DATA_TYPE): boolean => {
    return GFSDoubleColorLightingRecData(data);
  };

  // 特殊灯查询
  GFSSpecialLightingQuery = () => {
    const data = GFSSpecialLightingQueryPack();
    return createProtocol(data);
  };

  GFSSpecialLightingResult = (data: REPORT_DATA_TYPE) => {
    return GFSGFSSpecialLightingRecData(data);
  };
  // 休眠时间设置

  GFSLightingSleepTimeGet = () => {
    const data = GFSLightingSleepTimeGetPack();
    return createProtocol(data);
  };

  GFSLightingSleepTimeSet = (data: number) => {
    const protocol = GFSLightingSleepTimeSetPack(data);
    return createProtocol(protocol);
  };

  GFSLightingSleepTimeResult = (data: REPORT_DATA_TYPE) => {
    return GFSLightingSleepTimeRecData(data);
  };

  getDeviceShellColor = (rwType: CRWType) => {
    const data = GFSDeviceShellColorPack(rwType);
    const protocol = createProtocol(data);
    return protocol;
  };

  getDeviceShellColorData = (data: REPORT_DATA_TYPE) => {
    return GFSDeviceShellColorRecData(data);
  };

  setDeviceShellColor = (rwType: CRWType, colors: number[]) => {
    const data = GFSDeviceShellColorPack(rwType, colors);
    const protocol = createProtocol(data);
    return protocol;
  };

  setDeviceShellColorData = (data: REPORT_DATA_TYPE) => {
    return GFSDeviceShellColorRecData(data);
  };

  // 设置防抖优化开关
  GFSShakeOptimizationSwitchSet = (enabled: number) => {
    const data = GFSShakeOptimizationSwitchSetPack(enabled);
    return createProtocol(data);
  };

  GFSShakeOptimizationSwitchSetResult = (data: REPORT_DATA_TYPE) => {
    return GFSShakeOptimizationSwitchRecData(data);
  };

  // 获取防抖优化开关状态
  GFSShakeOptimizationSwitchGet = () => {
    const data = GFSShakeOptimizationSwitchGetPack();
    return createProtocol(data);
  };

  GFSShakeOptimizationSwitchGetResult = (data: REPORT_DATA_TYPE) => {
    return GFSShakeOptimizationSwitchRecData(data);
  };

  // USB模式设置 - 获取键盘模式状态 (0x01)
  GFSUSBModeGetStatus = () => {
    const data = GFSUSBModeGetStatusPack();
    return createProtocol(data);
  };

  GFSUSBModeGetStatusResult = (data: REPORT_DATA_TYPE) => {
    return GFSUSBModeStatusRecData(data);
  };

  // USB模式设置 - 获取设置的键盘模式状态 (0x02)
  GFSUSBModeGetStored = () => {
    const data = GFSUSBModeGetStoredPack();
    return createProtocol(data);
  };

  GFSUSBModeGetStoredResult = (data: REPORT_DATA_TYPE) => {
    return GFSUSBModeStoredRecData(data);
  };

  // USB模式设置 - 设置键盘模式状态 (0x03)
  GFSUSBModeSet = (mode: USBRunModeType, pollingRate?: USBModePollingRateType) => {
    const data = GFSUSBModeSetPack(mode, pollingRate);
    return createProtocol(data);
  };

  GFSUSBModeSetResult = (data: REPORT_DATA_TYPE) => {
    return GFSUSBModeSetRecData(data);
  };

  // 键盘颜色 - 获取
  GFSKeyboardColorGet = () => {
    const data = GFSKeyboardColorGetPack();
    return createProtocol(data);
  };

  GFSKeyboardColorGetResult = (data: REPORT_DATA_TYPE) => {
    return GFSKeyboardColorRecData(data);
  };

  // 键盘颜色 - 设置
  GFSKeyboardColorSet = (color: { r: number; g: number; b: number }) => {
    const data = GFSKeyboardColorSetPack(color);
    return createProtocol(data);
  };

  GFSKeyboardColorSetResult = (data: REPORT_DATA_TYPE) => {
    return GFSKeyboardColorRecData(data);
  };

  // 16K/32K高回报率重置设备
  GFSHighPollingRateReset = () => {
    const data = GFSHighPollingRateResetPack();
    return createProtocol(data);
  };

  GFSHighPollingRateResetResult = (data: REPORT_DATA_TYPE) => {
    return GFSHighPollingRateResetRecData(data);
  };
}
