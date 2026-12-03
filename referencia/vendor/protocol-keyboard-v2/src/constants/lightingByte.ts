/** 灯光 */
// 0x13 使用独立区域索引，下灯占用区域1，装饰灯从区域2开始。
export enum DoubleColorLightingArea {
  KeyboardUpper = 0x00,
  KeyboardLower = 0x01,
  Decorate1 = 0x02,
  Decorate2 = 0x03,
  Decorate3 = 0x04,
  Decorate4 = 0x05,
  Decorate5 = 0x06,
}

export enum DoubleColorLightingConfig {
  Base = 0x00,
  Palette = 0x01,
  ColorCorrection = 0x02,
  Brightness = 0x03,
  ColorIndex = 0x04,
}

export enum DoubleColorLightingCommand {
  Read = 0x01,
  Write = 0x02,
  Frame = 0x03,
  Custom = 0x04,
  DirectDrive = 0x05,
  Caps = 0x06,
  Enabled = 0x07,
}

export enum DoubleColorLightingOperation {
  Write = 0x00,
  Read = 0x01,
}

export const DOUBLE_COLOR_LIGHTING_PALETTE_SIZE = 8;
export const DOUBLE_COLOR_LIGHTING_PACKET_SIZE = 15;
export const DOUBLE_COLOR_LIGHTING_COLOR_BYTES = 4;
export const DOUBLE_COLOR_LIGHTING_VALUE_MAX = 100;

export enum LightArea {
  Keyboard = 0x00, // 主键盘灯
  Decorate1 = 0x01, // 装饰灯1
  Decorate2 = 0x02, // 装饰灯2
  Decorate3 = 0x03, // 装饰灯3
  Decorate4 = 0x04, // 装饰灯4
  Decorate5 = 0x05, // 装饰灯5
}

export interface Area {
  index: number;
  count: number;
  rows: number;
  cols: number;
}

export enum LightConfig {
  Base = 0x00, // 基础设置
  Palette = 0x01, // 调色盘
  ColorCorrection = 0x02, // 色偏调整
}

// 灯光开关
export enum LightSwitch {
  Close = 0x00,
  OpenDown = 0x01,
  OpenUp = 0x02,
  Open = 0x03,
}

// 灯效类型
export enum LightType {
  Static = 0x00,
  Dynamic = 0x01,
  Custom = 0x02,
}

export enum LightBrightness {
  Brightness1 = 0x00,
  Brightness2 = 0x01,
  Brightness3 = 0x02,
  Brightness4 = 0x03,
}

// 速度等级
export enum LightSpeed {
  Speed1 = 0x00,
  Speed2 = 0x01,
  Speed3 = 0x02,
  Speed4 = 0x03,
  Speed5 = 0x04,
}

// 动态灯效方向
export enum LightDir {
  Forward = 0x00,
  Backward = 0x01,
}

// 休眠时间
export enum LightSleep {
  Default = 0x00, // 默认永久
  Min1 = 0x01, // 1分钟
  Min2 = 0x02, // 2分钟
  Min3 = 0x03, // 3分钟
  Min5 = 0x05, // 5分钟
  Min10 = 0x0a, // 10分钟
  Min15 = 0x0f, // 15分钟
  Min20 = 0x14, // 20分钟
  Min25 = 0x19, // 25分钟
  Min30 = 0x1e, // 30分钟
  Min45 = 0x2d, // 45分钟
  Min60 = 0x3c, // 60分钟
  Min120 = 0x78, // 120分钟
}

export enum LightDynamicMode {
  Ripple = 0x01, // 波纹荡漾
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
