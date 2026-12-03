export * from './globalByte';
export * from './lightingByte';

// 设备类型
export enum DeviceType {
  Keyboard = 0x01,
  Mouse = 0x02,
  Gamepad = 0x03,
  Headset = 0x04,
}

// 键盘子类型
export enum KeyboardSubType {
  MagneticAxisWired = 0x00, // 磁轴键盘-有线
  MagneticAxisTripleMode = 0x01, // 磁轴键盘-三模
  MagneticAxisWiredWithScreen = 0x02, // 磁轴键盘-有线-带屏
  MechanicalAxisWired = 0x03, // 机械轴键盘-有线
  MechanicalAxisTripleMode = 0x04, // 机械轴键盘-三模
  MechanicalAxisWiredWithScreen = 0x05, // 机械轴键盘-有线-带屏
  OpticalAxisWired = 0x06, // 光轴键盘-有线
  OpticalAxisTripleMode = 0x07, // 光轴键盘-三模
  OpticalAxisWiredWithScreen = 0x08, // 光轴键盘-有线-带屏
  InductiveAxisWired = 0x09, // 电感轴键盘-有线
  InductiveAxisTripleMode = 0x0a, // 电感轴键盘-三模
  InductiveAxisWiredWithScreen = 0x0b, // 电感轴键盘-有线-带屏
  MagneticAxisWiredFullScreen = 0x0c, // 磁轴键盘-有线-全面屏
  MagneticAxisWiredVibration = 0x0d, // 磁轴键盘-有线-震动
  MagneticAxisWiredVoice = 0x0e, // 磁轴键盘-有线-语音
  MagneticAxisWiredVibrationVoice = 0x0f, // 磁轴键盘-有线-震动-语音
  MagneticAxisWiredGamepad = 0x10, // 磁轴键盘-有线-手柄
}
// 协议类型
export enum Protocol {
  Device = 0x01, // 设备识别
  Global = 0x02, // 全局功能
  LayoutAndKey = 0x03, // 布局与键位
  Performance = 0x04, // 性能设置
  Lighting = 0x05, // 灯光设置
  HigherKey = 0x06, // 高级键设置
  Macro = 0x07, // 宏设置
  FirmwareUpgrade = 0x08, // 固件升级
  Displayer = 0x0c, // 屏幕
  CustomCommand = 0x0a, // 自定义
  Voice = 0x0e, // 语音设置
  Touch = 0x0f, // 触感设置
  ThreeMode = 0x0d, // 三模功能设置
  Handle = 0x10, // 手柄模式
  ThreeD = 0x11, // 3D磁轴设置
  DoubleColorLighting = 0x13, // 双灯异色设置
}

// 设备识别协议
export enum DeviceSetting {
  Protocol = 0x01, // 协议版本
  DeviceInfo = 0x02, // 设备信息读取
  DeviceFeature = 0x03, // 设备功能特性
}

export enum HandleProtocol {
  Read = 0x01, // 读取键盘模式  0：普通键盘  1：xbox  2: 普通手柄
  Setting = 0x02, // 设置键盘模式
}

export enum CompatibilityProtocol {
  Compatibility = 0x01, // 兼容模式
}

export enum HandleSetting {
  Open = 0x01,
  Close = 0x00,
}

// 灯光协议
export enum LightProtocol {
  ReadBack = 0x03, // 灯效回读
  Custom = 0x04, // 自定义灯光
  DirectDrive = 0x05, // 直接驱动
  Caps = 0x06, // Caps 大写灯 RGB
}

// 读写
export enum RW {
  Read = 0x01,
  Write = 0x02,
}

// 查询所有配置、读和写
export enum CRW {
  ReadList = 0x00, //
  Read = 0x01,
  Write = 0x02,
}

export enum PerformanceType {
  GetPerformance = 0x01,
  SetPerformance = 0x02,
  AxisData = 0x03,
}

export enum PerformanceTriggerMode {
  Normal = 0x00,
  RT = 0x01,
  IntervalRT = 0x02, // 区间 RT 触发（关闭连续快速触发）
}

export enum AxisDataType {
  ADC = 0x00,
  Route = 0x01,
  Calibrate = 0x02,
  KeyStatus = 0x03,
}

export enum KeyLayout {
  GetKeyLayout = 0x01,
  SetKeyLayout = 0x02,
  GetKeyCode = 0x03,
  SetKeyCode = 0x04,
  GetKeyLayoutStyle = 0x05,
  GetKeyLayoutDefault = 0x06, // 默认键盘code
}

export enum Layout {
  Layout104 = 0x00, // 104键位
  Layout87 = 0x01, // 87键位
  Layout99 = 0x02, // 99键位
  Layout68 = 0x03, // 68键位
  Layout75 = 0x04, // 75键位
  Layout84 = 0x05, // 84键位
}

export enum ReportRate {
  R8KHz = 0x00,
  R4KHz = 0x01,
  R1KHz = 0x03,
  R500Hz = 0x04,
  R250Hz = 0x05,
  R125Hz = 0x06,
}

export enum ConfigSwitchSetting {
  Config1 = 0x00,
  Config2 = 0x01,
  Config3 = 0x02,
  Config4 = 0x03,
}

export enum SwitchSetting {
  Open = 0x00,
  Close = 0x01,
}

export enum AxisLibrary {
  Query = 0x01, // 查询当前支持哪几种轴体
  QueryCurrent = 0x02, // 查询当前轴体
}

// 宏
export enum MacroSetting {
  GetMacroMode = 0x01,
  SetMacroMode = 0x02,
  GetMacro = 0x03,
  SetMacro = 0x04,
}

export enum HigherKeyMode {
  NONE = 0x00,
  DKS = 0x01,
  MPT = 0x02,
  MT = 0x03,
  TGL = 0x04,
  END = 0x05,
  SOCD = 0x06,
  RS = 0x07,
  MDS = 0x08,
  TURBO = 0x09,
  SOCDV2 = 0x0a,
  SOCD4 = 0x0f,
}

export enum HigherKeySOCDMode {
  Cover = 0x00,
  PriorityA = 0x01,
  PriorityB = 0x02,
  Neutral = 0x03,
}

export enum HigherKeySOCD4Mode {
  Cover = 0x00,
  FirstPressPriority = 0x01,
  LowestIndexPriority = 0x02,
  Neutral = 0x03,
}

export enum FirmwareUpgradeMode {
  AppToBoot = 0x01,
  Flash = 0x02,
  ValiDate = 0x03,
  BootToApp = 0x04,
}

export enum DisplayerMode {
  Info = 0x01, // 屏幕信息读取
  ImageResources = 0x02, // 屏幕图片资源更新
  UpgradeFlash = 0x03, // 屏幕外挂Flash
  GIF = 0x04, // 屏幕GIF动画更新
  bootAnimation = 0x05, // 屏幕开机动图设置
}

export enum DisplayerType {
  Screen1_47Inch = 0x00, // 1.47英寸，320x172
  Screen1_14Inch = 0x01, // 1.14英寸，240x135
  Screen2_01Inch = 0x02, // 2.01英寸，296x240
  Screen1_12Inch = 0x03, // 1.12英寸，160x50
}

export const DisplayerScreenSize = {
  [DisplayerType.Screen1_47Inch]: { width: 320, height: 172 },
  [DisplayerType.Screen1_14Inch]: { width: 240, height: 135 },
  [DisplayerType.Screen2_01Inch]: { width: 296, height: 240 },
  [DisplayerType.Screen1_12Inch]: { width: 160, height: 50 },
} as const;

export enum BlackoutMode {
  Mid = 0x01,
  Open = 0xff, // 开启
  Close = 0x00, // 关闭
}
// export enum KeyLayoutStyle {
//   NONE = 0x00,
//   ONE = 0x01,
//   ONE_POINT_TWO_FIVE = 0x02,
//   ONE_POINT_FIVE = 0x03,
//   ONE_POINT_SEVEN_FIVE = 0x04,
//   TWO = 0x05,
//   TWO_POINT_TWO_FIVE = 0x06,
//   TWO_POINT_FIVE = 0x07,
//   TWO_POINT_SEVEN_FIVE = 0x08,
//   SIX_POINT_TWO_FIVE = 0x09,
//   TWO_ONE = 0x0a,
// }

// 语音协议命令
export enum VoiceType {
  GetVoiceParams = 0x01, // 语音参数读取
  GetTrumpetListAndPosition = 0x02, // 获取喇叭列表和位置信息
  StartVoiceUpdate = 0x03, // 启动语音更新
  SendVoiceFile = 0x04, // 传输语音文件
  StopVoiceUpdate = 0x05, // 停止语音更新
  ReadVoiceInfo = 0x06, // 读取语音信息
  StartReadVoiceFile = 0x07, // 启动读取语音文件
  ReadVoiceFile = 0x08, // 读取语音文件
  StopReadVoiceFile = 0x09, // 停止读取语音文件
  PlayVoiceRealTime = 0x0a, // 实时播放语音
  PlayVoice = 0x0b, // 播放语音文件
  VoiceSpaceManagement = 0x0c, // 语音空间管理
  WriteKeyVoice = 0x0d, // 写入键值对应语音
  ReadKeyVoice = 0x0e, // 读取键值对应语音
  ReadKeyVoiceByPosition = 0x0f, // 读取键值对应语音
}

// 语音播放控制类型
export enum VoicePlayControl {
  Stop = 0x00, // 停止播放
  Start = 0x01, // 开始播放
  Volume = 0x02, // 设置音量
}

// 实时播放语音控制类型
export enum VoiceRealTimeControl {
  Stop = 0x00, // 停止实时播放
  Start = 0x01, // 启动实时播放
  TransmitDirect = 0x02, // 传输语音数据，直接播放
  TransmitADPCM = 0x03, // 传输语音数据，ADPCM压缩数据
  RestartDirect = 0x04, // 重新启动播放，直接播放
  RestartADPCM = 0x05, // 重新启动播放，ADPCM压缩数据
}

// 语音空间管理控制类型
export enum VoiceSpaceControl {
  DeleteAllVoice = 0x01, // 删除全部语音
  DeleteAllKeyMapping = 0x02, // 删除全部按键对应关系
  DeleteKeyMapping = 0x03, // 按照键值删除对应关系
  DeleteVoiceByNumber = 0x04, // 按照语音编号删除语音
  Defragment = 0x05, // 整理空间碎片
}

// 语音更新状态
export enum VoiceUpdateStatus {
  Success = 0x00, // 成功
  UpdatingVoiceData = 0x01, // 更新语音数据中
  RealTimePlaying = 0x02, // 实时播放中
  BufferAlmostFull = 0x03, // 数据buf快满，放缓传输
  BufferAlmostEmpty = 0x04, // 数据buf快空，加快传输
  BufferFull = 0x05, // 数据buf已满，当前数据无法写入
  PeripheralFault = 0xff, // 外设故障，无法进行数据传输
  IndexNotFound = 0xfe, // 无法找到对应的索引
  ParameterError = 0xfd, // 参数错误
  ChecksumError = 0xfc, // 数据校验错误
  CommandRejected = 0xfb, // 指令被拒绝
  InsufficientSpace = 0xfa, // 空间不足
  TidySpace = 0xf9, // 空间不足，需整理空间
}

// 三模功能设置协议
export enum ThreeModeSetting {
  GetBasicInfo = 0x01, // 查询基本信息
  SetSleepTime = 0x02, // 设置休眠时间
  GetSleepTime = 0x03, // 获取休眠时间
}

// 三模模式类型
export enum ThreeModeType {
  USB = 0x00, // USB模式
  Mode2_4G = 0x01, // 2.4G模式
  Bluetooth1 = 0x02, // 蓝牙1
  Bluetooth2 = 0x03, // 蓝牙2
  Bluetooth3 = 0x04, // 蓝牙3
}

// 3D磁轴协议
export enum ThreeDProtocol {
  GetPerformance = 0x01, // 获取3D磁轴性能参数
  SetPerformance = 0x02, // 设置3D磁轴性能参数
  CalibrateSetting = 0x03, // 校准设置
  GetThreeDData = 0x04, // 获取3D磁轴数据
  KeycodesSetting = 0x05, // Keycodes设置
  GetAxisCount = 0x06, // 获取3D磁轴个数和位置
}

// 校准设置
export enum CalibrateSetting {
  Close = 0x00, // 关闭校准
  Open = 0x01, // 开启校准
}

// Keycodes操作
export enum KeycodesOperation {
  GetKeycode = 0x01, // 获取键值
  SetKeycode = 0x02, // 设置键值
}

// 充电状态类型
export enum ChargeStatusType {
  NotCharging = 0x00, // 未充电
  Charging = 0x01, // 充电中
}

// 公共预留值
export const RESERVE_VALUE = 0xff; // 预留字段，固定值 0xFF

// 键盘颜色命令 (UserDefined 0x0a 的子命令)
export const KeyboardColor = 0x01;

// 键盘颜色子命令
export enum KeyboardColorSubCommand {
  Read = 0x01, // 读取键盘颜色
  Write = 0x02, // 写入键盘颜色
}
