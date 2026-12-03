import {
  getThreeDAxisCountPack,
  getThreeDAxisPositionPack,
  getThreeDDataPack,
  getThreeDPerformanceDataPack,
  setThreeDPerformanceDataPack,
  threeDCalibrateDataPack,
  threeDKeycodesDataPack,
} from '../pack/threeD';
import {
  getThreeDAxisCountRecData,
  getThreeDAxisDataRecData,
  getThreeDAxisPositionRecData,
  getThreeDKeycodesRecData,
  getThreeDPerformanceRecData,
} from '../recdata/threeD';
import { REPORT_DATA_TYPE } from '../types/index';
import { IThreeDKeycodes, IThreeDParams, IThreeDPerformance } from '../types/interface';
import { createProtocol } from '../utils/index';

export class ThreeDController {
  /**
   * 获取3D磁轴性能参数
   * @param param 包含row和col参数的对象
   * @returns Uint8Array
   */
  getThreeDPerformanceData = (param: IThreeDParams) => {
    const data = getThreeDPerformanceDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  };

  /**
   * 设置3D磁轴性能参数
   * @param param 3D磁轴性能参数对象
   * @returns Uint8Array
   */
  setThreeDPerformanceData = (param: IThreeDPerformance) => {
    const data = setThreeDPerformanceDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  };

  /**
   * 3D磁轴校准设置
   * @param param 包含setting参数的对象
   * @returns Uint8Array
   */
  threeDCalibrate = (param: { setting: number }) => {
    const data = threeDCalibrateDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  };

  /**
   * 获取3D磁轴数据
   * @param param 包含row和col参数的对象
   * @returns Uint8Array
   */
  getThreeDData = (param: IThreeDParams) => {
    const data = getThreeDDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  };

  /**
   * 3D磁轴键值设置
   * @param param 3D磁轴键值设置对象
   * @returns Uint8Array
   */
  threeDKeycodesSetting = (param: IThreeDKeycodes) => {
    const data = threeDKeycodesDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  };

  /**
   * 解析3D磁轴性能数据
   * @param data 接收到的原始数据
   * @returns 解析后的3D磁轴性能数据
   */
  getThreeDPerformanceRecData = (data: REPORT_DATA_TYPE) => {
    return getThreeDPerformanceRecData(data);
  };

  /**
   * 解析3D磁轴数据
   * @param data 接收到的原始数据
   * @returns 解析后的3D磁轴数据
   */
  getThreeDAxisDataRecData = (data: REPORT_DATA_TYPE) => {
    return getThreeDAxisDataRecData(data);
  };

  /**
   * 解析3D磁轴键值数据
   * @param data 接收到的原始数据
   * @returns 解析后的3D磁轴键值数据
   */
  getThreeDKeycodesRecData = (data: REPORT_DATA_TYPE) => {
    return getThreeDKeycodesRecData(data);
  };

  /**
   * 获取3D磁轴个数
   * @param param 包含row参数的对象
   * @returns Uint8Array
   */
  getThreeDAxisCount = (param: { row: number }) => {
    const data = getThreeDAxisCountPack(param);
    const protocol = createProtocol(data);
    return protocol;
  };

  /**
   * 获取3D磁轴位置
   * @param param 包含row参数的对象
   * @returns Uint8Array
   */
  getThreeDAxisPosition = (param: { row: number }) => {
    const data = getThreeDAxisPositionPack(param);
    const protocol = createProtocol(data);
    return protocol;
  };

  /**
   * 解析3D磁轴个数数据
   * @param data 接收到的原始数据
   * @returns 解析后的3D磁轴个数数据
   */
  getThreeDAxisCountRecData = (data: REPORT_DATA_TYPE) => {
    return getThreeDAxisCountRecData(data);
  };

  /**
   * 解析3D磁轴位置数据
   * @param data 接收到的原始数据
   * @returns 解析后的3D磁轴位置数据
   */
  getThreeDAxisPositionRecData = (data: REPORT_DATA_TYPE) => {
    return getThreeDAxisPositionRecData(data);
  };
}

export default ThreeDController;
