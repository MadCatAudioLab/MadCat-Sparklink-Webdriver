import { VoicePlayControl, VoiceRealTimeControl, VoiceSpaceControl } from '../constants/byte';
import type {
  DoubleColorLightingConfigType,
  HigherKeyModeType,
  LightAreaType,
  LightConfigType,
  LightDirType,
  LightProtocolType,
  LightSwitchType,
} from './index';

export interface IVersion {
  mainVersion: number;
  subVersion: number;
  hardwareVersion: number;
  softwareVersion: number;
}

// 设备功能特性
export interface IDeviceFeature {
  // 键盘轴体类型 (offset - 0x00)
  axisType: {
    mechanical: boolean; // Bit 0: 机械轴
    magnetic: boolean; // Bit 1: 磁轴
    optical: boolean; // Bit 2: 光轴
    inductive: boolean; // Bit 3: 电感轴
    magnetic3D: boolean; // Bit 4: 3D磁轴
  };
  // 连接模式 (offset - 0x01)
  connectionMode: {
    usb: boolean; // Bit 0: USB
    mode2_4G: boolean; // Bit 1: 2.4G
    ble: boolean; // Bit 2: BLE
    usb3: boolean; // Bit 3: USB3.0
  };
  // 基础功能 (offset - 0x02)
  basicFunctions: {
    rgbLighting: boolean; // Bit 0: RGB灯光
    knob: boolean; // Bit 1: 旋钮
  };
  // 扩展功能 (offset - 0x03)
  extendedFunctions: {
    smallScreen: boolean; // Bit 0: 小尺寸屏
    fullScreen: boolean; // Bit 1: 全尺寸屏
    hapticFeedback: boolean; // Bit 2: 模拟触感
    voicePlayback: boolean; // Bit 3: 语音播放
    voiceRecognition: boolean; // Bit 4: 语音识别
    gamepad: boolean; // Bit 5: 模拟手柄
    dotMatrix: boolean; // Bit 6: 点阵屏
  };
}

// 按键布局
export interface IKeyLayout {
  layer: number;
  row: number;
  reserve?: number; // 保留参数
  keycodes?: Uint16Array;
}

// 按键布局样式
export interface IKeyLayoutStyle {
  row: number;
}

// 按键keycode
export interface IKeyCode {
  layer: number;
  row: number;
  col: number;
  keycode?: number;
}

export interface IKeyDefaultKeyLayout {
  fn: number;
  system: number;
  row: number;
}

export interface IPerformance {
  row: number;
  col: number;
}

export interface IPerformanceData {
  mode: number; // 触发方式，见 PerformanceTriggerMode
  normalPress: number; // 普通触发按下行程
  normalRelease: number; // 普通触发释放行程
  rtFirstTouch: number; // RT触发首次触发行程
  rtPress: number; // RT首次触发按下行程
  rtRelease: number; // RT首次触发释放行程
  pressDeadStroke: number; // 按下死区
  releaseDeadStroke: number; // 抬起死区
  axis: number; // 轴体
  calibrate: number; // 校准标志
  // 轴体相关的
  axisV2Id: number;
  axisRangeMax: number;
  axisCoefficient: number;
}

export interface IAxisPerformance extends IPerformance, IPerformanceData {}

export interface IADC {
  row: number;
}

// export interface LightArea {
//   index: number;
//   count: number;
//   rows: number;
//   cols: number;
// }

export interface ILightingParams {
  area: LightAreaType;
  config: LightConfigType;
  data?: LightConfigBase | LightConfigPalette | LightConfigColorCorrection;
  lamp?: 'SingleLighting' | 'DoubleLighting';
}

export interface LightConfigBase {
  open: LightSwitchType; // 灯光开关
  mode: number; // 灯效类型
  luminance: number; // 亮度
  speed: number; // 速度
  direction: LightDirType; // 方向
  selectStaticColor: number; // 静态颜色索引
  // sleep: number; // 休眠时间
}

export interface LightConfigPalette {
  staticColors: Array<{ R: number; G: number; B: number; H: number }>; // 静态颜色
}

export interface LightConfigColorCorrection {
  R: number;
  G: number;
  B: number;
}

export interface DoubleColorLightingColor {
  R: number;
  G: number;
  B: number;
  A: number;
}

export interface DoubleColorLightingBase {
  open: 0 | 1 | 2 | 3;
  mode: number;
  speed: number;
  direction: 0 | 1;
}

export interface DoubleColorLightingQuery {
  area: number;
  config: DoubleColorLightingConfigType;
}

export type DoubleColorLightingParams = { area: number } & (
  | { config: 'Base'; data: DoubleColorLightingBase }
  | { config: 'Palette'; data: { staticColors: DoubleColorLightingColor[] } }
  | { config: 'ColorCorrection'; data: LightConfigColorCorrection }
  | { config: 'Brightness'; data: { luminance: number } }
  | { config: 'ColorIndex'; data: { selectStaticColor: number } }
);

export interface DoubleColorLightingPacket {
  area: number;
  pack: number;
  colors: DoubleColorLightingColor[];
}

export interface ILightingCustomParams {
  area: LightAreaType;
  data: { [key: number]: number[] };
  protocol?: LightProtocolType;
}

export interface LightingCustomParams {
  area: LightAreaType;
  data: Array<
    Array<{
      R: number;
      G: number;
      B: number;
      isCustom: boolean;
    }>
  >;
  protocol?: LightProtocolType;
}

export interface LightingCustomLayoutParams {
  rows?: number;
  cols?: number;
  area?: LightAreaType;
}

export interface LightDecorate1Params {
  rows: number;
  cols: number;
  area: LightAreaType;
}

export interface ILightBrightness {
  level: number;
  maxLevel: number;
  maxValue: number;
}

export interface HigherKeyDKS {
  kcs: number[];
  trps: number[];
  dbs: number[];
}
export interface HigherKeyMPT {
  kcs: number[];
  dbs: number[];
}
export interface HigherKeyMT {
  kcs: number[];
  time: number;
}
export interface HigherKeyTGL {
  kcs: number;
  time: number;
}
export interface HigherKeyEND {
  kcs: number[];
  delay: number;
}
export interface HigherKeySOCD {
  row2: number;
  col2: number;
  kcs: number[];
  delay: number;
  socdMode: number;
}
export interface HigherKeySOCDV2 {
  row2: number;
  col2: number;
  row3: number;
  col3: number;
  kcs: number[];
  delay: number;
  socdMode: number;
}
export interface HigherKeySOCD4 {
  // 不传时按 kcs.length 推断；新请求只发送 2～4，不发送旧驱动兼容值 0。
  count?: number;
  row2: number;
  col2: number;
  row3?: number;
  col3?: number;
  row4?: number;
  col4?: number;
  kcs: number[];
  // 0 后覆盖，1 先按下优先，2 成员序号最小优先，3 中性。
  socdMode: number;
}

export interface HigherKeySOCD4Result {
  row: number;
  col: number;
  // 设置成功回包兼容 0x00 / 0x0f；0xff 表示失败，读取配置为 0x0f。
  mode: number;
  data: HigherKeySOCD4 & { row: number; col: number; count: number };
}
export interface HigherKeyRS {
  row2: number;
  col2: number;
  kcs: number[];
  delay: number;
}
export interface HigherKeyMDS {
  row2: number[];
  col2: number[];
  kcs: number[];
  delay: number;
  len: number;
}
export interface HigherKeyTURBO {
  row2: number;
  col2: number;
  kcs: number;
  delay: number;
}
export interface HigherKeyNONE {
  mode: number;
}

export interface HigherKeyParams {
  row: number;
  col: number;
  mode?: HigherKeyModeType;
  data?:
    | HigherKeyDKS
    | HigherKeyMPT
    | HigherKeyMT
    | HigherKeyTGL
    | HigherKeyEND
    | HigherKeySOCD
    | HigherKeySOCDV2
    | HigherKeySOCD4
    | HigherKeyRS
    | HigherKeyMDS
    | HigherKeyTURBO
    | HigherKeyNONE;
}

export type HigherKeySOCDV2Params = Omit<HigherKeyParams, 'data'> & (HigherKeySOCDV2 | { data: HigherKeySOCDV2 });

export type HigherKeySOCD4Params = Omit<HigherKeyParams, 'data'> & (HigherKeySOCD4 | { data: HigherKeySOCD4 });

export interface MacroAction {
  status: number; // 1按下 0松开
  delay: number; // 延时（最大 32767）
  keyCode: number; // 键码（最大 0xFFFF）
}

export interface IMacroData {
  macroId: number;
  offset: number;
  actions?: MacroAction[];
}

export interface IMacroMode {
  macroId: number;
  mode?: number;
  actNum?: number;
  repNum?: number;
  valid?: number;
}

export interface IFlashParams {
  address: number;
  data: Uint8Array;
  size?: number;
}

export interface VoiceInfo {
  trumpetCount: number;
  samplingDepth: number;
  samplingRate: number;
  maxKeyCount: number;
  currentKeyVoiceCount: number;
  maxVoiceIndex: number;
  playDepth: number;
}

// 启动语音更新参数
export interface IStartVoiceUpdate {
  number: number; // 语音编号
  size: number; // 文件大小
  wavHead: Uint8Array; // WAV文件头信息 (44字节)
}

// 传输语音文件参数
export interface ISendVoiceFile {
  offset: number; // 数据偏移量 (4字节)
  data: Uint8Array; // 语音数据
}

// 停止语音更新参数
export interface IStopVoiceUpdate {
  number: number; // 语音编号
  size: number; // 文件大小
  fileName: string; // 语音文件名 (最大36字节)
}

// 读取语音信息参数
export interface IReadVoiceInfo {
  number: number; // 语音编号
}

// 启动读取语音文件参数
export interface IStartReadVoiceFile {
  number: number; // 语音编号
}

// 读取语音文件参数
export interface IReadVoiceFile {
  offset: number; // 数据索引offset (4字节)
}

// 语音更新响应
export interface IVoiceUpdateResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  number: number; // 语音编号
  size: number; // 文件大小
  fileName?: string; // 语音文件名 (可选，仅stopVoiceUpdate响应包含)
}

// 传输语音文件响应
export interface ISendVoiceFileResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  offset: number; // 数据偏移量
  receivedSize: number; // 已接收数据大小
}

// 读取语音信息响应
export interface IReadVoiceInfoResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  number: number; // 语音编号
  size: number; // 文件大小
  fileName: string; // 语音文件名
}

// 读取语音文件响应
export interface IReadVoiceFileResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  number: number; // 语音编号
  offset: number; // 数据偏移量
  data: Uint8Array; // 语音数据
  isComplete: boolean; // 是否读取完成
}

// 启动读取语音文件响应
export interface IStartReadVoiceFileResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  number: number; // 语音编号
  size: number; // 文件大小
  fileName: string; // 语音文件名
}

// 停止读取语音文件响应
export interface IStopReadVoiceFileResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
}

// 实时播放语音参数
export interface IPlayVoiceRealTime {
  ctl: VoiceRealTimeControl; // 控制类型
  index: number; // 喇叭索引 (1字节)
  data?: Uint8Array; // 语音数据 (60字节，某些控制类型需要)
}

// 播放语音文件参数
export interface IPlayVoice {
  ctl: VoicePlayControl; // 控制类型
  number?: number; // 语音编号 (ctl=Stop/Start 时有效)
  volume?: number; // 音量 (0-100，ctl=Volume 时有效)
}

// 语音空间管理参数
export interface IVoiceSpaceManagement {
  ctl: VoiceSpaceControl; // 控制类型
  number?: number; // 语音编号 (仅当ctl=DeleteVoiceByNumber时需要)
  key?: number; // 键值 (仅当ctl=DeleteKeyMapping时需要)
}

// 写入键值对应语音参数
export interface IWriteKeyVoice {
  keyCode: number; // 键码 (2字节)
  volume: number; // 音量 (0-100，1字节)
  voiceNumber: number; // 语音编号 (1字节)
}

// 读取键值对应语音参数
export interface IReadKeyVoice {
  keyCode: number; // 键码 (2字节)
}

// 根据位置读取键值参数
export interface IReadKeyVoiceByPosition {
  index: number; // 索引值 (0 - key_count之间，2字节)
}

// 语音播放响应
export interface IVoicePlayResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  index?: number; // 喇叭索引 (实时播放时)
  number?: number; // 语音编号 (播放语音文件时)
  isPlaying?: boolean; // 是否正在播放
}

// 语音空间管理响应
export interface IVoiceSpaceManagementResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  totalSpace?: number; // 总空间 (字节)
  usedSpace?: number; // 已使用空间 (字节)
  freeSpace?: number; // 可用空间 (字节)
  voiceCount?: number; // 语音文件数量
}

// 键值语音响应
export interface IKeyVoiceResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  keyCode: number; // 键码
  voiceNumber: number; // 语音编号
  index?: number; // 索引值 (位置查询时)
  volume?: number; // 音量 (位置查询时)
}

// 3D磁轴相关接口

export interface IThreeDParams {
  row: number; // 行序号
  col: number; // 列序号
}

// 3D磁轴性能参数
export interface IThreeDPerformanceData {
  angle1Start: number; // ∠1start
  angle1End: number; // ∠1end
  angle2Start: number; // ∠2start
  angle2End: number; // ∠2end
  angle3Start: number; // ∠3start
  angle3End: number; // ∠3end
  angle4Start: number; // ∠4start
  angle4End: number; // ∠4end
  angle1ZTrigger: number; // ∠1 Z角触发角度
  angle2ZTrigger: number; // ∠2 Z角触发角度
  angle3ZTrigger: number; // ∠3 Z角触发角度
  angle4ZTrigger: number; // ∠4 Z角触发角度
  angle1ZRelease: number; // ∠1 Z角释放角度
  angle2ZRelease: number; // ∠2 Z角释放角度
  angle3ZRelease: number; // ∠3 Z角释放角度
  angle4ZRelease: number; // ∠4 Z角释放角度
  calibrateFlag: number; // 校准标志：0-未校准，1-已校准，2-新校准
}

// 3D磁轴性能参数设置接口
export interface IThreeDPerformance extends IThreeDParams, IThreeDPerformanceData {}

// 3D磁轴数据
export interface IThreeDData {
  row: number; // 行序号
  col: number; // 列序号
  angleZ: number; // ∠Z的角度值
  angleY: number; // ∠Y的角度值
  lzDistance: number; // Lz的行程值
  angleZADC: number; // ∠Z的ADC值
  angleYADC: number; // ∠Y的ADC值
  lzADC: number; // Lz的ADC值
  calibrateFlag: number; // 校准标志：0-未校准，1-已校准，2-新校准
  threeDStatus: number; // 3d磁轴状态，8 4 2 1 四位2进制
}

// 3D磁轴键值设置
export interface IThreeDKeycodes {
  row: number; // 行序号
  col: number; // 列序号
  operation: number; // 操作类型：0x01-获取键值，0x02-设置键值
  keycodes?: {
    keycode1_1: number;
    keycode1_2: number;
    keycode1_3: number;
    keycode1_4: number;
    keycode2_1: number;
    keycode2_2: number;
    keycode2_3: number;
    keycode2_4: number;
    keycode3_1: number;
    keycode3_2: number;
    keycode3_3: number;
    keycode3_4: number;
    keycode4_1: number;
    keycode4_2: number;
    keycode4_3: number;
    keycode4_4: number;
  };
}

// 3D磁轴个数
export interface IThreeDAxisCount {
  row: number; // 行序号
  count: number; // 磁轴个数
}

// 3D磁轴位置
export interface IThreeDAxisPosition {
  row: number; // 行序号
  cols: number[]; // 磁轴位置列序号数组
}

// 写入键值对应语音响应
export interface IWriteKeyVoiceResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
}

// ========== 触感功能相关接口 ==========

// 触感参数信息
export interface IHapticParams {
  drvType: number; // 触感驱动类型 (1字节)
  total: number; // 驱动数量 (1字节)
  samplingRate: number; // 采样率 (2字节)
  f0Pre: number; // 电机频率 (2字节)
  version: number; // 当前波形文件版本号 (2字节)
}

// 触感列表和位置信息
export interface IHapticListAndPosition {
  positions: Array<{
    row: number; // 行坐标 (2字节)
    col: number; // 列坐标 (2字节)
  }>;
}

// 启动波形数据更新参数
export interface IStartHapticUpdate {
  size: number; // 数据大小 (2字节)
}

// 传输波形数据参数
export interface ISendHapticData {
  offset: number; // 数据偏移量 (2字节)
  data: Uint8Array; // 数据载荷 (60字节)
}

// 停止波形数据更新参数
export interface IStopHapticUpdate {
  size: number; // 数据大小 (2字节)
}

// 实时数据震动参数
export interface IHapticRealTime {
  ctl: number; // 控制类型 (1字节) - 0x00:停止, 0x01:开始, 0x02:传输数据直接播放
  index: number; // 触感索引 (1字节)
  data?: Uint8Array; // 数据载荷 (60字节)
}

// 功能设置参数
export interface IHapticFunction {
  play: number; // 播放功能 (1字节)
  index: number; // 触感索引 (1字节)
  time?: number; // 播放时间 (2字节，长震动播放时)
  loop?: number; // 循环次数 (2字节，长震动播放时)
  wave?: number; // 波形索引/组合 (1字节，长震动组合播放时)
  gain?: number; // 增益值 (1字节，长震动组合播放时)
  data?: Uint8Array; // 自定义组合数据 (20字节短震动/40字节长震动)
}

// 触感响应基础接口
export interface IHapticResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
}

// 启动波形数据更新响应
export interface IStartHapticUpdateResponse extends IHapticResponse {
  size: number; // 数据大小
}

// 传输波形数据响应
export interface ISendHapticDataResponse extends IHapticResponse {
  offset: number; // 数据偏移量
}

// 停止波形数据更新响应
export interface IStopHapticUpdateResponse extends IHapticResponse {
  size: number; // 数据大小
}

// 实时数据震动响应
export interface IHapticRealTimeResponse extends IHapticResponse {
  index: number; // 触感索引
}

// 功能设置响应
export type IHapticFunctionResponse = IHapticResponse;

// 触感运行状态查询响应（返回4字节状态位）
export interface IHapticRuntimeStatusResponse {
  status: number[]; // 4字节状态位
}

// 本地触感开关响应（返回修改后的4字节状态位）
export interface IHapticLocalSwitchResponse {
  status: number;
}

// ========== 三模功能相关接口 ==========

// 三模基本信息
export interface IThreeModeBasicInfo {
  mode: number; // 当前模式: 0-usb, 1-2.4g, 2-蓝牙1, 3-蓝牙2, 4-蓝牙3
  charge: number; // 充电状态: 0-未充电, 1-充电中
  battery: number; // 电量百分比: 0~100
}

// 三模休眠时间设置参数
export interface IThreeModeSleepTime {
  shallowSleepTime: number; // 浅度休眠时间 (4字节)
  deepSleepTime: number; // 深度休眠时间 (4字节)
}

// 三模基本信息响应
export interface IThreeModeBasicInfoResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  mode: number; // 当前模式
  charge: number; // 充电状态
  battery: number; // 电量百分比
}

// 三模休眠时间设置响应
export interface IThreeModeSleepTimeResponse {
  shallowSleepTime: number; // 浅度休眠时间
  deepSleepTime: number; // 深度休眠时间
}

// 三模休眠时间获取响应
export interface IThreeModeGetSleepTimeResponse {
  status: number; // 返回状态
  statusText: string; // 状态中文描述
  shallowSleepTime: number; // 浅度休眠时间
  deepSleepTime: number; // 深度休眠时间
}
