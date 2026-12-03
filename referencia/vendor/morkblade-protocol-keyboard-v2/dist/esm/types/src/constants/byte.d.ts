export * from './globalByte';
export * from './lightingByte';
export declare enum DeviceType {
    Keyboard = 1,
    Mouse = 2,
    Gamepad = 3,
    Headset = 4
}
export declare enum KeyboardSubType {
    MagneticAxisWired = 0,
    MagneticAxisTripleMode = 1,
    MagneticAxisWiredWithScreen = 2,
    MechanicalAxisWired = 3,
    MechanicalAxisTripleMode = 4,
    MechanicalAxisWiredWithScreen = 5,
    OpticalAxisWired = 6,
    OpticalAxisTripleMode = 7,
    OpticalAxisWiredWithScreen = 8,
    InductiveAxisWired = 9,
    InductiveAxisTripleMode = 10,
    InductiveAxisWiredWithScreen = 11,
    MagneticAxisWiredFullScreen = 12,
    MagneticAxisWiredVibration = 13,
    MagneticAxisWiredVoice = 14,
    MagneticAxisWiredVibrationVoice = 15,
    MagneticAxisWiredGamepad = 16
}
export declare enum Protocol {
    Device = 1,
    Global = 2,
    LayoutAndKey = 3,
    Performance = 4,
    Lighting = 5,
    HigherKey = 6,
    Macro = 7,
    FirmwareUpgrade = 8,
    Displayer = 12,
    CustomCommand = 10,
    Voice = 14,
    Touch = 15,
    ThreeMode = 13,
    Handle = 16,
    ThreeD = 17
}
export declare enum DeviceSetting {
    Protocol = 1,
    DeviceInfo = 2,
    DeviceFeature = 3
}
export declare enum HandleProtocol {
    Read = 1,
    Setting = 2
}
export declare enum CompatibilityProtocol {
    Compatibility = 1
}
export declare enum HandleSetting {
    Open = 1,
    Close = 0
}
export declare enum LightProtocol {
    ReadBack = 3,
    Custom = 4,
    DirectDrive = 5,
    Caps = 6
}
export declare enum RW {
    Read = 1,
    Write = 2
}
export declare enum CRW {
    ReadList = 0,
    Read = 1,
    Write = 2
}
export declare enum PerformanceType {
    GetPerformance = 1,
    SetPerformance = 2,
    AxisData = 3
}
export declare enum AxisDataType {
    ADC = 0,
    Route = 1,
    Calibrate = 2,
    KeyStatus = 3
}
export declare enum KeyLayout {
    GetKeyLayout = 1,
    SetKeyLayout = 2,
    GetKeyCode = 3,
    SetKeyCode = 4,
    GetKeyLayoutStyle = 5,
    GetKeyLayoutDefault = 6
}
export declare enum Layout {
    Layout104 = 0,
    Layout87 = 1,
    Layout99 = 2,
    Layout68 = 3,
    Layout75 = 4,
    Layout84 = 5
}
export declare enum ReportRate {
    R8KHz = 0,
    R4KHz = 1,
    R1KHz = 3,
    R500Hz = 4,
    R250Hz = 5,
    R125Hz = 6
}
export declare enum ConfigSwitchSetting {
    Config1 = 0,
    Config2 = 1,
    Config3 = 2,
    Config4 = 3
}
export declare enum SwitchSetting {
    Open = 0,
    Close = 1
}
export declare enum AxisLibrary {
    Query = 1,
    QueryCurrent = 2
}
export declare enum MacroSetting {
    GetMacroMode = 1,
    SetMacroMode = 2,
    GetMacro = 3,
    SetMacro = 4
}
export declare enum HigherKeyMode {
    NONE = 0,
    DKS = 1,
    MPT = 2,
    MT = 3,
    TGL = 4,
    END = 5,
    SOCD = 6,
    RS = 7
}
export declare enum HigherKeySOCDMode {
    Cover = 0,
    PriorityA = 1,
    PriorityB = 2,
    Neutral = 3
}
export declare enum FirmwareUpgradeMode {
    AppToBoot = 1,
    Flash = 2,
    ValiDate = 3,
    BootToApp = 4
}
export declare enum DisplayerMode {
    Info = 1,
    ImageResources = 2,
    UpgradeFlash = 3,
    GIF = 4,
    bootAnimation = 5
}
export declare enum BlackoutMode {
    Mid = 1,
    Open = 255,
    Close = 0
}
export declare enum VoiceType {
    GetVoiceParams = 1,
    GetTrumpetListAndPosition = 2,
    StartVoiceUpdate = 3,
    SendVoiceFile = 4,
    StopVoiceUpdate = 5,
    ReadVoiceInfo = 6,
    StartReadVoiceFile = 7,
    ReadVoiceFile = 8,
    StopReadVoiceFile = 9,
    PlayVoiceRealTime = 10,
    PlayVoice = 11,
    VoiceSpaceManagement = 12,
    WriteKeyVoice = 13,
    ReadKeyVoice = 14,
    ReadKeyVoiceByPosition = 15
}
export declare enum VoicePlayControl {
    Stop = 0,
    Start = 1,
    Volume = 2
}
export declare enum VoiceRealTimeControl {
    Stop = 0,
    Start = 1,
    TransmitDirect = 2,
    TransmitADPCM = 3,
    RestartDirect = 4,
    RestartADPCM = 5
}
export declare enum VoiceSpaceControl {
    DeleteAllVoice = 1,
    DeleteAllKeyMapping = 2,
    DeleteKeyMapping = 3,
    DeleteVoiceByNumber = 4,
    Defragment = 5
}
export declare enum VoiceUpdateStatus {
    Success = 0,
    UpdatingVoiceData = 1,
    RealTimePlaying = 2,
    BufferAlmostFull = 3,
    BufferAlmostEmpty = 4,
    BufferFull = 5,
    PeripheralFault = 255,
    IndexNotFound = 254,
    ParameterError = 253,
    ChecksumError = 252,
    CommandRejected = 251,
    InsufficientSpace = 250,
    TidySpace = 249
}
export declare enum ThreeModeSetting {
    GetBasicInfo = 1,
    SetSleepTime = 2,
    GetSleepTime = 3
}
export declare enum ThreeModeType {
    USB = 0,
    Mode2_4G = 1,
    Bluetooth1 = 2,
    Bluetooth2 = 3,
    Bluetooth3 = 4
}
export declare enum ThreeDProtocol {
    GetPerformance = 1,
    SetPerformance = 2,
    CalibrateSetting = 3,
    GetThreeDData = 4,
    KeycodesSetting = 5,
    GetAxisCount = 6
}
export declare enum CalibrateSetting {
    Close = 0,
    Open = 1
}
export declare enum KeycodesOperation {
    GetKeycode = 1,
    SetKeycode = 2
}
export declare enum ChargeStatusType {
    NotCharging = 0,
    Charging = 1
}
export declare const RESERVE_VALUE = 255;
