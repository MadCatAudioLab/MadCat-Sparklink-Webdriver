// 灯光开关的解包
import {
  DOUBLE_COLOR_LIGHTING_COLOR_BYTES,
  DOUBLE_COLOR_LIGHTING_PACKET_SIZE,
  DOUBLE_COLOR_LIGHTING_PALETTE_SIZE,
  DOUBLE_COLOR_LIGHTING_VALUE_MAX,
  DoubleColorLightingCommand,
  DoubleColorLightingConfig,
  DoubleColorLightingOperation,
  LightArea,
  LightDir,
  LightSwitch,
  Protocol,
} from '../constants/byte';
import {
  DoubleColorLightingColor,
  DoubleColorLightingPacket,
  DoubleColorLightingParams,
  LightConfigColorCorrection,
  LightConfigPalette,
  LightDirType,
  LightingCustomParamsType,
  LightSwitchType,
  REPORT_DATA_TYPE,
} from '../types/index';
import { checkedByte, getKeyByValue } from '../utils/index';

const lightingSwitchRecData = (data: number): LightSwitchType => {
  const open = getKeyByValue(LightSwitch, data);
  return open;
};

// 灯效类型的解包
const lightingModeRecData = (data: number): number => {
  const type = data;
  return type;
};

// 灯光亮度
const lightingBrightnessRecData = (data: number) => {
  const level = data; // 亮度
  return level;
};

// 灯光速度
const lightingSpeedRecData = (data: number) => {
  const speed = data;
  return speed;
};

// 动态灯光的方向
const lightingDirectionRecData = (data: number): LightDirType => {
  const direction = getKeyByValue(LightDir, data);
  return direction;
};

// 灯光的休眠时间
// const lightingSleepRecData = (data: number): string => {
//   const sleep = getKeyByValue(LightSleep, data);
//   return sleep;
// };

// 灯光基础设置
export const lightingBaseDataRecData = (data: REPORT_DATA_TYPE, lamp: LightingCustomParamsType = 'SingleLighting') => {
  // const open = lightingSwitchRecData(data[4]);
  // const open = data[4] === 0 ? 'Close' : 'OpenUp';
  // 因为主键盘区域是双灯位的，所以需要判断是单灯位还是双灯位
  const [, , areaValue] = data;
  const isKeyboard = areaValue === 0;

  let open: LightSwitchType = 'Open';
  // 单灯位的话，就不需要判断了，直接返回
  const lightingState = lightingSwitchRecData(data[4]);
  if (lamp === 'DoubleLighting' && isKeyboard) {
    open = lightingState === undefined ? 'Open' : lightingState;
  } else {
    open = data[4] === 0 ? 'Close' : 'Open';
  }
  const area = getKeyByValue(LightArea, areaValue);
  const mode = lightingModeRecData(data[5]);
  const luminance = lightingBrightnessRecData(data[6]);
  const speed = lightingSpeedRecData(data[7]);
  const direction = lightingDirectionRecData(data[8]);
  const selectStaticColor = data[9];

  const result = { area, open, mode, luminance, speed, direction, selectStaticColor };
  return result;
};

// 灯光调色盘
export const lightingPaletteRecData = (data: REPORT_DATA_TYPE): LightConfigPalette => {
  const colors: { H: number; R: number; G: number; B: number }[] = [];
  for (let i = 0; i < 8; i++) {
    const B = data[4 + i * 4];
    const G = data[5 + i * 4];
    const R = data[6 + i * 4];
    const H = data[7 + i * 4];
    colors.push({ R, G, B, H });
  }
  return { staticColors: colors };
};

// 灯光色偏调整
export const lightingColorCorrectionRecData = (data: REPORT_DATA_TYPE): LightConfigColorCorrection => {
  const R = data[4];
  const G = data[5];
  const B = data[6];
  return { R, G, B };
};

//  自定义灯光
export const lightingCustomRecData = (data: REPORT_DATA_TYPE) => {
  const u8Data = data.slice(4);
  const value = [];
  for (let i = 0; i < u8Data.length; i++) {
    const B = u8Data[i];
    const G = u8Data[i + 1];
    const R = u8Data[i + 2];
    const isCustom = u8Data[i + 3] === 255;
    const custom = { R, G, B, isCustom };
    value.push(custom);
    i += 3;
  }
  return value;
};

const validateDoubleColorLightingResponse = (
  data: REPORT_DATA_TYPE,
  commands: DoubleColorLightingCommand[],
  length: number,
  request?: Uint8Array,
  echoLength: number = length,
) => {
  if (data.length < length || data[0] !== Protocol.DoubleColorLighting || !commands.includes(data[1])) {
    throw new Error('Invalid double color lighting response');
  }
  for (let index = 0; index < length; index++) {
    checkedByte(data[index], `response[${index}]`);
  }
  if (
    request &&
    (request.length < echoLength ||
      !Array.from(request.slice(0, echoLength)).every((byte, index) => byte === data[index]))
  ) {
    throw new Error('Double color lighting response does not match request');
  }
};

const doubleColorLightingColorData = (data: REPORT_DATA_TYPE, offset: number): DoubleColorLightingColor => {
  return { R: data[offset + 2], G: data[offset + 1], B: data[offset], A: data[offset + 3] };
};

export const doubleColorLightingRecData = (data: REPORT_DATA_TYPE, request?: Uint8Array): DoubleColorLightingParams => {
  const commands = [DoubleColorLightingCommand.Read, DoubleColorLightingCommand.Write];
  validateDoubleColorLightingResponse(data, commands, 4, request, 4);
  const area = data[2];
  const validatePayload = (length: number) => {
    const echoLength = request?.[1] === DoubleColorLightingCommand.Write ? length : 4;
    validateDoubleColorLightingResponse(data, commands, length, request, echoLength);
  };
  switch (data[3]) {
    case DoubleColorLightingConfig.Base: {
      validatePayload(8);
      const open = data[4];
      const direction = data[7];
      if (
        open !== LightSwitch.Close &&
        open !== LightSwitch.OpenDown &&
        open !== LightSwitch.OpenUp &&
        open !== LightSwitch.Open
      ) {
        throw new Error('Invalid lighting open value');
      }
      if (direction !== LightDir.Forward && direction !== LightDir.Backward)
        throw new Error('Invalid lighting direction');
      return {
        area,
        config: 'Base',
        data: { open, mode: data[5], speed: checkedByte(data[6], 'speed', DOUBLE_COLOR_LIGHTING_VALUE_MAX), direction },
      };
    }
    case DoubleColorLightingConfig.Palette:
      validatePayload(4 + DOUBLE_COLOR_LIGHTING_PALETTE_SIZE * DOUBLE_COLOR_LIGHTING_COLOR_BYTES);
      return {
        area,
        config: 'Palette',
        data: {
          staticColors: Array.from({ length: DOUBLE_COLOR_LIGHTING_PALETTE_SIZE }, (_, index) =>
            doubleColorLightingColorData(data, 4 + index * DOUBLE_COLOR_LIGHTING_COLOR_BYTES),
          ),
        },
      };
    case DoubleColorLightingConfig.ColorCorrection:
      validatePayload(7);
      return {
        area,
        config: 'ColorCorrection',
        data: {
          R: checkedByte(data[4], 'R', DOUBLE_COLOR_LIGHTING_VALUE_MAX),
          G: checkedByte(data[5], 'G', DOUBLE_COLOR_LIGHTING_VALUE_MAX),
          B: checkedByte(data[6], 'B', DOUBLE_COLOR_LIGHTING_VALUE_MAX),
        },
      };
    case DoubleColorLightingConfig.Brightness:
      validatePayload(5);
      return {
        area,
        config: 'Brightness',
        data: { luminance: checkedByte(data[4], 'luminance', DOUBLE_COLOR_LIGHTING_VALUE_MAX) },
      };
    case DoubleColorLightingConfig.ColorIndex:
      validatePayload(5);
      return { area, config: 'ColorIndex', data: { selectStaticColor: data[4] } };
    default:
      throw new Error('Unknown double color lighting config');
  }
};

export const doubleColorLightingFrameRecData = (
  data: REPORT_DATA_TYPE,
  request?: Uint8Array,
): DoubleColorLightingPacket => {
  const commands = [
    DoubleColorLightingCommand.Frame,
    DoubleColorLightingCommand.Custom,
    DoubleColorLightingCommand.DirectDrive,
  ];
  const length = 4 + DOUBLE_COLOR_LIGHTING_PACKET_SIZE * DOUBLE_COLOR_LIGHTING_COLOR_BYTES;
  const echoLength = request?.[1] === DoubleColorLightingCommand.Frame ? 4 : length;
  validateDoubleColorLightingResponse(data, commands, length, request, echoLength);
  return {
    area: data[2],
    pack: data[3],
    colors: Array.from({ length: DOUBLE_COLOR_LIGHTING_PACKET_SIZE }, (_, index) =>
      doubleColorLightingColorData(data, 4 + index * DOUBLE_COLOR_LIGHTING_COLOR_BYTES),
    ),
  };
};

export const doubleColorLightingCapsRecData = (
  data: REPORT_DATA_TYPE,
  request?: Uint8Array,
): DoubleColorLightingColor => {
  validateDoubleColorLightingResponse(data, [DoubleColorLightingCommand.Caps], 6, request);
  return doubleColorLightingColorData(data, 2);
};

export const doubleColorLightingEnabledRecData = (data: REPORT_DATA_TYPE, request?: Uint8Array): boolean => {
  const echoLength = request?.[2] === DoubleColorLightingOperation.Read ? 3 : 4;
  validateDoubleColorLightingResponse(data, [DoubleColorLightingCommand.Enabled], 4, request, echoLength);
  if (data[2] !== DoubleColorLightingOperation.Read && data[2] !== DoubleColorLightingOperation.Write) {
    throw new Error('Invalid double color lighting operation');
  }
  if (data[3] !== 0 && data[3] !== 1) throw new Error('Invalid double color lighting enabled value');
  return data[3] === 1;
};
