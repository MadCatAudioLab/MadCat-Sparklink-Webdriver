/** 全局功能设置 */
export enum GlobalFeature {
  ResetFactory = 0x01, // 恢复出厂设置
  SaveParam = 0x02, // 参数保存
  ConfigSwitch = 0x03, // 配置切换
  SystemSetting = 0x04, // 系统设置
  ReportRateSetting = 0x05, // 回报率设置
  CalibrationSetting = 0x06, // 校准设置
  AxisLibraryQuery = 0x07, // 轴体库查询
  EffectAreaQuery = 0x08, // 灯光区域查询
  ModifyDefaultAxis = 0x09, // 修改默认轴体
  DoubleLightingQuery = 0x0a, // 主键区双灯位查询
  SpecialLightingQuery = 0x0b, // 特殊灯查询
  RtPrecisionQuery = 0x0c, // Rt精度查询
  SleepTimeQuery = 0x0d,
  MacroSpaceInfoQuery = 0x0e, // 宏空间信息查询
  ShakeOptimizationSwitch = 0x10, // 防抖优化开关
  USBModeSetting = 0x12, // USB模式设置 V1.2.2.0新增
  // eslint-disable-next-line @typescript-eslint/no-duplicate-enum-values -- 能力查询为02/12/00，既有USB使用12主命令。
  DoubleColorLightingQuery = 0x12, // 全局功能子命令00查询双灯异色能力
}
// 恢复出厂设置
export enum GlobalFeatureReset {
  All = 0x00, // 清除/重置全部参数
  Calibration = 0x01, // 清除校准参数
  Performance = 0x02, // 重置性能参数
  Lighting = 0x03, // 重置灯光参数
  Layout = 0x04, // 重置布局数据
  HigherKey = 0x05, // 清除高级键数据
  Macro = 0x06, // 清除宏数据
  Axis = 0x07, // 清除轴体数据
}
// 参数保存
export enum GlobalFeatureSave {
  All = 0x00, // 保存全部参数
  Calibration = 0x01, // 保存校准参数
  Performance = 0x02, // 保存性能参数
  Lighting = 0x03, // 保存灯光参数
  Layout = 0x04, // 保存布局数据
  HigherKey = 0x05, // 保存高级键数据
  Macro = 0x06, // 保存宏数据
  Axis = 0x07, // 保存轴体数据
  HighPollingRateReset = 0x0f, // 16K/32K高回报率重置设备
}
// 系统设置的设置参数
export enum GlobalFeatureSystem {
  WIN = 0x00,
  MAC = 0x01,
}
// 回报率设置参数
export enum GlobalFeatureRateOfReturn {
  R8KHz = 0x00,
  R4KHz = 0x01,
  R2KHz = 0x02,
  R1KHz = 0x03,
  R500Hz = 0x04,
  R250Hz = 0x05,
  R125Hz = 0x06,
}
// 配置切换参数
export enum GlobalFeatureSwitchConfig {
  Config1 = 0x00,
  Config2 = 0x01,
  Config3 = 0x02,
  Config4 = 0x03,
}
// 校准设置参数
export enum GlobalFeatureCalibration {
  Open = 0x00,
  Close = 0x01,
}
// 轴体库查询
export enum GlobalFeatureAxisLibrary {
  All = 0x00, // 查询当前支持哪几种轴体
}
// 灯光区域查询
export enum GlobalFeatureLightArea {
  Keyboard = 0x00,
  Decorate1 = 0x01,
  Decorate2 = 0x02,
  Decorate3 = 0x03,
  Decorate4 = 0x04,
  Decorate5 = 0x05,
}

// 灯效库查询
export enum GlobalFeatureLightLibrary {
  Keyboard = 0x01, // 查询当前键盘灯效
  Decorate = 0x02, // 查询装饰灯效
}
// 灯效库查询-键盘灯效
export enum GlobalFeatureKeyboardLightLibrary {
  ripple = 0x01, // 波纹荡漾
  EbbAndFlow = 0x02, // 潮起潮落
  RippleGently = 0x03, // 涟漪轻漾
  RotatingStorm = 0x04, // 旋转风暴
  LuckyRainbow = 0x05, // 幸运彩虹
  ShiningRainbow = 0x06, // 闪耀彩虹
  Shining = 0x07, // 熠熠生辉
  MovingWindow = 0x08, // 移动窗格
  WaveTransformation = 0x09, // 波形变换
  Jump = 0x10, // 跃动不息
  Shift = 0x0a, // 移形换影
  SineCurve = 0x0b, // 正弦曲线
  CloudFlow = 0x0c, // 行云流水
  Blooming = 0x0d, // 百花争艳
  Rainbow = 0x0e, // 斑斓镶嵌
  Rainfall = 0x0f, // 雨落如注
}

// USB模式设置子命令
export enum USBModeSubCommand {
  GetStatus = 0x01, // 获取键盘模式状态
  GetStoredMode = 0x02, // 获取设置的键盘模式状态
  SetMode = 0x03, // 设置键盘模式状态
}

// USB运行模式
export enum USBRunMode {
  USB2_0 = 0x00, // USB2.0
  USB3_0_8K = 0x01, // USB3.0 8K
  USB3_0_16K = 0x02, // USB3.0 16K
  USB3_0_32K = 0x03, // USB3.0 32K
}

// USB驱动安装状态
export enum USBDriverStatus {
  NotInstalled = 0x00, // 未安装16/32K驱动
  Installed = 0x01, // 已安装16/32K驱动
}
