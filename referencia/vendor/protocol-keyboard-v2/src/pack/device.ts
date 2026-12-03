import { DeviceSetting, Protocol } from '../constants/byte';

const { Device } = Protocol;

// 设备识别-获取协议版本
export const deviceDataPack = () => {
  return [Device, DeviceSetting.Protocol];
};

// 设备识别-获取设备信息
export const deviceInfoDataPack = () => {
  return [Device, DeviceSetting.DeviceInfo];
};

// 设备识别-获取设备功能特性
export const deviceFeatureDataPack = () => {
  return [Device, DeviceSetting.DeviceFeature];
};
