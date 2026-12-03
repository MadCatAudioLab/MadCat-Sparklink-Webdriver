import { DisplayerType } from '../constants/byte';
import { REPORT_DATA_TYPE } from '../types/index';

// 屏幕读取
export const displayerInfoRecData = (data: REPORT_DATA_TYPE) => {
  const displayerType = data[2] as DisplayerType;
  const gifNum = data[3];
  const hasDisplay = data[1] !== 255;
  return { displayerType, gifNum, hasDisplay };
};

export const displayerGIFRecData = (data: REPORT_DATA_TYPE) => {
  return data[3] === 255 ? { error: true } : { error: false };
};
