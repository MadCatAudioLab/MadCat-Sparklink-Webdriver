import { DoubleColorLightingCommand } from '../constants/byte';
import {
  doubleColorLightingCapsPack,
  doubleColorLightingEnabledReadPack,
  doubleColorLightingEnabledWritePack,
  doubleColorLightingFrameReadPack,
  doubleColorLightingFrameWritePack,
  doubleColorLightingQueryPack,
  doubleColorLightingWritePack,
  getPresetCustomPack,
  lightingBaseDataPack,
  lightingCapsDataPack,
  lightingColorCorrectionDataPack,
  lightingCustomDataPack,
  lightingDirectDriveDataPack,
  lightingPaletteDataPack,
} from '../pack/lighting';
import {
  doubleColorLightingCapsRecData,
  doubleColorLightingEnabledRecData,
  doubleColorLightingFrameRecData,
  doubleColorLightingRecData,
  lightingBaseDataRecData,
  lightingColorCorrectionRecData,
  lightingCustomRecData,
  lightingPaletteRecData,
} from '../recdata/lighting';
import { LightAreaType, LightingDirectDriveDataType, REPORT_DATA_TYPE } from '../types/index';
import {
  DoubleColorLightingColor,
  DoubleColorLightingPacket,
  DoubleColorLightingParams,
  DoubleColorLightingQuery,
  ILightingParams,
  LightingCustomParams,
} from '../types/interface';
import { createProtocol } from '../utils/index';

export class LightingController {
  getDoubleColorLightingProtocol(params: DoubleColorLightingQuery): Uint8Array {
    return createProtocol(doubleColorLightingQueryPack(params));
  }

  setDoubleColorLightingProtocol(params: DoubleColorLightingParams): Uint8Array {
    return createProtocol(doubleColorLightingWritePack(params));
  }

  doubleColorLightingData(data: REPORT_DATA_TYPE, request?: Uint8Array): DoubleColorLightingParams {
    return doubleColorLightingRecData(data, request);
  }

  getDoubleColorLightingFrameProtocol(area: number, pack: number): Uint8Array {
    return createProtocol(doubleColorLightingFrameReadPack(area, pack));
  }

  setDoubleColorLightingCustomProtocol(params: DoubleColorLightingPacket): Uint8Array {
    return createProtocol(doubleColorLightingFrameWritePack(params, DoubleColorLightingCommand.Custom));
  }

  setDoubleColorLightingDirectDriveProtocol(params: DoubleColorLightingPacket): Uint8Array {
    return createProtocol(doubleColorLightingFrameWritePack(params, DoubleColorLightingCommand.DirectDrive));
  }

  doubleColorLightingFrameData(data: REPORT_DATA_TYPE, request?: Uint8Array): DoubleColorLightingPacket {
    return doubleColorLightingFrameRecData(data, request);
  }

  setDoubleColorLightingCapsProtocol(color: DoubleColorLightingColor): Uint8Array {
    return createProtocol(doubleColorLightingCapsPack(color));
  }

  doubleColorLightingCapsData(data: REPORT_DATA_TYPE, request?: Uint8Array): DoubleColorLightingColor {
    return doubleColorLightingCapsRecData(data, request);
  }

  getDoubleColorLightingEnabledProtocol(): Uint8Array {
    return createProtocol(doubleColorLightingEnabledReadPack());
  }

  setDoubleColorLightingEnabledProtocol(enabled: boolean): Uint8Array {
    return createProtocol(doubleColorLightingEnabledWritePack(enabled));
  }

  doubleColorLightingEnabledData(data: REPORT_DATA_TYPE, request?: Uint8Array): boolean {
    return doubleColorLightingEnabledRecData(data, request);
  }

  // 查询
  getLightingBaseProtocol(params: ILightingParams): Uint8Array {
    const data = lightingBaseDataPack('Read', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 设置
  setLightingBaseProtocol(params: ILightingParams): Uint8Array {
    const data = lightingBaseDataPack('Write', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  getLightingPaletteProtocol(params: ILightingParams): Uint8Array {
    const data = lightingPaletteDataPack('Read', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  setLightingPaletteProtocol(params: ILightingParams): Uint8Array {
    const data = lightingPaletteDataPack('Write', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  getLightingColorCorrectionProtocol(params: ILightingParams): Uint8Array {
    const data = lightingColorCorrectionDataPack('Read', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  setLightingColorCorrectionProtocol(params: ILightingParams): Uint8Array {
    const data = lightingColorCorrectionDataPack('Write', params);
    const protocol = createProtocol(data);
    return protocol;
  }

  getLightingCustomProtocol(params: LightingCustomParams, index: number): Uint8Array {
    const data = lightingCustomDataPack(params, index);
    const protocol = createProtocol(data);
    return protocol;
  }

  getLightingCustom(area: LightAreaType, index: number): Uint8Array {
    const data = getPresetCustomPack(area, index);
    const protocol = createProtocol(data);
    return protocol;
  }

  getSaveLightingCustom(area: LightAreaType, index: number): Uint8Array {
    const data = getPresetCustomPack(area, index);
    const protocol = createProtocol(data);
    return protocol;
  }

  // 直驱
  setLightingDirectDrive(area: LightAreaType, datas: LightingDirectDriveDataType, index: number): Uint8Array {
    const data = lightingDirectDriveDataPack(area, datas, index);
    const protocol = createProtocol(data);
    return protocol;
  }

  lightingBaseData(data: REPORT_DATA_TYPE, lamp: 'SingleLighting' | 'DoubleLighting' = 'SingleLighting') {
    return lightingBaseDataRecData(data, lamp);
  }

  lightingPaletteData(data: REPORT_DATA_TYPE) {
    return lightingPaletteRecData(data);
  }

  lightingColorCorrectionData(data: REPORT_DATA_TYPE) {
    return lightingColorCorrectionRecData(data);
  }

  lightingCustomData(data: REPORT_DATA_TYPE) {
    return lightingCustomRecData(data);
  }

  // 设置 Caps 灯 RGB
  setLightingCapsProtocol(rgb: { R: number; G: number; B: number }): Uint8Array {
    const data = lightingCapsDataPack(rgb);
    const protocol = createProtocol(data);
    return protocol;
  }
}
