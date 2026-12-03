import { MacroSetting, Protocol } from '../constants/byte';
import { RWType } from '../types/index';
import { IMacroData, IMacroMode } from '../types/interface';
import { buildMacroAction, computeHighLowByte } from '../utils/index';

const { Macro } = Protocol;

const { GetMacro, SetMacro, GetMacroMode, SetMacroMode } = MacroSetting;

export const macroModePack = (rwType: RWType, params: IMacroMode): number[] => {
  const rw = rwType === 'Write' ? SetMacroMode : GetMacroMode;
  const { macroId, mode, actNum, repNum, valid } = params;
  const actNumArray = computeHighLowByte(actNum);
  const repNumArray = computeHighLowByte(repNum);
  const pack = [Macro, rw, macroId];
  return rwType === 'Write' ? [...pack, valid, ...actNumArray, ...repNumArray, mode] : pack;
};

export const macroDataPack = (rwType: RWType, params: IMacroData): number[] => {
  const rw = rwType === 'Write' ? SetMacro : GetMacro;
  const { macroId, offset, actions } = params;
  const actionsArray = actions?.reduce((acc, action) => {
    acc.push(...buildMacroAction(action.status, action.delay, action.keyCode));
    return acc;
  }, []);
  const pack = [Macro, rw, macroId, offset];
  return rwType === 'Write' ? [...pack, ...actionsArray] : pack;
};
