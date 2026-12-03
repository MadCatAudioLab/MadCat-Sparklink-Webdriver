import {
  adcDataPack,
  calibrateDataPack,
  getPerformanceDataPack,
  keyStatusDataPack,
  routeDataPack,
  setPerformanceDataPack,
} from '../pack/performance';
import {
  getADCRecData,
  getCalibrateRecData,
  getKeyStatusRecData,
  getPerformanceRecData,
  getRouteRecData,
} from '../recdata/performance';
import { REPORT_DATA_TYPE } from '../types/index';
import { IADC, IAxisPerformance, IPerformance } from '../types/interface';
import { createProtocol } from '../utils/index';

export class PerformanceController {
  // 获取性能参数
  getPerformance(param: IPerformance) {
    const data = getPerformanceDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 设置性能参数
  setPerformance(param: IAxisPerformance) {
    const data = setPerformanceDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getPerformanceData(data: REPORT_DATA_TYPE) {
    return getPerformanceRecData(data);
  }

  // 获取abc采样数据
  getADC(param: IADC) {
    const data = adcDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getADCData(data: REPORT_DATA_TYPE) {
    return getADCRecData(data);
  }

  // 获取行程值
  getRoute(param: IADC) {
    const data = routeDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getRouteData(data: REPORT_DATA_TYPE) {
    return getRouteRecData(data);
  }

  // 获取校准标志
  getCalibrate(param: IADC) {
    const data = calibrateDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  getCalibrateData(data: REPORT_DATA_TYPE) {
    return getCalibrateRecData(data);
  }

  // 获取按键状态标志
  getKeyStatus(param: IADC) {
    const data = keyStatusDataPack(param);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 获取按键状态标志
  getKeyStatusData(data: REPORT_DATA_TYPE) {
    return getKeyStatusRecData(data);
  }
}
