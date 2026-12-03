import { REPORT_DATA_TYPE } from '../types';

const decodeName = (bytes: number[]) => {
  const validBytes = bytes.filter((value) => value !== 0x00 && value !== 0xff);
  if (validBytes.length === 0) {
    return '';
  }
  return new TextDecoder().decode(new Uint8Array(validBytes));
};

const toArray = (data: REPORT_DATA_TYPE) => Array.from(data instanceof Uint8Array ? data : new Uint8Array(data));

const isUnsetAnimationNamePacket = (rawName: number[]) => {
  return rawName.every((value) => value === 0xff);
};

export const customCommandRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  const [protocol, subCommand, ...payload] = values;

  return {
    protocol,
    subCommand,
    payload,
  };
};

export const customAnimationSetRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  return {
    animationIdx: values[2],
    totalFrame: values[3],
    targetFrame: values[4],
    packIdx: values[5],
    dataLen: values[6],
    reserved: values[7],
    data: values.slice(8, 8 + values[6] * 4),
    success: values[2] !== 0xff,
  };
};

export const customAnimationIndexSetRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  return {
    animationIdx: values[2],
    success: values[2] !== 0xff,
  };
};

export const customCurrentAnimationInfoRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  return {
    animationIdx: values[2],
    totalFrame: values[3],
    nameSetFlag: values[4],
    reserved: values[5],
    success: values[2] !== 0xff,
  };
};

export const customAnimationNameSetRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  return {
    animationIdx: values[2],
    success: values[2] !== 0xff,
  };
};

export const customAnimationNameGetRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  const rawName = values.slice(3, 59);
  console.log('customAnimationNameGetRecData', values, rawName);
  return {
    animationIdx: values[2],
    name: isUnsetAnimationNamePacket(rawName) ? '' : decodeName(rawName),
    rawName,
    success: values[2] !== 0xff,
  };
};

export const customAnimationDataGetRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  const dataLen = values[5];
  return {
    animationIdx: values[2],
    frameIdx: values[3],
    packIdx: values[4],
    dataLen,
    totalFrame: values[6],
    reserved: values[7],
    data: values.slice(8, 8 + dataLen * 4),
    rawData: values.slice(8, 64),
    success: values[2] !== 0xff && values[3] !== 0xff && values[4] !== 0xff,
  };
};

export const customEightPlaceSW6RecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  return {
    functionId: values[2],
    status: values[3],
    success: values[3] === 0x00,
  };
};

export const customEightPlaceTournamentLockDisabledKeysRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  const count = values[2] ?? 0;
  const status = values[3] ?? 0;
  const disabledKeyBytes = values.slice(4, 36);
  const disabledKeys = disabledKeyBytes
    .slice(0, Math.min(count, 16) * 2)
    .reduce<number[]>((list, value, index, source) => {
      if (index % 2 === 0) {
        list.push(value | ((source[index + 1] ?? 0) << 8));
      }
      return list;
    }, []);

  return {
    count,
    status,
    disabledKeys,
    success: status === 0x00,
  };
};

export const customEightPlaceKnobVolumeStepRecData = (data: REPORT_DATA_TYPE) => {
  const values = toArray(data);
  return {
    step: values[2],
    percentage: values[3],
    status: values[4],
    success: values[4] === 0x00,
  };
};
