import {
  CustomAnimationCommand,
  CustomAnimationDataQuery,
  CustomAnimationNameCommand,
  EightPlaceKnobVolumeStepCommand,
  EightPlaceSW6Command,
  EightPlaceTournamentLockDisabledKeysCommand,
  customAnimationDataGetPack,
  customAnimationIndexSetPack,
  customAnimationNameGetPack,
  customAnimationNameSetPack,
  customAnimationSetPack,
  customCurrentAnimationInfoPack,
  eightPlaceKnobVolumeStepPack,
  eightPlaceSW6Pack,
  eightPlaceTournamentLockDisabledKeysGetPack,
  eightPlaceTournamentLockDisabledKeysSetPack,
} from '../pack/custom';
import {
  customAnimationDataGetRecData,
  customAnimationIndexSetRecData,
  customAnimationNameGetRecData,
  customAnimationNameSetRecData,
  customAnimationSetRecData,
  customCommandRecData,
  customCurrentAnimationInfoRecData,
  customEightPlaceKnobVolumeStepRecData,
  customEightPlaceSW6RecData,
  customEightPlaceTournamentLockDisabledKeysRecData,
} from '../recdata/custom';
import { REPORT_DATA_TYPE } from '../types';
import { createProtocol } from '../utils';

export class CustomController {
  setAnimation = (params: CustomAnimationCommand) => {
    const data = customAnimationSetPack(params);
    return createProtocol(data);
  };

  setAnimationResult = (data: REPORT_DATA_TYPE) => {
    return customAnimationSetRecData(data);
  };

  setAnimationIndex = (animationIdx: number) => {
    const data = customAnimationIndexSetPack(animationIdx);
    return createProtocol(data);
  };

  setAnimationIndexResult = (data: REPORT_DATA_TYPE) => {
    return customAnimationIndexSetRecData(data);
  };

  getCurrentAnimationInfo = () => {
    const data = customCurrentAnimationInfoPack();
    return createProtocol(data);
  };

  getCurrentAnimationInfoResult = (data: REPORT_DATA_TYPE) => {
    return customCurrentAnimationInfoRecData(data);
  };

  setAnimationName = (params: CustomAnimationNameCommand) => {
    const data = customAnimationNameSetPack(params);
    return createProtocol(data);
  };

  setAnimationNameResult = (data: REPORT_DATA_TYPE) => {
    return customAnimationNameSetRecData(data);
  };

  getAnimationName = (animationIdx: number) => {
    const data = customAnimationNameGetPack(animationIdx);
    return createProtocol(data);
  };

  getAnimationNameResult = (data: REPORT_DATA_TYPE) => {
    return customAnimationNameGetRecData(data);
  };

  getAnimationData = (params: CustomAnimationDataQuery) => {
    const data = customAnimationDataGetPack(params);
    return createProtocol(data);
  };

  getAnimationDataResult = (data: REPORT_DATA_TYPE) => {
    return customAnimationDataGetRecData(data);
  };

  getEightPlaceSW6 = () => {
    const data = eightPlaceSW6Pack({ functionId: 0x00 });
    return createProtocol(data);
  };

  getEightPlaceSW6Result = (data: REPORT_DATA_TYPE) => {
    return customEightPlaceSW6RecData(data);
  };

  setEightPlaceSW6 = (params: EightPlaceSW6Command) => {
    const data = eightPlaceSW6Pack(params);
    return createProtocol(data);
  };

  setEightPlaceSW6Result = (data: REPORT_DATA_TYPE) => {
    return customEightPlaceSW6RecData(data);
  };

  getEightPlaceTournamentLockDisabledKeys = () => {
    const data = eightPlaceTournamentLockDisabledKeysGetPack();
    return createProtocol(data);
  };

  getEightPlaceTournamentLockDisabledKeysResult = (data: REPORT_DATA_TYPE) => {
    return customEightPlaceTournamentLockDisabledKeysRecData(data);
  };

  setEightPlaceTournamentLockDisabledKeys = (params: EightPlaceTournamentLockDisabledKeysCommand) => {
    const data = eightPlaceTournamentLockDisabledKeysSetPack(params);
    return createProtocol(data);
  };

  setEightPlaceTournamentLockDisabledKeysResult = (data: REPORT_DATA_TYPE) => {
    return customEightPlaceTournamentLockDisabledKeysRecData(data);
  };

  getEightPlaceKnobVolumeStep = () => {
    const data = eightPlaceKnobVolumeStepPack({ step: 0x00 });
    return createProtocol(data);
  };

  getEightPlaceKnobVolumeStepResult = (data: REPORT_DATA_TYPE) => {
    return customEightPlaceKnobVolumeStepRecData(data);
  };

  setEightPlaceKnobVolumeStep = (params: EightPlaceKnobVolumeStepCommand) => {
    const data = eightPlaceKnobVolumeStepPack(params);
    return createProtocol(data);
  };

  setEightPlaceKnobVolumeStepResult = (data: REPORT_DATA_TYPE) => {
    return customEightPlaceKnobVolumeStepRecData(data);
  };

  customCommandResult = (data: REPORT_DATA_TYPE) => {
    return customCommandRecData(data);
  };
}
