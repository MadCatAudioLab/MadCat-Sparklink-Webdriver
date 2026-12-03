import {
  GlobalFeature,
  GlobalFeatureCalibration,
  GlobalFeatureRateOfReturn,
  GlobalFeatureReset,
  GlobalFeatureSave,
  GlobalFeatureSwitchConfig,
  GlobalFeatureSystem,
  Protocol,
} from '../constants/byte';
import {
  Area,
  GlobalFeatureRateOfReturnType,
  GlobalFeatureSwitchConfigType,
  REPORT_DATA_TYPE,
  SystemSettingType,
} from '../types/index';
import { preciseCalculate } from '../utils/decimal';
import { getKeyByValue, u8ToU16 } from '../utils/index';

// 读取 断电恢复出厂功能 状态
export const getRestoreRecData = (data: REPORT_DATA_TYPE) => {
  const value = data[3] === 255;
  return { value };
};

// 恢复出厂设置
export const GFSRestoreRecData = (data: REPORT_DATA_TYPE) => {
  const value = data[3];
  const key = getKeyByValue(GlobalFeatureReset, value);
  return { key, value };
};
// 参数保存
export const GFSParamSaveRecData = (data: REPORT_DATA_TYPE) => {
  const value = data[3];
  const key = getKeyByValue(GlobalFeatureSave, value);
  return { key, value };
};
// 系统设置
export const GFSSystemSettingListRecData = (data: REPORT_DATA_TYPE) => {
  const total = data[3];
  const list: SystemSettingType[] = [];
  data.slice(4, 4 + total).forEach((item) => {
    const key = getKeyByValue(GlobalFeatureSystem, item);
    list.push(key);
  });
  return { total, list };
};
export const GFSSystemSettingRecData = (data: REPORT_DATA_TYPE) => {
  const value = data[3];
  const key = getKeyByValue(GlobalFeatureSystem, value);
  return { key, value };
};
// 回报率查询所有
export const GFSRateOfReturnListRecData = (data: REPORT_DATA_TYPE) => {
  const total = data[3];
  const list: GlobalFeatureRateOfReturnType[] = [];
  data.slice(4, 4 + total).forEach((item) => {
    const key = getKeyByValue(GlobalFeatureRateOfReturn, item);
    list.push(key);
  });
  return { total, list };
};
export const GFSRateOfReturnRecData = (data: REPORT_DATA_TYPE) => {
  const value = data[3];
  const key = getKeyByValue(GlobalFeatureRateOfReturn, value);
  return { key, value };
};
// 配置切换
export const GFSConfigSwitchListRecData = (data: REPORT_DATA_TYPE) => {
  const total = data[3];
  const list: GlobalFeatureSwitchConfigType[] = [];
  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  arr.slice(0, total).forEach((item) => {
    const key = getKeyByValue(GlobalFeatureSwitchConfig, item);
    list.push(key);
  });
  return { total, list };
};

export const GFSRtPrecisionGetRecData = (data: REPORT_DATA_TYPE) => {
  const min = preciseCalculate('divide', data[3], 1000);
  return { min };
};

export const GFSConfigGetNameRecData = (data: REPORT_DATA_TYPE) => {
  const configNameData = data.slice(4, 36);
  const fliterData = configNameData.filter((byte) => byte !== 0x00);
  const decoder = new TextDecoder('utf-8');
  const configName = decoder.decode(new Uint8Array(fliterData));
  return configName;
};

export const GFSConfigSetNameRecData = (data: REPORT_DATA_TYPE) => {
  return data;
};

export const GFSConfigSwitchRecData = (data: REPORT_DATA_TYPE) => {
  const value = data[3];
  const key = getKeyByValue(GlobalFeatureSwitchConfig, value);
  return { key, value };
};

export const GFSMacroSpaceInfoRecData = (data: REPORT_DATA_TYPE) => {
  const macroCount = data[3];
  const macroNumber = u8ToU16(data[4], data[5]);
  return { macroCount, macroNumber };
};
export const customCommandRecData = (data: REPORT_DATA_TYPE) => {
  const value = data[3];

  return { mode: value };
};

// 校准设置
export const GFSCalibrationRecData = (data: REPORT_DATA_TYPE) => {
  const value = data[3];
  const key = getKeyByValue(GlobalFeatureCalibration, value);
  return { key, value };
};

// 轴体库查询
export const GFSAxisLibQueryAllRecData = (data: REPORT_DATA_TYPE) => {
  const total = data[3];
  const list = Array.from(data.slice(4, 4 + total * 2));
  const axisList: number[] = [];
  for (let i = 0; i < list.length; i += 2) {
    const id = u8ToU16(list[i], list[i + 1]);
    axisList.push(id);
  }
  return { total, list: axisList };
};

export const GFSAxisLibQueryCurrentRecData = (data: REPORT_DATA_TYPE) => {
  const id = data[3];
  return { id };
};

// 灯效区域查询
export const GFSLightingAreaQueryRecData = (data: REPORT_DATA_TYPE) => {
  const total = data[3];
  const areas: Area[] = [];
  // total：1-> 主键盘灯 2->装饰灯1 3->装饰灯2
  for (let i = 0; i < total; i++) {
    const offset = 4 + i * 4; // 每组从第 4 字节开始，每 4B 为一组
    const index = data[offset]; // 灯效区域索引
    const count = data[offset + 1]; // 灯效数量
    const rows = data[offset + 2]; // 行数
    const cols = data[offset + 3]; // 列数

    areas.push({ index, count, rows, cols });
  }
  return { total, areas };
};

// 灯效库查询
export const GFSLightingLibQueryRecData = (data: REPORT_DATA_TYPE) => {
  const total = data[3];
  const list = Array.from(data.slice(4, 4 + total));
  return { total, list };
};

// 获取默认轴体
export const GFSAxisLibQueryDefaultRecData = (data: REPORT_DATA_TYPE) => {
  return data[3];
};

// 主键区双灯位查询
export const GFSGFSDoubleLightingRecData = (data: REPORT_DATA_TYPE) => {
  const doubleLighting = data[3];
  return { doubleLighting };
};

export const GFSDoubleColorLightingRecData = (data: REPORT_DATA_TYPE): boolean => {
  if (
    data.length < 4 ||
    data[0] !== Protocol.Global ||
    data[1] !== GlobalFeature.DoubleColorLightingQuery ||
    data[2] !== 0x00 ||
    (data[3] !== 0 && data[3] !== 1)
  ) {
    throw new Error('Invalid double color lighting support response');
  }
  return data[3] === 1;
};

// 主键区双灯位查询
export const GFSGFSSpecialLightingRecData = (data: REPORT_DATA_TYPE) => {
  const specialLighting = data[3];
  // TODO:模式对应 0->1个灯位 1->对应3个灯位 以此类推
  const modes = [1, 3, 5];
  return { specialLighting: modes[specialLighting] || 1 };
};

// 灯效休眠时间判断

export const GFSLightingSleepTimeRecData = (data: REPORT_DATA_TYPE) => {
  const sleepTime = u8ToU16(data[3], data[4]);
  return sleepTime;
};

export const GFSDeviceShellColorRecData = (data: REPORT_DATA_TYPE) => {
  // const length = data[3];
  // const colors = Array.from(data.slice(4, 4 + length));
  const R = data[3];
  const G = data[4];
  const B = data[5];
  return { R, G, B };
};

// 防抖优化开关状态返回
export const GFSShakeOptimizationSwitchRecData = (data: REPORT_DATA_TYPE) => {
  const status = data[3]; // 0x00 = 关闭, 0x01 = 开启
  return { enabled: status === 0x01, status };
};

// USB模式状态返回 (0x01-ack)
export const GFSUSBModeStatusRecData = (data: REPORT_DATA_TYPE) => {
  // const mode = data[2] & 0x0f; // USB运行态模式 (低4位)
  // const driverStatus = (data[2] >> 4) & 0x0f; // 驱动是否安装 (高4位)
  // const vid = u8ToU16(data[3], data[4]); // USB供应商ID,
  // const pid = u8ToU16(data[5], data[6]); // USB产品ID
  // const bootVid = u8ToU16(data[7], data[8]); // 启动供应商ID
  // const bootPid = u8ToU16(data[9], data[10]); // 启动产品ID
  // return { mode, driverStatus, vid, pid, bootVid, bootPid };
  const mode = data[2]; // USB运行态模式 (低4位)
  const driverStatus = data[3]; // 驱动是否安装 (高4位)
  const vid = u8ToU16(data[4], data[5]); // USB供应商ID,
  const pid = u8ToU16(data[6], data[7]); // USB产品ID
  const bootVid = u8ToU16(data[8], data[9]); // 启动供应商ID
  const bootPid = u8ToU16(data[10], data[11]); // 启动产品ID
  const needInstallDriver = data[12]; // 是否需要安装驱动
  return { mode, driverStatus, vid, pid, bootVid, bootPid, needInstallDriver };
};

// USB存储模式返回 (0x02-ack)
export const GFSUSBModeStoredRecData = (data: REPORT_DATA_TYPE) => {
  const mode = data[2]; // 存储的USB模式
  const pollingRateValue = data[3]; // 存储的回报率（原始值）
  const pollingRate = getKeyByValue(GlobalFeatureRateOfReturn, pollingRateValue) as GlobalFeatureRateOfReturnType; // 回报率枚举
  return { mode, pollingRate };
};

// USB设置模式返回 (0x03-ack)
export const GFSUSBModeSetRecData = (data: REPORT_DATA_TYPE) => {
  const success = data[1] === 0x03; // 设置成功标志
  return { success };
};

// 键盘颜色返回
export const GFSKeyboardColorRecData = (data: REPORT_DATA_TYPE) => {
  const r = data[6];
  const g = data[5];
  const b = data[4];
  return { r, g, b };
};

// 16K/32K高回报率重置设备返回
export const GFSHighPollingRateResetRecData = (data: REPORT_DATA_TYPE) => {
  const success = data[1] === 0x0f; // 返回成功标志
  return { success };
};
