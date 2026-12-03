import { DisplayerMode, Protocol } from '../constants/byte';
import { IFlashParams } from '../types/interface';
import { computeHighLowByte, splitUint8ToUint32LittleEndian } from '../utils/index';

const { Displayer } = Protocol;

// 屏幕读取
export const displayerInfoDataPack = () => {
  return [Displayer, DisplayerMode.Info];
};

// 屏幕图片资源更新
export const displayerImageResourcesDataPack = (type: number = 0, size: number = 0) => {
  return [Displayer, DisplayerMode.ImageResources, type, size];
};

// 屏幕外挂FLASH重刷
export const displayerFlashDataPack = (params: IFlashParams) => {
  const { address, data, size } = params;
  const addressArray = splitUint8ToUint32LittleEndian(address);
  let sizeArray = [];
  if (size) {
    sizeArray = computeHighLowByte(size);
  } else {
    sizeArray = computeHighLowByte(data.length);
  }
  // console.log('flash-data', [Displayer, DisplayerMode.UpgradeFlash, ...addressArray, ...sizeArray, ...data]);
  return [Displayer, DisplayerMode.UpgradeFlash, ...addressArray, ...sizeArray, ...data];
};

// 静态图片的帧数
export const displayerGIFDataPack = (idx: number, pictureNum: number, pictureSize: number) => {
  const pictureSizes = splitUint8ToUint32LittleEndian(pictureSize);
  return [Displayer, DisplayerMode.GIF, idx, pictureNum, ...pictureSizes];
};

// 屏幕开机动图设置
export const displayerBootDataPack = (idx: number) => {
  return [Displayer, DisplayerMode.bootAnimation, idx];
};
