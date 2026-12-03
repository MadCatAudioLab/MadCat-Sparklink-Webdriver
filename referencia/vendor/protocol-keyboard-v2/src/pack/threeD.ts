import { CalibrateSetting, KeycodesOperation, Protocol, ThreeDProtocol } from '../constants/byte';
import { IThreeDKeycodes, IThreeDParams, IThreeDPerformance } from '../types/interface';
import { computeHighLowByte } from '../utils/index';

const { ThreeD } = Protocol;

// 获取3D磁轴性能参数
export const getThreeDPerformanceDataPack = (param: IThreeDParams) => {
  const { row, col } = param;
  return [ThreeD, ThreeDProtocol.GetPerformance, row, col];
};

// 设置3D磁轴性能参数
export const setThreeDPerformanceDataPack = (param: IThreeDPerformance) => {
  const {
    row,
    col,
    angle1Start,
    angle1End,
    angle2Start,
    angle2End,
    angle3Start,
    angle3End,
    angle4Start,
    angle4End,
    angle1ZTrigger,
    angle2ZTrigger,
    angle3ZTrigger,
    angle4ZTrigger,
    angle1ZRelease,
    angle2ZRelease,
    angle3ZRelease,
    angle4ZRelease,
  } = param;

  return [
    ThreeD,
    ThreeDProtocol.SetPerformance,
    row,
    col,
    ...computeHighLowByte(angle1Start),
    ...computeHighLowByte(angle1End),
    ...computeHighLowByte(angle2Start),
    ...computeHighLowByte(angle2End),
    ...computeHighLowByte(angle3Start),
    ...computeHighLowByte(angle3End),
    ...computeHighLowByte(angle4Start),
    ...computeHighLowByte(angle4End),
    ...computeHighLowByte(angle1ZTrigger),
    ...computeHighLowByte(angle1ZRelease),
    ...computeHighLowByte(angle2ZTrigger),
    ...computeHighLowByte(angle2ZRelease),
    ...computeHighLowByte(angle3ZTrigger),
    ...computeHighLowByte(angle3ZRelease),
    ...computeHighLowByte(angle4ZTrigger),
    ...computeHighLowByte(angle4ZRelease),
  ];
};

// 校准设置
export const threeDCalibrateDataPack = (param: { setting: CalibrateSetting }) => {
  const { setting } = param;
  return [ThreeD, ThreeDProtocol.CalibrateSetting, setting];
};

// 获取3D磁轴数据
export const getThreeDDataPack = (param: IThreeDParams) => {
  const { row, col } = param;
  return [ThreeD, ThreeDProtocol.GetThreeDData, row, col];
};

// Keycodes设置
export const threeDKeycodesDataPack = (param: IThreeDKeycodes) => {
  const { row, col, operation, keycodes } = param;
  const basePack = [ThreeD, ThreeDProtocol.KeycodesSetting, row, col, operation];

  if (operation === KeycodesOperation.SetKeycode && keycodes) {
    return [
      ...basePack,
      ...computeHighLowByte(keycodes.keycode1_1),
      ...computeHighLowByte(keycodes.keycode1_2),
      ...computeHighLowByte(keycodes.keycode1_3),
      ...computeHighLowByte(keycodes.keycode1_4),
      ...computeHighLowByte(keycodes.keycode2_1),
      ...computeHighLowByte(keycodes.keycode2_2),
      ...computeHighLowByte(keycodes.keycode2_3),
      ...computeHighLowByte(keycodes.keycode2_4),
      ...computeHighLowByte(keycodes.keycode3_1),
      ...computeHighLowByte(keycodes.keycode3_2),
      ...computeHighLowByte(keycodes.keycode3_3),
      ...computeHighLowByte(keycodes.keycode3_4),
      ...computeHighLowByte(keycodes.keycode4_1),
      ...computeHighLowByte(keycodes.keycode4_2),
      ...computeHighLowByte(keycodes.keycode4_3),
      ...computeHighLowByte(keycodes.keycode4_4),
    ];
  }

  return basePack;
};

// 获取3D磁轴个数
export const getThreeDAxisCountPack = (param: { row: number }) => {
  const { row } = param;
  return [ThreeD, ThreeDProtocol.GetAxisCount, 0x01, row]; // 0x01 表示获取个数
};

// 获取3D磁轴位置
export const getThreeDAxisPositionPack = (param: { row: number }) => {
  const { row } = param;
  return [ThreeD, ThreeDProtocol.GetAxisCount, 0x02, row]; // 0x02 表示获取位置
};
