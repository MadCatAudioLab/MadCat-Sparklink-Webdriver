// 读写位
export const bitReadWrite = (value: boolean = true): number => {
  const r = 0x00;
  const w = 0x01;
  return value ? r : w;
};

// 灯光的bitmap
export const getLightBitmap = (lightSwitch: boolean, reverseEffect: boolean, superResponse: boolean): number => {
  // 初始化结果值为0
  let Bitmap = 0;

  // 设置灯光开关（第0位）
  if (lightSwitch) Bitmap |= 0x01 << 0;

  // 设置动态灯效方向（第1位）
  if (reverseEffect) Bitmap |= 0x01 << 1;

  // 设置超级响应开关（第4位）
  if (superResponse) Bitmap |= 0x01 << 4;

  return Bitmap;
};

// 默认得到一个指定长度的数组，元素为指定的位
export const getSomeBits = (num: number = 1, bit: number = 0x00): number[] => Array(num).fill(bit);

// 低字节
export const lowByte = (value: number): number => value & 0xff;

// 高字节
export const highByte = (value: number): number => (value >> 8) & 0xff;

// 高字节16
export const highByte16 = (value: number): number => (value >> 16) & 0xff;

// 高字节24
export const highByte24 = (value: number): number => (value >> 24) & 0xff;

// 计算高低字节
export const computeHighLowByte = (value: number): number[] => [lowByte(value), highByte(value)];

/**
 * low 低字节位
 * high 高字节位
 */
export const u8ToU16 = (low: number, high: number): number => {
  return (high << 8) | low;
};

// 双低字节转换单高字节
export const calcDoubleLowToSingleHigh = (doubleLow: Uint8Array): Uint16Array => {
  const result = doubleLow.reduce((acc, current, index) => {
    if (index % 2 === 0) {
      acc.push((doubleLow[index + 1] << 8) | current);
    }
    return acc;
  }, []);
  return new Uint16Array(result);
};

// 单高字节转双底字节
export const calcSingleHightoDoubleLow = (singleHight: Uint16Array): Uint8Array => {
  const result = singleHight.reduce((acc, current) => {
    acc.push(...computeHighLowByte(current));
    return acc;
  }, []);
  return new Uint8Array(result);
};

// 创建协议数据
export const checkedByte = (value: number, name: string, max: number = 0xff): number => {
  if (!Number.isInteger(value) || value < 0 || value > max) {
    throw new RangeError(`${name} must be an integer between 0 and ${max}`);
  }
  return value;
};

export const createProtocol = (data: number[]): Uint8Array => {
  const protocol = new Uint8Array(64).fill(0);
  data.forEach((val, idx) => {
    protocol[idx] = val;
  });
  return protocol;
};

export const getKeyByValue = <T extends object, K extends keyof T>(obj: T, value: T[K]): K | undefined => {
  return Object.keys(obj).find((key) => obj[key as K] === value) as K | undefined;
};

export const getEnumValueByKey = <T extends object, K extends keyof T>(enumType: T, key: K): T[K] | undefined => {
  return enumType[key];
};

export const keycodeToLayout = (keycdoes: Uint16Array): number[] => {
  const layout = [];
  const row = 1;
  const col = 21;
  const keycodeArray = Array.from(keycdoes);
  for (let i = 0; i < row; i++) {
    layout.push(...keycodeArray.slice(i * col, (i + 1) * col));
  }
  return layout;
};

export const keycodeToLayoutStyle = (
  keyStyle: Uint8Array,
): { row: number; col: number; ratio: number; type: string }[] => {
  const layout = [];
  const keycodeArray = Array.from(keyStyle);
  const step = 3;
  for (let i = 0; i < 21; i++) {
    const [row, col, ratio] = keycodeArray.slice(i * step, (i + 1) * step);
    const keyLayoutStyle = { row: row / 4, col: col / 4, ratio, type: 'key' };
    if (keyLayoutStyle.ratio === 12) {
      keyLayoutStyle.type = 'knob';
    }
    if (keyLayoutStyle.ratio === 13 || keyLayoutStyle.ratio === 14 || keyLayoutStyle.ratio === 15) {
      keyLayoutStyle.type = 'screen';
    }
    layout.push(keyLayoutStyle);
  }
  return layout;
};

export const splitUint32ToUint8 = (value: number): number[] => {
  const a = (value >> 24) & 0xff;
  const b = (value >> 16) & 0xff;
  const c = (value >> 8) & 0xff;
  const d = value & 0xff;
  return [a, b, c, d];
};

// 小端存储
export const splitUint8ToUint32LittleEndian = (value: number): number[] => {
  const d = (value >> 24) & 0xff;
  const c = (value >> 16) & 0xff;
  const b = (value >> 8) & 0xff;
  const a = value & 0xff;
  return [a, b, c, d];
};

export const combineUint8ToUint32 = (a: number, b: number, c: number, d: number) => {
  return (a << 24) | (b << 16) | (c << 8) | d;
};

// 小端序组合4字节
export const combineUint8ToUint32LittleEndian = (a: number, b: number, c: number, d: number) => {
  return a | (b << 8) | (c << 16) | (d << 24);
};

export const splitUint24ToUint8 = (value: number) => {
  const a = (value >> 16) & 0xff;
  const b = (value >> 8) & 0xff;
  const c = value & 0xff;
  return [a, b, c];
};

export const combineUint8ToUint24 = (a: number, b: number, c: number) => {
  return (a << 16) | (b << 8) | c;
};

export const convertTwoBytesToThreeSegments = (data: Uint8Array) => {
  // console.log('data: ', data);
  const result = [];
  for (let i = 0; i < data.length; i += 2) {
    const byte1 = data[i];
    const byte2 = data[i + 1];
    const combined = (byte2 << 8) | byte1;
    const row = (combined >> 11) & 0x1f;
    const col = (combined >> 4) & 0x7f;
    const ratio = combined & 0x0f;
    result.push(row, col, ratio);
  }
  return new Uint8Array(result);
};

// 宏

/**
 * 构建单个宏动作（4字节 UInt32）
 */
export const buildMacroAction = (status: number, delay: number, keyCode: number) => {
  if (delay > 0x7fff) throw new Error('Delay 超过最大值 32767');
  if (keyCode > 0xffff) throw new Error('Keycode 超过最大值 0xFFFF');

  const statusBit = status === 1 ? 1 : 0;
  const packed = (statusBit << 31) | (delay << 16) | (keyCode & 0xffff);
  return [packed & 0xff, (packed >>> 8) & 0xff, (packed >>> 16) & 0xff, (packed >>> 24) & 0xff];
};

export const decodeMacroBytesArrayLE = (bytes: number[]) => {
  // 重建 packed 值（小端序）
  const packed = bytes[0] | (bytes[1] << 8) | (bytes[2] << 16) | (bytes[3] << 24);

  // 提取各个字段
  const status = (packed >> 31) & 1; // 获取最高位（statusBit）
  const delay = (packed >> 16) & 0x7fff; // 获取中间的 16 位（delay）
  const keyCode = packed & 0xffff; // 获取最低的 16 位（keycode）

  return { status, delay, keyCode };
};
