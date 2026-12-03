import { Protocol } from '../constants/byte';

const { CustomCommand } = Protocol;

const SET_ANIMATION_SUB_COMMAND = 0x01;
const SET_ANIMATION_INDEX_SUB_COMMAND = 0x03;
const EIGHT_PLACE_SW6_SUB_COMMAND = 0x03;
const GET_CURRENT_ANIMATION_INFO_SUB_COMMAND = 0x04;
const EIGHT_PLACE_TOURNAMENT_LOCK_DISABLED_KEYS_SUB_COMMAND = 0x04;
const EIGHT_PLACE_KNOB_VOLUME_STEP_SUB_COMMAND = 0x05;
const SET_ANIMATION_NAME_SUB_COMMAND = 0x05;
const GET_ANIMATION_NAME_SUB_COMMAND = 0x06;
const GET_ANIMATION_DATA_SUB_COMMAND = 0x07;
const MAX_COLOR_COUNT = 14;
const COLOR_BYTES_PER_ITEM = 4;
const MAX_COLOR_BYTES = MAX_COLOR_COUNT * COLOR_BYTES_PER_ITEM;
const MAX_NAME_BYTES = 56;
const MAX_TOURNAMENT_LOCK_DISABLED_KEY_COUNT = 16;
const TOURNAMENT_LOCK_DISABLED_KEY_BYTES = MAX_TOURNAMENT_LOCK_DISABLED_KEY_COUNT * 2;

export type CustomAnimationCommand = {
  animationIdx: number;
  totalFrame: number;
  targetFrame: number;
  packIdx: number;
  data: number[];
};

export type CustomAnimationNameCommand = {
  animationIdx: number;
  name: string | number[];
};

export type CustomAnimationDataQuery = {
  animationIdx: number;
  frameIdx: number;
  packIdx: number;
};

export type EightPlaceSW6Command = {
  functionId: number;
};

export type EightPlaceTournamentLockDisabledKeysCommand = {
  disabledKeys: number[];
};

export type EightPlaceKnobVolumeStepCommand = {
  step: number;
};

const ensureByte = (value: number, field: string) => {
  if (!Number.isInteger(value) || value < 0 || value > 0xff) {
    throw new RangeError(`${field} must be an integer between 0 and 255`);
  }
};

const ensureUint16 = (value: number, field: string) => {
  if (!Number.isInteger(value) || value < 0 || value > 0xffff) {
    throw new RangeError(`${field} must be an integer between 0 and 65535`);
  }
};

const normalizeBytes = (data: number[], maxLength: number, field: string) => {
  if (!Array.isArray(data)) {
    throw new TypeError(`${field} must be an array`);
  }

  if (data.length > maxLength) {
    throw new RangeError(`${field} length must be less than or equal to ${maxLength}`);
  }

  const normalized = new Array(maxLength).fill(0x00);
  data.forEach((value, index) => {
    ensureByte(value, `${field}[${index}]`);
    normalized[index] = value;
  });

  return normalized;
};

const encodeAnimationName = (name: string | number[]) => {
  if (typeof name === 'string') {
    const encoded = Array.from(new TextEncoder().encode(name));
    return normalizeBytes(encoded, MAX_NAME_BYTES, 'name');
  }

  return normalizeBytes(name, MAX_NAME_BYTES, 'name');
};

const encodeTournamentLockDisabledKeys = (disabledKeys: number[]) => {
  if (!Array.isArray(disabledKeys)) {
    throw new TypeError('disabledKeys must be an array');
  }

  if (disabledKeys.length > MAX_TOURNAMENT_LOCK_DISABLED_KEY_COUNT) {
    throw new RangeError(`disabledKeys length must be less than or equal to ${MAX_TOURNAMENT_LOCK_DISABLED_KEY_COUNT}`);
  }

  const payload = new Array(TOURNAMENT_LOCK_DISABLED_KEY_BYTES).fill(0x00);
  disabledKeys.forEach((value, index) => {
    ensureUint16(value, `disabledKeys[${index}]`);
    payload[index * 2] = value & 0xff;
    payload[index * 2 + 1] = (value >> 8) & 0xff;
  });

  return payload;
};

export const customAnimationSetPack = (params: CustomAnimationCommand) => {
  const { animationIdx, totalFrame, targetFrame, packIdx, data } = params;

  ensureByte(animationIdx, 'animationIdx');
  ensureByte(totalFrame, 'totalFrame');
  ensureByte(targetFrame, 'targetFrame');
  ensureByte(packIdx, 'packIdx');

  const payload = normalizeBytes(data, MAX_COLOR_BYTES, 'data');
  const dataLen = Math.ceil(data.length / COLOR_BYTES_PER_ITEM);

  return [
    CustomCommand,
    SET_ANIMATION_SUB_COMMAND,
    animationIdx,
    totalFrame,
    targetFrame,
    packIdx,
    dataLen,
    0x00,
    ...payload,
  ];
};

export const customAnimationIndexSetPack = (animationIdx: number) => {
  ensureByte(animationIdx, 'animationIdx');
  return [CustomCommand, SET_ANIMATION_INDEX_SUB_COMMAND, animationIdx];
};

export const customCurrentAnimationInfoPack = () => {
  return [CustomCommand, GET_CURRENT_ANIMATION_INFO_SUB_COMMAND];
};

export const customAnimationNameSetPack = (params: CustomAnimationNameCommand) => {
  const { animationIdx, name } = params;
  ensureByte(animationIdx, 'animationIdx');
  return [CustomCommand, SET_ANIMATION_NAME_SUB_COMMAND, animationIdx, ...encodeAnimationName(name)];
};

export const customAnimationNameGetPack = (animationIdx: number) => {
  ensureByte(animationIdx, 'animationIdx');
  return [CustomCommand, GET_ANIMATION_NAME_SUB_COMMAND, animationIdx];
};

export const customAnimationDataGetPack = (params: CustomAnimationDataQuery) => {
  const { animationIdx, frameIdx, packIdx } = params;
  ensureByte(animationIdx, 'animationIdx');
  ensureByte(frameIdx, 'frameIdx');
  ensureByte(packIdx, 'packIdx');
  return [CustomCommand, GET_ANIMATION_DATA_SUB_COMMAND, animationIdx, frameIdx, packIdx];
};

export const eightPlaceSW6Pack = (params: EightPlaceSW6Command) => {
  const { functionId } = params;
  ensureByte(functionId, 'functionId');
  return [CustomCommand, EIGHT_PLACE_SW6_SUB_COMMAND, functionId];
};

export const eightPlaceTournamentLockDisabledKeysGetPack = () => {
  return [
    CustomCommand,
    EIGHT_PLACE_TOURNAMENT_LOCK_DISABLED_KEYS_SUB_COMMAND,
    0x00,
    0x00,
    ...new Array(TOURNAMENT_LOCK_DISABLED_KEY_BYTES).fill(0x00),
  ];
};

export const eightPlaceTournamentLockDisabledKeysSetPack = (params: EightPlaceTournamentLockDisabledKeysCommand) => {
  const { disabledKeys } = params;
  const payload = encodeTournamentLockDisabledKeys(disabledKeys);
  return [
    CustomCommand,
    EIGHT_PLACE_TOURNAMENT_LOCK_DISABLED_KEYS_SUB_COMMAND,
    0x01,
    disabledKeys.length,
    ...payload,
  ];
};

export const eightPlaceKnobVolumeStepPack = (params: EightPlaceKnobVolumeStepCommand) => {
  const { step } = params;
  ensureByte(step, 'step');
  return [CustomCommand, EIGHT_PLACE_KNOB_VOLUME_STEP_SUB_COMMAND, step];
};
