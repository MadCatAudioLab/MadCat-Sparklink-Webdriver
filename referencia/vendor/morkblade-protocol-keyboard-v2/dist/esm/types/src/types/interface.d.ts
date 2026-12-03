import { VoicePlayControl, VoiceRealTimeControl, VoiceSpaceControl } from '../constants/byte';
import type { HigherKeyModeType, LightAreaType, LightConfigType, LightDirType, LightProtocolType, LightSwitchType } from './index';
export interface IVersion {
    mainVersion: number;
    subVersion: number;
    hardwareVersion: number;
    softwareVersion: number;
}
export interface IDeviceFeature {
    axisType: {
        mechanical: boolean;
        magnetic: boolean;
        optical: boolean;
        inductive: boolean;
        magnetic3D: boolean;
    };
    connectionMode: {
        usb: boolean;
        mode2_4G: boolean;
        ble: boolean;
    };
    basicFunctions: {
        rgbLighting: boolean;
        knob: boolean;
    };
    extendedFunctions: {
        smallScreen: boolean;
        fullScreen: boolean;
        hapticFeedback: boolean;
        voicePlayback: boolean;
        voiceRecognition: boolean;
        gamepad: boolean;
        dotMatrix: boolean;
    };
}
export interface IKeyLayout {
    layer: number;
    row: number;
    reserve?: number;
    keycodes?: Uint16Array;
}
export interface IKeyLayoutStyle {
    row: number;
}
export interface IKeyCode {
    layer: number;
    row: number;
    col: number;
    keycode?: number;
}
export interface IKeyDefaultKeyLayout {
    fn: number;
    system: number;
    row: number;
}
export interface IPerformance {
    row: number;
    col: number;
}
export interface IPerformanceData {
    mode: number;
    normalPress: number;
    normalRelease: number;
    rtFirstTouch: number;
    rtPress: number;
    rtRelease: number;
    pressDeadStroke: number;
    releaseDeadStroke: number;
    axis: number;
    calibrate: number;
    axisV2Id: number;
    axisRangeMax: number;
    axisCoefficient: number;
}
export interface IAxisPerformance extends IPerformance, IPerformanceData {
}
export interface IADC {
    row: number;
}
export interface ILightingParams {
    area: LightAreaType;
    config: LightConfigType;
    data?: LightConfigBase | LightConfigPalette | LightConfigColorCorrection;
    lamp?: 'SingleLighting' | 'DoubleLighting';
}
export interface LightConfigBase {
    open: LightSwitchType;
    mode: number;
    luminance: number;
    speed: number;
    direction: LightDirType;
    selectStaticColor: number;
}
export interface LightConfigPalette {
    staticColors: Array<{
        R: number;
        G: number;
        B: number;
        H: number;
    }>;
}
export interface LightConfigColorCorrection {
    R: number;
    G: number;
    B: number;
}
export interface ILightingCustomParams {
    area: LightAreaType;
    data: {
        [key: number]: number[];
    };
    protocol?: LightProtocolType;
}
export interface LightingCustomParams {
    area: LightAreaType;
    data: Array<Array<{
        R: number;
        G: number;
        B: number;
        isCustom: boolean;
    }>>;
    protocol?: LightProtocolType;
}
export interface LightDecorate1Params {
    rows: number;
    cols: number;
    area: LightAreaType;
}
export interface ILightBrightness {
    level: number;
    maxLevel: number;
    maxValue: number;
}
export interface HigherKeyDKS {
    kcs: number[];
    trps: number[];
    dbs: number[];
}
export interface HigherKeyMPT {
    kcs: number[];
    dbs: number[];
}
export interface HigherKeyMT {
    kcs: number[];
    time: number;
}
export interface HigherKeyTGL {
    kcs: number;
    time: number;
}
export interface HigherKeyEND {
    kcs: number[];
    delay: number;
}
export interface HigherKeySOCD {
    row2: number;
    col2: number;
    kcs: number[];
    delay: number;
    socdMode: number;
}
export interface HigherKeyRS {
    row2: number;
    col2: number;
    kcs: number[];
    delay: number;
}
export interface HigherKeyNONE {
    mode: number;
}
export interface HigherKeyParams {
    row: number;
    col: number;
    mode?: HigherKeyModeType;
    data?: HigherKeyDKS | HigherKeyMPT | HigherKeyMT | HigherKeyTGL | HigherKeyEND | HigherKeySOCD | HigherKeyRS | HigherKeyNONE;
}
export interface MacroAction {
    status: number;
    delay: number;
    keyCode: number;
}
export interface IMacroData {
    macroId: number;
    offset: number;
    actions?: MacroAction[];
}
export interface IMacroMode {
    macroId: number;
    mode?: number;
    actNum?: number;
    repNum?: number;
    valid?: number;
}
export interface IFlashParams {
    address: number;
    data: Uint8Array;
    size?: number;
}
export interface VoiceInfo {
    trumpetCount: number;
    samplingDepth: number;
    samplingRate: number;
    maxKeyCount: number;
    currentKeyVoiceCount: number;
    maxVoiceIndex: number;
    playDepth: number;
}
export interface IStartVoiceUpdate {
    number: number;
    size: number;
    wavHead: Uint8Array;
}
export interface ISendVoiceFile {
    offset: number;
    data: Uint8Array;
}
export interface IStopVoiceUpdate {
    number: number;
    size: number;
    fileName: string;
}
export interface IReadVoiceInfo {
    number: number;
}
export interface IStartReadVoiceFile {
    number: number;
}
export interface IReadVoiceFile {
    offset: number;
}
export interface IVoiceUpdateResponse {
    status: number;
    statusText: string;
    number: number;
    size: number;
    fileName?: string;
}
export interface ISendVoiceFileResponse {
    status: number;
    statusText: string;
    offset: number;
    receivedSize: number;
}
export interface IReadVoiceInfoResponse {
    status: number;
    statusText: string;
    number: number;
    size: number;
    fileName: string;
}
export interface IReadVoiceFileResponse {
    status: number;
    statusText: string;
    number: number;
    offset: number;
    data: Uint8Array;
    isComplete: boolean;
}
export interface IStartReadVoiceFileResponse {
    status: number;
    statusText: string;
    number: number;
    size: number;
    fileName: string;
}
export interface IStopReadVoiceFileResponse {
    status: number;
    statusText: string;
}
export interface IPlayVoiceRealTime {
    ctl: VoiceRealTimeControl;
    index: number;
    data?: Uint8Array;
}
export interface IPlayVoice {
    ctl: VoicePlayControl;
    number?: number;
    volume?: number;
}
export interface IVoiceSpaceManagement {
    ctl: VoiceSpaceControl;
    number?: number;
    key?: number;
}
export interface IWriteKeyVoice {
    keyCode: number;
    volume: number;
    voiceNumber: number;
}
export interface IReadKeyVoice {
    keyCode: number;
}
export interface IReadKeyVoiceByPosition {
    index: number;
}
export interface IVoicePlayResponse {
    status: number;
    statusText: string;
    index?: number;
    number?: number;
    isPlaying?: boolean;
}
export interface IVoiceSpaceManagementResponse {
    status: number;
    statusText: string;
    totalSpace?: number;
    usedSpace?: number;
    freeSpace?: number;
    voiceCount?: number;
}
export interface IKeyVoiceResponse {
    status: number;
    statusText: string;
    keyCode: number;
    voiceNumber: number;
    index?: number;
    volume?: number;
}
export interface IThreeDParams {
    row: number;
    col: number;
}
export interface IThreeDPerformanceData {
    angle1Start: number;
    angle1End: number;
    angle2Start: number;
    angle2End: number;
    angle3Start: number;
    angle3End: number;
    angle4Start: number;
    angle4End: number;
    angle1ZTrigger: number;
    angle2ZTrigger: number;
    angle3ZTrigger: number;
    angle4ZTrigger: number;
    angle1ZRelease: number;
    angle2ZRelease: number;
    angle3ZRelease: number;
    angle4ZRelease: number;
    calibrateFlag: number;
}
export interface IThreeDPerformance extends IThreeDParams, IThreeDPerformanceData {
}
export interface IThreeDData {
    row: number;
    col: number;
    angleZ: number;
    angleY: number;
    lzDistance: number;
    angleZADC: number;
    angleYADC: number;
    lzADC: number;
    calibrateFlag: number;
    threeDStatus: number;
}
export interface IThreeDKeycodes {
    row: number;
    col: number;
    operation: number;
    keycodes?: {
        keycode1_1: number;
        keycode1_2: number;
        keycode1_3: number;
        keycode1_4: number;
        keycode2_1: number;
        keycode2_2: number;
        keycode2_3: number;
        keycode2_4: number;
        keycode3_1: number;
        keycode3_2: number;
        keycode3_3: number;
        keycode3_4: number;
        keycode4_1: number;
        keycode4_2: number;
        keycode4_3: number;
        keycode4_4: number;
    };
}
export interface IThreeDAxisCount {
    row: number;
    count: number;
}
export interface IThreeDAxisPosition {
    row: number;
    cols: number[];
}
export interface IWriteKeyVoiceResponse {
    status: number;
    statusText: string;
}
export interface IHapticParams {
    drvType: number;
    total: number;
    samplingRate: number;
    f0Pre: number;
    version: number;
}
export interface IHapticListAndPosition {
    positions: Array<{
        row: number;
        col: number;
    }>;
}
export interface IStartHapticUpdate {
    size: number;
}
export interface ISendHapticData {
    offset: number;
    data: Uint8Array;
}
export interface IStopHapticUpdate {
    size: number;
}
export interface IHapticRealTime {
    ctl: number;
    index: number;
    data?: Uint8Array;
}
export interface IHapticFunction {
    play: number;
    index: number;
    time?: number;
    loop?: number;
    wave?: number;
    gain?: number;
    data?: Uint8Array;
}
export interface IHapticResponse {
    status: number;
    statusText: string;
}
export interface IStartHapticUpdateResponse extends IHapticResponse {
    size: number;
}
export interface ISendHapticDataResponse extends IHapticResponse {
    offset: number;
}
export interface IStopHapticUpdateResponse extends IHapticResponse {
    size: number;
}
export interface IHapticRealTimeResponse extends IHapticResponse {
    index: number;
}
export type IHapticFunctionResponse = IHapticResponse;
export interface IHapticRuntimeStatusResponse {
    status: number[];
}
export interface IHapticLocalSwitchResponse {
    status: number;
}
export interface IThreeModeBasicInfo {
    mode: number;
    charge: number;
    battery: number;
}
export interface IThreeModeSleepTime {
    shallowSleepTime: number;
    deepSleepTime: number;
}
export interface IThreeModeBasicInfoResponse {
    status: number;
    statusText: string;
    mode: number;
    charge: number;
    battery: number;
}
export interface IThreeModeSleepTimeResponse {
    shallowSleepTime: number;
    deepSleepTime: number;
}
export interface IThreeModeGetSleepTimeResponse {
    status: number;
    statusText: string;
    shallowSleepTime: number;
    deepSleepTime: number;
}
