import { CustomAnimationCommand, CustomAnimationDataQuery, CustomAnimationNameCommand, EightPlaceKnobVolumeStepCommand, EightPlaceSW6Command, EightPlaceTournamentLockDisabledKeysCommand } from '@sparklinkplayjoy/protocol-keyboard-v2';
import { DeviceBase } from '../device/index';
export type { CustomAnimationCommand, CustomAnimationDataQuery, CustomAnimationNameCommand, EightPlaceKnobVolumeStepCommand, EightPlaceSW6Command, EightPlaceTournamentLockDisabledKeysCommand, };
export declare class CustomController {
    private deviceBase;
    constructor(deviceBase: DeviceBase);
    setAnimation(params: CustomAnimationCommand): Promise<{
        animationIdx: number;
        totalFrame: number;
        targetFrame: number;
        packIdx: number;
        dataLen: number;
        reserved: number;
        data: number[];
        success: boolean;
    }>;
    setAnimationIndex(animationIdx: number): Promise<{
        animationIdx: number;
        success: boolean;
    }>;
    getCurrentAnimationInfo(): Promise<{
        animationIdx: number;
        totalFrame: number;
        nameSetFlag: number;
        reserved: number;
        success: boolean;
    }>;
    setAnimationName(params: CustomAnimationNameCommand): Promise<{
        animationIdx: number;
        success: boolean;
    }>;
    getAnimationName(animationIdx: number): Promise<{
        animationIdx: number;
        name: string;
        rawName: number[];
        success: boolean;
    }>;
    getAnimationData(params: CustomAnimationDataQuery): Promise<{
        animationIdx: number;
        frameIdx: number;
        packIdx: number;
        dataLen: number;
        totalFrame: number;
        reserved: number;
        data: number[];
        rawData: number[];
        success: boolean;
    }>;
    getEightPlaceSW6(): Promise<{
        functionId: number;
        status: number;
        success: boolean;
    }>;
    setEightPlaceSW6(params: EightPlaceSW6Command): Promise<{
        functionId: number;
        status: number;
        success: boolean;
    }>;
    getEightPlaceTournamentLockDisabledKeys(): Promise<{
        count: number;
        status: number;
        disabledKeys: number[];
        success: boolean;
    }>;
    setEightPlaceTournamentLockDisabledKeys(params: EightPlaceTournamentLockDisabledKeysCommand): Promise<{
        count: number;
        status: number;
        disabledKeys: number[];
        success: boolean;
    }>;
    getEightPlaceKnobVolumeStep(): Promise<{
        step: number;
        percentage: number;
        status: number;
        success: boolean;
    }>;
    setEightPlaceKnobVolumeStep(params: EightPlaceKnobVolumeStepCommand): Promise<{
        step: number;
        percentage: number;
        status: number;
        success: boolean;
    }>;
}
