import {
  DOUBLE_COLOR_LIGHTING_PACKET_SIZE,
  DOUBLE_COLOR_LIGHTING_PALETTE_SIZE,
  DOUBLE_COLOR_LIGHTING_VALUE_MAX,
  DoubleColorLightingCommand,
  DoubleColorLightingConfig,
  DoubleColorLightingOperation,
  LightArea,
  LightConfig,
  LightDir,
  LightProtocol,
  LightSwitch,
  Protocol,
  RW,
} from '../constants/byte';
import {
  DoubleColorLightingColor,
  DoubleColorLightingPacket,
  DoubleColorLightingParams,
  DoubleColorLightingQuery,
  ILightingParams,
  LightAreaType,
  LightConfigBase,
  LightConfigColorCorrection,
  LightConfigPalette,
  LightDirType,
  LightingCustomParams,
  LightingCustomParamsType,
  LightingDirectDriveDataType,
  LightProtocolType,
  LightSwitchType,
  RWType,
} from '../types/index';
import { checkedByte } from '../utils/index';

const { Lighting } = Protocol;

const presetPack = (rwType: RWType, params: ILightingParams) => {
  const { area, config } = params;
  const areaValue = LightArea[area];
  const configValue = LightConfig[config];
  const rwValue = RW[rwType];
  return [Lighting, rwValue, areaValue, configValue];
};

const presetCustomPack = (params: { protocol: LightProtocolType; area: LightAreaType }) => {
  const { protocol, area } = params;
  const protocolValue = LightProtocol[protocol];
  const areaValue = LightArea[area];
  return [Lighting, protocolValue, areaValue];
};

// 写个枚举 上下灯位 字符串

const switchPack = (switchValue: LightSwitchType, area: LightAreaType, lamp: LightingCustomParamsType): number => {
  // 判断是键盘区域还是灯条区域
  if (area === 'Keyboard') {
    // 判断是单灯位还是双灯位
    if (lamp === 'SingleLighting') {
      if (switchValue === 'Close') {
        return 0;
      }
      if (switchValue === 'Open') {
        return 1;
      }
    }
    if (lamp === 'DoubleLighting') {
      return LightSwitch[switchValue];
    }
  }
  // 剩下就是灯条区域
  if (switchValue === 'Close') {
    return 0;
  }
  if (switchValue === 'Open') {
    return 1;
  }
};

const modePack = (modeValue: number): number => {
  return modeValue;
};

const luminancePack = (luminanceValue: number): number => {
  return luminanceValue;
};

const speedPack = (speedValue: number): number => {
  return speedValue;
};

const directionPack = (directionValue: LightDirType): number => {
  return LightDir[directionValue];
};
// const sleepPack = (sleepValue: number): number => {
//   const lightingSleep = sleepValue;
//   return lightingSleep;
// };

const basePack = (params: ILightingParams) => {
  const baseData = params.data as LightConfigBase;
  const switchValue = switchPack(baseData.open, params.area, params.lamp);
  const modeValue = modePack(baseData.mode);
  const luminanceValue = luminancePack(baseData.luminance);
  const speedValue = speedPack(baseData.speed);
  const directionValue = directionPack(baseData.direction);
  const selectStaticColorValue = baseData.selectStaticColor;
  return [switchValue, modeValue, luminanceValue, speedValue, directionValue, selectStaticColorValue];
};

const palettePack = (params: ILightingParams) => {
  const paletteData = params.data as LightConfigPalette;
  const { staticColors } = paletteData;
  const pack = [];
  for (let i = 0; i < staticColors.length; i++) {
    const { R, G, B, H } = staticColors[i];
    pack.push(B, G, R, H);
  }
  return pack;
};

const colorCorrectionPack = (params: ILightingParams) => {
  const colorCorrectionData = params.data as LightConfigColorCorrection;
  const { R, G, B } = colorCorrectionData;
  return [R, G, B];
};

const customPack = (params: LightingCustomParams, index: number, packLength: number = 15) => {
  const { data } = params;
  const result = data.flat().slice(packLength * index, packLength * index + packLength);
  const pack: number[] = [index];
  for (const key in result) {
    const value = result[key];
    pack.push(...[value.B - 0, value.G - 0, value.R - 0, value.isCustom ? 255 : 0]);
  }
  return pack;
};

const directDriveDataPack = (data: LightingDirectDriveDataType, index: number) => {
  const pack: number[] = [index];
  for (const key in data) {
    const value = data[key];
    pack.push(...[value.B - 0, value.G - 0, value.R - 0, value.isCustom ? 255 : 0]);
  }
  return pack;
};

export const lightingBaseDataPack = (rw: RWType, params: ILightingParams) => {
  const pack = presetPack(rw, params);
  if (rw === 'Write') {
    return [...pack, ...basePack(params)];
  }
  return pack;
};

export const lightingPaletteDataPack = (rw: RWType, params: ILightingParams) => {
  const pack = presetPack(rw, params);
  if (rw === 'Write') {
    return [...pack, ...palettePack(params)];
  }
  return pack;
};

export const lightingColorCorrectionDataPack = (rw: RWType, params: ILightingParams) => {
  const pack = presetPack(rw, params);
  if (rw === 'Write') {
    return [...pack, ...colorCorrectionPack(params)];
  }
  return pack;
};

export const lightingCustomDataPack = (params: LightingCustomParams, index: number) => {
  const { area, protocol } = params;
  const pack = presetCustomPack({ protocol, area });
  return [...pack, ...customPack(params, index)];
};

// 灯光直驱
export const lightingDirectDriveDataPack = (area: LightAreaType, data: LightingDirectDriveDataType, index: number) => {
  const pack = presetCustomPack({ protocol: 'DirectDrive', area });
  return [...pack, ...directDriveDataPack(data, index)];
};

export const getPresetCustomPack = (area: LightAreaType, packIdx: number) => {
  const { ReadBack } = LightProtocol;
  const areaValue = LightArea[area];
  return [Lighting, ReadBack, areaValue, packIdx];
};

// Caps 灯 RGB 打包
const capsRgbPack = (rgb: { R: number; G: number; B: number }) => {
  const { R, G, B } = rgb;
  return [B, G, R]; // BGR 格式
};

// 设置 Caps 灯 RGB
export const lightingCapsDataPack = (rgb: { R: number; G: number; B: number }) => {
  const { Caps } = LightProtocol;
  const pack = [Lighting, Caps];
  return [...pack, ...capsRgbPack(rgb)];
};

const doubleColorLightingColorPack = (color: DoubleColorLightingColor): number[] => {
  return [checkedByte(color.B, 'B'), checkedByte(color.G, 'G'), checkedByte(color.R, 'R'), checkedByte(color.A, 'A')];
};

export const doubleColorLightingQueryPack = (params: DoubleColorLightingQuery): number[] => {
  const config = DoubleColorLightingConfig[params.config];
  if (typeof config !== 'number') throw new RangeError('Unknown double color lighting config');
  return [Protocol.DoubleColorLighting, DoubleColorLightingCommand.Read, checkedByte(params.area, 'area'), config];
};

const doubleColorLightingPayloadPack = (params: DoubleColorLightingParams): number[] => {
  switch (params.config) {
    case 'Base':
      return [
        checkedByte(params.data.open, 'open', LightSwitch.Open),
        checkedByte(params.data.mode, 'mode'),
        checkedByte(params.data.speed, 'speed', DOUBLE_COLOR_LIGHTING_VALUE_MAX),
        checkedByte(params.data.direction, 'direction', LightDir.Backward),
      ];
    case 'Palette':
      if (params.data.staticColors.length !== DOUBLE_COLOR_LIGHTING_PALETTE_SIZE) {
        throw new RangeError(`staticColors must contain ${DOUBLE_COLOR_LIGHTING_PALETTE_SIZE} colors`);
      }
      return Array.from(params.data.staticColors).flatMap(doubleColorLightingColorPack);
    case 'ColorCorrection':
      return [
        checkedByte(params.data.R, 'R', DOUBLE_COLOR_LIGHTING_VALUE_MAX),
        checkedByte(params.data.G, 'G', DOUBLE_COLOR_LIGHTING_VALUE_MAX),
        checkedByte(params.data.B, 'B', DOUBLE_COLOR_LIGHTING_VALUE_MAX),
      ];
    case 'Brightness':
      return [checkedByte(params.data.luminance, 'luminance', DOUBLE_COLOR_LIGHTING_VALUE_MAX)];
    case 'ColorIndex':
      return [checkedByte(params.data.selectStaticColor, 'selectStaticColor')];
    default:
      throw new RangeError('Unknown double color lighting config');
  }
};

export const doubleColorLightingWritePack = (params: DoubleColorLightingParams): number[] => {
  const pack = doubleColorLightingQueryPack(params);
  pack[1] = DoubleColorLightingCommand.Write;
  return [...pack, ...doubleColorLightingPayloadPack(params)];
};

export const doubleColorLightingFrameReadPack = (area: number, pack: number): number[] => {
  return [
    Protocol.DoubleColorLighting,
    DoubleColorLightingCommand.Frame,
    checkedByte(area, 'area'),
    checkedByte(pack, 'pack'),
  ];
};

export const doubleColorLightingFrameWritePack = (
  params: DoubleColorLightingPacket,
  command: DoubleColorLightingCommand.Custom | DoubleColorLightingCommand.DirectDrive,
): number[] => {
  if (params.colors.length < 1 || params.colors.length > DOUBLE_COLOR_LIGHTING_PACKET_SIZE) {
    throw new RangeError(`colors must contain between 1 and ${DOUBLE_COLOR_LIGHTING_PACKET_SIZE} colors`);
  }
  const pack = doubleColorLightingFrameReadPack(params.area, params.pack);
  pack[1] = command;
  // createProtocol 将末包未提供的像素补成透明BGRA，保留有效黑色和原始A。
  return [...pack, ...Array.from(params.colors).flatMap(doubleColorLightingColorPack)];
};

export const doubleColorLightingCapsPack = (color: DoubleColorLightingColor): number[] => {
  return [Protocol.DoubleColorLighting, DoubleColorLightingCommand.Caps, ...doubleColorLightingColorPack(color)];
};

export const doubleColorLightingEnabledReadPack = (): number[] => {
  return [Protocol.DoubleColorLighting, DoubleColorLightingCommand.Enabled, DoubleColorLightingOperation.Read];
};

export const doubleColorLightingEnabledWritePack = (enabled: boolean): number[] => {
  if (typeof enabled !== 'boolean') throw new TypeError('enabled must be boolean');
  return [
    Protocol.DoubleColorLighting,
    DoubleColorLightingCommand.Enabled,
    DoubleColorLightingOperation.Write,
    Number(enabled),
  ];
};
