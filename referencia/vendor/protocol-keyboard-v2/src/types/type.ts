import {
  AxisLibrary,
  ConfigSwitchSetting,
  CRW,
  DoubleColorLightingConfig,
  GlobalFeatureAxisLibrary,
  GlobalFeatureCalibration,
  GlobalFeatureKeyboardLightLibrary,
  GlobalFeatureLightArea,
  GlobalFeatureLightLibrary,
  GlobalFeatureRateOfReturn,
  GlobalFeatureReset,
  GlobalFeatureSave,
  GlobalFeatureSwitchConfig,
  GlobalFeatureSystem,
  HigherKeyMode,
  LightArea,
  LightConfig,
  LightDir,
  LightDynamicMode,
  LightProtocol,
  LightSleep,
  LightSpeed,
  LightSwitch,
  LightType,
  ReportRate,
  RW,
  SwitchSetting,
  USBDriverStatus,
  USBRunMode,
} from '../constants/byte';

export type SystemSettingType = keyof typeof GlobalFeatureSystem;

export type ReportRateType = keyof typeof ReportRate;

export type ConfigSwitchType = keyof typeof ConfigSwitchSetting;

export type SwitchType = keyof typeof SwitchSetting;

export type AxisLibraryType = keyof typeof AxisLibrary;

// @types
export type RWType = keyof typeof RW;

export type CRWType = keyof typeof CRW;

export type LightProtocolType = keyof typeof LightProtocol;

export type LightAreaType = keyof typeof LightArea;

export type LightConfigType = keyof typeof LightConfig;

export type DoubleColorLightingConfigType = keyof typeof DoubleColorLightingConfig;

export type LightModeType = keyof typeof LightType;

export type LightSwitchType = keyof typeof LightSwitch;

export type LightDirType = keyof typeof LightDir;

export type LightSleepType = keyof typeof LightSleep;

export type LightDynamicModeType = keyof typeof LightDynamicMode;

export type LightSpeedType = keyof typeof LightSpeed;

export type REPORT_DATA_TYPE = number[] | Uint8Array;

export type GlobalFeatureResetType = keyof typeof GlobalFeatureReset;

export type GlobalFeatureSaveType = keyof typeof GlobalFeatureSave;

export type GlobalFeatureSystemType = keyof typeof GlobalFeatureSystem;

export type GlobalFeatureRateOfReturnType = keyof typeof GlobalFeatureRateOfReturn;

export type GlobalFeatureSwitchConfigType = keyof typeof GlobalFeatureSwitchConfig;

export type GlobalFeatureCalibrationType = keyof typeof GlobalFeatureCalibration;

export type GlobalFeatureAxisLibraryType = keyof typeof GlobalFeatureAxisLibrary;

export type GlobalFeatureLightAreaType = keyof typeof GlobalFeatureLightArea;

export type GlobalFeatureLightLibraryType = keyof typeof GlobalFeatureLightLibrary;

export type GlobalFeatureKeyboardLightLibraryType = keyof typeof GlobalFeatureKeyboardLightLibrary;

export type HigherKeyModeType = keyof typeof HigherKeyMode;

export type USBRunModeType = keyof typeof USBRunMode;

export type USBDriverStatusType = keyof typeof USBDriverStatus;

export type USBModePollingRateType = keyof typeof GlobalFeatureRateOfReturn;

export type LightingDirectDriveDataType = Array<{
  R: number;
  G: number;
  B: number;
  isCustom: boolean;
}>;

export type LightingCustomParamsType = 'SingleLighting' | 'DoubleLighting';
