var e,
  t,
  r,
  n,
  i,
  o,
  s,
  a,
  c,
  u,
  l,
  d,
  f,
  h,
  g,
  p,
  m,
  y,
  w,
  S,
  v,
  D,
  R,
  M,
  b,
  C,
  N,
  A,
  G,
  L,
  x,
  F,
  T,
  P,
  K,
  E,
  B,
  O,
  k,
  W,
  V,
  H,
  I,
  U,
  z,
  Q,
  q,
  _,
  Z,
  j,
  J,
  $,
  X,
  Y,
  ee;
(!(function (e) {
  ((e[(e.ResetFactory = 1)] = "ResetFactory"),
    (e[(e.SaveParam = 2)] = "SaveParam"),
    (e[(e.ConfigSwitch = 3)] = "ConfigSwitch"),
    (e[(e.SystemSetting = 4)] = "SystemSetting"),
    (e[(e.ReportRateSetting = 5)] = "ReportRateSetting"),
    (e[(e.CalibrationSetting = 6)] = "CalibrationSetting"),
    (e[(e.AxisLibraryQuery = 7)] = "AxisLibraryQuery"),
    (e[(e.EffectAreaQuery = 8)] = "EffectAreaQuery"),
    (e[(e.ModifyDefaultAxis = 9)] = "ModifyDefaultAxis"),
    (e[(e.DoubleLightingQuery = 10)] = "DoubleLightingQuery"),
    (e[(e.SpecialLightingQuery = 11)] = "SpecialLightingQuery"),
    (e[(e.RtPrecisionQuery = 12)] = "RtPrecisionQuery"),
    (e[(e.SleepTimeQuery = 13)] = "SleepTimeQuery"),
    (e[(e.MacroSpaceInfoQuery = 14)] = "MacroSpaceInfoQuery"),
    (e[(e.ShakeOptimizationSwitch = 16)] = "ShakeOptimizationSwitch"));
})(e || (e = {})),
  (function (e) {
    ((e[(e.All = 0)] = "All"),
      (e[(e.Calibration = 1)] = "Calibration"),
      (e[(e.Performance = 2)] = "Performance"),
      (e[(e.Lighting = 3)] = "Lighting"),
      (e[(e.Layout = 4)] = "Layout"),
      (e[(e.HigherKey = 5)] = "HigherKey"),
      (e[(e.Macro = 6)] = "Macro"),
      (e[(e.Axis = 7)] = "Axis"));
  })(t || (t = {})),
  (function (e) {
    ((e[(e.All = 0)] = "All"),
      (e[(e.Calibration = 1)] = "Calibration"),
      (e[(e.Performance = 2)] = "Performance"),
      (e[(e.Lighting = 3)] = "Lighting"),
      (e[(e.Layout = 4)] = "Layout"),
      (e[(e.HigherKey = 5)] = "HigherKey"),
      (e[(e.Macro = 6)] = "Macro"),
      (e[(e.Axis = 7)] = "Axis"));
  })(r || (r = {})),
  (function (e) {
    ((e[(e.WIN = 0)] = "WIN"), (e[(e.MAC = 1)] = "MAC"));
  })(n || (n = {})),
  (function (e) {
    ((e[(e.R8KHz = 0)] = "R8KHz"),
      (e[(e.R4KHz = 1)] = "R4KHz"),
      (e[(e.R2KHz = 2)] = "R2KHz"),
      (e[(e.R1KHz = 3)] = "R1KHz"),
      (e[(e.R500Hz = 4)] = "R500Hz"),
      (e[(e.R250Hz = 5)] = "R250Hz"),
      (e[(e.R125Hz = 6)] = "R125Hz"));
  })(i || (i = {})),
  (function (e) {
    ((e[(e.Config1 = 0)] = "Config1"),
      (e[(e.Config2 = 1)] = "Config2"),
      (e[(e.Config3 = 2)] = "Config3"),
      (e[(e.Config4 = 3)] = "Config4"));
  })(o || (o = {})),
  (function (e) {
    ((e[(e.Open = 0)] = "Open"), (e[(e.Close = 1)] = "Close"));
  })(s || (s = {})),
  (function (e) {
    e[(e.All = 0)] = "All";
  })(a || (a = {})),
  (function (e) {
    ((e[(e.Keyboard = 0)] = "Keyboard"),
      (e[(e.Decorate1 = 1)] = "Decorate1"),
      (e[(e.Decorate2 = 2)] = "Decorate2"),
      (e[(e.Decorate3 = 3)] = "Decorate3"),
      (e[(e.Decorate4 = 4)] = "Decorate4"),
      (e[(e.Decorate5 = 5)] = "Decorate5"));
  })(c || (c = {})),
  (function (e) {
    ((e[(e.Keyboard = 1)] = "Keyboard"), (e[(e.Decorate = 2)] = "Decorate"));
  })(u || (u = {})),
  (function (e) {
    ((e[(e.ripple = 1)] = "ripple"),
      (e[(e.EbbAndFlow = 2)] = "EbbAndFlow"),
      (e[(e.RippleGently = 3)] = "RippleGently"),
      (e[(e.RotatingStorm = 4)] = "RotatingStorm"),
      (e[(e.LuckyRainbow = 5)] = "LuckyRainbow"),
      (e[(e.ShiningRainbow = 6)] = "ShiningRainbow"),
      (e[(e.Shining = 7)] = "Shining"),
      (e[(e.MovingWindow = 8)] = "MovingWindow"),
      (e[(e.WaveTransformation = 9)] = "WaveTransformation"),
      (e[(e.Jump = 16)] = "Jump"),
      (e[(e.Shift = 10)] = "Shift"),
      (e[(e.SineCurve = 11)] = "SineCurve"),
      (e[(e.CloudFlow = 12)] = "CloudFlow"),
      (e[(e.Blooming = 13)] = "Blooming"),
      (e[(e.Rainbow = 14)] = "Rainbow"),
      (e[(e.Rainfall = 15)] = "Rainfall"));
  })(l || (l = {})),
  (function (e) {
    ((e[(e.Keyboard = 0)] = "Keyboard"),
      (e[(e.Decorate1 = 1)] = "Decorate1"),
      (e[(e.Decorate2 = 2)] = "Decorate2"),
      (e[(e.Decorate3 = 3)] = "Decorate3"),
      (e[(e.Decorate4 = 4)] = "Decorate4"),
      (e[(e.Decorate5 = 5)] = "Decorate5"));
  })(d || (d = {})),
  (function (e) {
    ((e[(e.Base = 0)] = "Base"),
      (e[(e.Palette = 1)] = "Palette"),
      (e[(e.ColorCorrection = 2)] = "ColorCorrection"));
  })(f || (f = {})),
  (function (e) {
    ((e[(e.Close = 0)] = "Close"),
      (e[(e.OpenDown = 1)] = "OpenDown"),
      (e[(e.OpenUp = 2)] = "OpenUp"),
      (e[(e.Open = 3)] = "Open"));
  })(h || (h = {})),
  (function (e) {
    ((e[(e.Static = 0)] = "Static"),
      (e[(e.Dynamic = 1)] = "Dynamic"),
      (e[(e.Custom = 2)] = "Custom"));
  })(g || (g = {})),
  (function (e) {
    ((e[(e.Brightness1 = 0)] = "Brightness1"),
      (e[(e.Brightness2 = 1)] = "Brightness2"),
      (e[(e.Brightness3 = 2)] = "Brightness3"),
      (e[(e.Brightness4 = 3)] = "Brightness4"));
  })(p || (p = {})),
  (function (e) {
    ((e[(e.Speed1 = 0)] = "Speed1"),
      (e[(e.Speed2 = 1)] = "Speed2"),
      (e[(e.Speed3 = 2)] = "Speed3"),
      (e[(e.Speed4 = 3)] = "Speed4"),
      (e[(e.Speed5 = 4)] = "Speed5"));
  })(m || (m = {})),
  (function (e) {
    ((e[(e.Forward = 0)] = "Forward"), (e[(e.Backward = 1)] = "Backward"));
  })(y || (y = {})),
  (function (e) {
    ((e[(e.Default = 0)] = "Default"),
      (e[(e.Min1 = 1)] = "Min1"),
      (e[(e.Min2 = 2)] = "Min2"),
      (e[(e.Min3 = 3)] = "Min3"),
      (e[(e.Min5 = 5)] = "Min5"),
      (e[(e.Min10 = 10)] = "Min10"),
      (e[(e.Min15 = 15)] = "Min15"),
      (e[(e.Min20 = 20)] = "Min20"),
      (e[(e.Min25 = 25)] = "Min25"),
      (e[(e.Min30 = 30)] = "Min30"),
      (e[(e.Min45 = 45)] = "Min45"),
      (e[(e.Min60 = 60)] = "Min60"),
      (e[(e.Min120 = 120)] = "Min120"));
  })(w || (w = {})),
  (function (e) {
    ((e[(e.Ripple = 1)] = "Ripple"),
      (e[(e.EbbAndFlow = 2)] = "EbbAndFlow"),
      (e[(e.RippleGently = 3)] = "RippleGently"),
      (e[(e.RotatingStorm = 4)] = "RotatingStorm"),
      (e[(e.LuckyRainbow = 5)] = "LuckyRainbow"),
      (e[(e.ShiningRainbow = 6)] = "ShiningRainbow"),
      (e[(e.Shining = 7)] = "Shining"),
      (e[(e.MovingWindow = 8)] = "MovingWindow"),
      (e[(e.WaveTransformation = 9)] = "WaveTransformation"),
      (e[(e.Jump = 16)] = "Jump"),
      (e[(e.Shift = 10)] = "Shift"),
      (e[(e.SineCurve = 11)] = "SineCurve"),
      (e[(e.CloudFlow = 12)] = "CloudFlow"),
      (e[(e.Blooming = 13)] = "Blooming"),
      (e[(e.Rainbow = 14)] = "Rainbow"),
      (e[(e.Rainfall = 15)] = "Rainfall"));
  })(S || (S = {})),
  (function (e) {
    ((e[(e.Keyboard = 1)] = "Keyboard"),
      (e[(e.Mouse = 2)] = "Mouse"),
      (e[(e.Gamepad = 3)] = "Gamepad"),
      (e[(e.Headset = 4)] = "Headset"));
  })(v || (v = {})),
  (function (e) {
    ((e[(e.MagneticAxisWired = 0)] = "MagneticAxisWired"),
      (e[(e.MagneticAxisTripleMode = 1)] = "MagneticAxisTripleMode"),
      (e[(e.MagneticAxisWiredWithScreen = 2)] = "MagneticAxisWiredWithScreen"),
      (e[(e.MechanicalAxisWired = 3)] = "MechanicalAxisWired"),
      (e[(e.MechanicalAxisTripleMode = 4)] = "MechanicalAxisTripleMode"),
      (e[(e.MechanicalAxisWiredWithScreen = 5)] =
        "MechanicalAxisWiredWithScreen"),
      (e[(e.OpticalAxisWired = 6)] = "OpticalAxisWired"),
      (e[(e.OpticalAxisTripleMode = 7)] = "OpticalAxisTripleMode"),
      (e[(e.OpticalAxisWiredWithScreen = 8)] = "OpticalAxisWiredWithScreen"),
      (e[(e.InductiveAxisWired = 9)] = "InductiveAxisWired"),
      (e[(e.InductiveAxisTripleMode = 10)] = "InductiveAxisTripleMode"),
      (e[(e.InductiveAxisWiredWithScreen = 11)] =
        "InductiveAxisWiredWithScreen"),
      (e[(e.MagneticAxisWiredFullScreen = 12)] = "MagneticAxisWiredFullScreen"),
      (e[(e.MagneticAxisWiredVibration = 13)] = "MagneticAxisWiredVibration"),
      (e[(e.MagneticAxisWiredVoice = 14)] = "MagneticAxisWiredVoice"),
      (e[(e.MagneticAxisWiredVibrationVoice = 15)] =
        "MagneticAxisWiredVibrationVoice"),
      (e[(e.MagneticAxisWiredGamepad = 16)] = "MagneticAxisWiredGamepad"));
  })(D || (D = {})),
  (function (e) {
    ((e[(e.Device = 1)] = "Device"),
      (e[(e.Global = 2)] = "Global"),
      (e[(e.LayoutAndKey = 3)] = "LayoutAndKey"),
      (e[(e.Performance = 4)] = "Performance"),
      (e[(e.Lighting = 5)] = "Lighting"),
      (e[(e.HigherKey = 6)] = "HigherKey"),
      (e[(e.Macro = 7)] = "Macro"),
      (e[(e.FirmwareUpgrade = 8)] = "FirmwareUpgrade"),
      (e[(e.Displayer = 12)] = "Displayer"),
      (e[(e.CustomCommand = 10)] = "CustomCommand"),
      (e[(e.Voice = 14)] = "Voice"),
      (e[(e.Touch = 15)] = "Touch"),
      (e[(e.ThreeMode = 13)] = "ThreeMode"),
      (e[(e.Handle = 16)] = "Handle"),
      (e[(e.ThreeD = 17)] = "ThreeD"));
  })(R || (R = {})),
  (function (e) {
    ((e[(e.Protocol = 1)] = "Protocol"),
      (e[(e.DeviceInfo = 2)] = "DeviceInfo"),
      (e[(e.DeviceFeature = 3)] = "DeviceFeature"));
  })(M || (M = {})),
  (function (e) {
    ((e[(e.Read = 1)] = "Read"), (e[(e.Setting = 2)] = "Setting"));
  })(b || (b = {})),
  (function (e) {
    e[(e.Compatibility = 1)] = "Compatibility";
  })(C || (C = {})),
  (function (e) {
    ((e[(e.Open = 1)] = "Open"), (e[(e.Close = 0)] = "Close"));
  })(N || (N = {})),
  (function (e) {
    ((e[(e.ReadBack = 3)] = "ReadBack"),
      (e[(e.Custom = 4)] = "Custom"),
      (e[(e.DirectDrive = 5)] = "DirectDrive"),
      (e[(e.Caps = 6)] = "Caps"));
  })(A || (A = {})),
  (function (e) {
    ((e[(e.Read = 1)] = "Read"), (e[(e.Write = 2)] = "Write"));
  })(G || (G = {})),
  (function (e) {
    ((e[(e.ReadList = 0)] = "ReadList"),
      (e[(e.Read = 1)] = "Read"),
      (e[(e.Write = 2)] = "Write"));
  })(L || (L = {})),
  (function (e) {
    ((e[(e.GetPerformance = 1)] = "GetPerformance"),
      (e[(e.SetPerformance = 2)] = "SetPerformance"),
      (e[(e.AxisData = 3)] = "AxisData"));
  })(x || (x = {})),
  (function (e) {
    ((e[(e.ADC = 0)] = "ADC"),
      (e[(e.Route = 1)] = "Route"),
      (e[(e.Calibrate = 2)] = "Calibrate"),
      (e[(e.KeyStatus = 3)] = "KeyStatus"));
  })(F || (F = {})),
  (function (e) {
    ((e[(e.GetKeyLayout = 1)] = "GetKeyLayout"),
      (e[(e.SetKeyLayout = 2)] = "SetKeyLayout"),
      (e[(e.GetKeyCode = 3)] = "GetKeyCode"),
      (e[(e.SetKeyCode = 4)] = "SetKeyCode"),
      (e[(e.GetKeyLayoutStyle = 5)] = "GetKeyLayoutStyle"),
      (e[(e.GetKeyLayoutDefault = 6)] = "GetKeyLayoutDefault"));
  })(T || (T = {})),
  (function (e) {
    ((e[(e.Layout104 = 0)] = "Layout104"),
      (e[(e.Layout87 = 1)] = "Layout87"),
      (e[(e.Layout99 = 2)] = "Layout99"),
      (e[(e.Layout68 = 3)] = "Layout68"),
      (e[(e.Layout75 = 4)] = "Layout75"),
      (e[(e.Layout84 = 5)] = "Layout84"));
  })(P || (P = {})),
  (function (e) {
    ((e[(e.R8KHz = 0)] = "R8KHz"),
      (e[(e.R4KHz = 1)] = "R4KHz"),
      (e[(e.R1KHz = 3)] = "R1KHz"),
      (e[(e.R500Hz = 4)] = "R500Hz"),
      (e[(e.R250Hz = 5)] = "R250Hz"),
      (e[(e.R125Hz = 6)] = "R125Hz"));
  })(K || (K = {})),
  (function (e) {
    ((e[(e.Config1 = 0)] = "Config1"),
      (e[(e.Config2 = 1)] = "Config2"),
      (e[(e.Config3 = 2)] = "Config3"),
      (e[(e.Config4 = 3)] = "Config4"));
  })(E || (E = {})),
  (function (e) {
    ((e[(e.Open = 0)] = "Open"), (e[(e.Close = 1)] = "Close"));
  })(B || (B = {})),
  (function (e) {
    ((e[(e.Query = 1)] = "Query"), (e[(e.QueryCurrent = 2)] = "QueryCurrent"));
  })(O || (O = {})),
  (function (e) {
    ((e[(e.GetMacroMode = 1)] = "GetMacroMode"),
      (e[(e.SetMacroMode = 2)] = "SetMacroMode"),
      (e[(e.GetMacro = 3)] = "GetMacro"),
      (e[(e.SetMacro = 4)] = "SetMacro"));
  })(k || (k = {})),
  (function (e) {
    ((e[(e.NONE = 0)] = "NONE"),
      (e[(e.DKS = 1)] = "DKS"),
      (e[(e.MPT = 2)] = "MPT"),
      (e[(e.MT = 3)] = "MT"),
      (e[(e.TGL = 4)] = "TGL"),
      (e[(e.END = 5)] = "END"),
      (e[(e.SOCD = 6)] = "SOCD"),
      (e[(e.RS = 7)] = "RS"));
  })(W || (W = {})),
  (function (e) {
    ((e[(e.Cover = 0)] = "Cover"),
      (e[(e.PriorityA = 1)] = "PriorityA"),
      (e[(e.PriorityB = 2)] = "PriorityB"),
      (e[(e.Neutral = 3)] = "Neutral"));
  })(V || (V = {})),
  (function (e) {
    ((e[(e.AppToBoot = 1)] = "AppToBoot"),
      (e[(e.Flash = 2)] = "Flash"),
      (e[(e.ValiDate = 3)] = "ValiDate"),
      (e[(e.BootToApp = 4)] = "BootToApp"));
  })(H || (H = {})),
  (function (e) {
    ((e[(e.Info = 1)] = "Info"),
      (e[(e.ImageResources = 2)] = "ImageResources"),
      (e[(e.UpgradeFlash = 3)] = "UpgradeFlash"),
      (e[(e.GIF = 4)] = "GIF"),
      (e[(e.bootAnimation = 5)] = "bootAnimation"));
  })(I || (I = {})),
  (function (e) {
    ((e[(e.Mid = 1)] = "Mid"),
      (e[(e.Open = 255)] = "Open"),
      (e[(e.Close = 0)] = "Close"));
  })(U || (U = {})),
  (function (e) {
    ((e[(e.GetVoiceParams = 1)] = "GetVoiceParams"),
      (e[(e.GetTrumpetListAndPosition = 2)] = "GetTrumpetListAndPosition"),
      (e[(e.StartVoiceUpdate = 3)] = "StartVoiceUpdate"),
      (e[(e.SendVoiceFile = 4)] = "SendVoiceFile"),
      (e[(e.StopVoiceUpdate = 5)] = "StopVoiceUpdate"),
      (e[(e.ReadVoiceInfo = 6)] = "ReadVoiceInfo"),
      (e[(e.StartReadVoiceFile = 7)] = "StartReadVoiceFile"),
      (e[(e.ReadVoiceFile = 8)] = "ReadVoiceFile"),
      (e[(e.StopReadVoiceFile = 9)] = "StopReadVoiceFile"),
      (e[(e.PlayVoiceRealTime = 10)] = "PlayVoiceRealTime"),
      (e[(e.PlayVoice = 11)] = "PlayVoice"),
      (e[(e.VoiceSpaceManagement = 12)] = "VoiceSpaceManagement"),
      (e[(e.WriteKeyVoice = 13)] = "WriteKeyVoice"),
      (e[(e.ReadKeyVoice = 14)] = "ReadKeyVoice"),
      (e[(e.ReadKeyVoiceByPosition = 15)] = "ReadKeyVoiceByPosition"));
  })(z || (z = {})),
  (function (e) {
    ((e[(e.Stop = 0)] = "Stop"),
      (e[(e.Start = 1)] = "Start"),
      (e[(e.Volume = 2)] = "Volume"));
  })(Q || (Q = {})),
  (function (e) {
    ((e[(e.Stop = 0)] = "Stop"),
      (e[(e.Start = 1)] = "Start"),
      (e[(e.TransmitDirect = 2)] = "TransmitDirect"),
      (e[(e.TransmitADPCM = 3)] = "TransmitADPCM"),
      (e[(e.RestartDirect = 4)] = "RestartDirect"),
      (e[(e.RestartADPCM = 5)] = "RestartADPCM"));
  })(q || (q = {})),
  (function (e) {
    ((e[(e.DeleteAllVoice = 1)] = "DeleteAllVoice"),
      (e[(e.DeleteAllKeyMapping = 2)] = "DeleteAllKeyMapping"),
      (e[(e.DeleteKeyMapping = 3)] = "DeleteKeyMapping"),
      (e[(e.DeleteVoiceByNumber = 4)] = "DeleteVoiceByNumber"),
      (e[(e.Defragment = 5)] = "Defragment"));
  })(_ || (_ = {})),
  (function (e) {
    ((e[(e.Success = 0)] = "Success"),
      (e[(e.UpdatingVoiceData = 1)] = "UpdatingVoiceData"),
      (e[(e.RealTimePlaying = 2)] = "RealTimePlaying"),
      (e[(e.BufferAlmostFull = 3)] = "BufferAlmostFull"),
      (e[(e.BufferAlmostEmpty = 4)] = "BufferAlmostEmpty"),
      (e[(e.BufferFull = 5)] = "BufferFull"),
      (e[(e.PeripheralFault = 255)] = "PeripheralFault"),
      (e[(e.IndexNotFound = 254)] = "IndexNotFound"),
      (e[(e.ParameterError = 253)] = "ParameterError"),
      (e[(e.ChecksumError = 252)] = "ChecksumError"),
      (e[(e.CommandRejected = 251)] = "CommandRejected"),
      (e[(e.InsufficientSpace = 250)] = "InsufficientSpace"),
      (e[(e.TidySpace = 249)] = "TidySpace"));
  })(Z || (Z = {})),
  (function (e) {
    ((e[(e.GetBasicInfo = 1)] = "GetBasicInfo"),
      (e[(e.SetSleepTime = 2)] = "SetSleepTime"),
      (e[(e.GetSleepTime = 3)] = "GetSleepTime"));
  })(j || (j = {})),
  (function (e) {
    ((e[(e.USB = 0)] = "USB"),
      (e[(e.Mode2_4G = 1)] = "Mode2_4G"),
      (e[(e.Bluetooth1 = 2)] = "Bluetooth1"),
      (e[(e.Bluetooth2 = 3)] = "Bluetooth2"),
      (e[(e.Bluetooth3 = 4)] = "Bluetooth3"));
  })(J || (J = {})),
  (function (e) {
    ((e[(e.GetPerformance = 1)] = "GetPerformance"),
      (e[(e.SetPerformance = 2)] = "SetPerformance"),
      (e[(e.CalibrateSetting = 3)] = "CalibrateSetting"),
      (e[(e.GetThreeDData = 4)] = "GetThreeDData"),
      (e[(e.KeycodesSetting = 5)] = "KeycodesSetting"),
      (e[(e.GetAxisCount = 6)] = "GetAxisCount"));
  })($ || ($ = {})),
  (function (e) {
    ((e[(e.Close = 0)] = "Close"), (e[(e.Open = 1)] = "Open"));
  })(X || (X = {})),
  (function (e) {
    ((e[(e.GetKeycode = 1)] = "GetKeycode"),
      (e[(e.SetKeycode = 2)] = "SetKeycode"));
  })(Y || (Y = {})),
  (function (e) {
    ((e[(e.NotCharging = 0)] = "NotCharging"),
      (e[(e.Charging = 1)] = "Charging"));
  })(ee || (ee = {})));
const te = 255;
var re = Object.freeze({
  __proto__: null,
  get AxisDataType() {
    return F;
  },
  get AxisLibrary() {
    return O;
  },
  get BlackoutMode() {
    return U;
  },
  get CRW() {
    return L;
  },
  get CalibrateSetting() {
    return X;
  },
  get ChargeStatusType() {
    return ee;
  },
  get CompatibilityProtocol() {
    return C;
  },
  get ConfigSwitchSetting() {
    return E;
  },
  get DeviceSetting() {
    return M;
  },
  get DeviceType() {
    return v;
  },
  get DisplayerMode() {
    return I;
  },
  get FirmwareUpgradeMode() {
    return H;
  },
  get GlobalFeature() {
    return e;
  },
  get GlobalFeatureAxisLibrary() {
    return a;
  },
  get GlobalFeatureCalibration() {
    return s;
  },
  get GlobalFeatureKeyboardLightLibrary() {
    return l;
  },
  get GlobalFeatureLightArea() {
    return c;
  },
  get GlobalFeatureLightLibrary() {
    return u;
  },
  get GlobalFeatureRateOfReturn() {
    return i;
  },
  get GlobalFeatureReset() {
    return t;
  },
  get GlobalFeatureSave() {
    return r;
  },
  get GlobalFeatureSwitchConfig() {
    return o;
  },
  get GlobalFeatureSystem() {
    return n;
  },
  get HandleProtocol() {
    return b;
  },
  get HandleSetting() {
    return N;
  },
  get HigherKeyMode() {
    return W;
  },
  get HigherKeySOCDMode() {
    return V;
  },
  get KeyLayout() {
    return T;
  },
  get KeyboardSubType() {
    return D;
  },
  get KeycodesOperation() {
    return Y;
  },
  get Layout() {
    return P;
  },
  get LightArea() {
    return d;
  },
  get LightBrightness() {
    return p;
  },
  get LightConfig() {
    return f;
  },
  get LightDir() {
    return y;
  },
  get LightDynamicMode() {
    return S;
  },
  get LightProtocol() {
    return A;
  },
  get LightSleep() {
    return w;
  },
  get LightSpeed() {
    return m;
  },
  get LightSwitch() {
    return h;
  },
  get LightType() {
    return g;
  },
  get MacroSetting() {
    return k;
  },
  get PerformanceType() {
    return x;
  },
  get Protocol() {
    return R;
  },
  RESERVE_VALUE: 255,
  get RW() {
    return G;
  },
  get ReportRate() {
    return K;
  },
  get SwitchSetting() {
    return B;
  },
  get ThreeDProtocol() {
    return $;
  },
  get ThreeModeSetting() {
    return j;
  },
  get ThreeModeType() {
    return J;
  },
  get VoicePlayControl() {
    return Q;
  },
  get VoiceRealTimeControl() {
    return q;
  },
  get VoiceSpaceControl() {
    return _;
  },
  get VoiceType() {
    return z;
  },
  get VoiceUpdateStatus() {
    return Z;
  },
});
const { Device: ne } = R,
  ie = (e) => 255 & e,
  oe = (e) => (e >> 8) & 255,
  se = (e) => [ie(e), oe(e)],
  ae = (e, t) => (t << 8) | e,
  ce = (e) => {
    const t = new Uint8Array(64).fill(0);
    return (
      e.forEach((e, r) => {
        t[r] = e;
      }),
      t
    );
  },
  ue = (e, t) => Object.keys(e).find((r) => e[r] === t),
  le = (e) => [255 & e, (e >> 8) & 255, (e >> 16) & 255, (e >> 24) & 255],
  de = (e) => {
    const t = e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24);
    return {
      status: (t >> 31) & 1,
      delay: (t >> 16) & 32767,
      keyCode: 65535 & t,
    };
  };
const { Global: fe, CustomCommand: he } = R,
  {
    ResetFactory: ge,
    SaveParam: pe,
    SystemSetting: me,
    ReportRateSetting: ye,
    ConfigSwitch: we,
    RtPrecisionQuery: Se,
    MacroSpaceInfoQuery: ve,
    CalibrationSetting: De,
    AxisLibraryQuery: Re,
    EffectAreaQuery: Me,
    ModifyDefaultAxis: be,
    DoubleLightingQuery: Ce,
    SpecialLightingQuery: Ne,
    SleepTimeQuery: Ae,
    ShakeOptimizationSwitch: Ge,
  } = e,
  Le = (e, t = "WIN") => {
    const r = n[t],
      i = L[e],
      o = [fe, me, i];
    return "Write" === e ? [...o, r] : o;
  },
  xe = (e, t = "Config1") => {
    const r = o[t],
      n = L[e],
      i = [fe, we, n];
    return "Write" === e ? [...i, r] : i;
  },
  Fe = (e, t) => {
    const r = [10, 1, L[e]];
    return "Write" === e ? [...r, ...t, 0] : r;
  };
/*!
 *  decimal.js v10.6.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var Te,
  Pe,
  Ke = 9e15,
  Ee = 1e9,
  Be = "0123456789abcdef",
  Oe =
    "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058",
  ke =
    "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789",
  We = {
    precision: 20,
    rounding: 4,
    modulo: 1,
    toExpNeg: -7,
    toExpPos: 21,
    minE: -Ke,
    maxE: Ke,
    crypto: !1,
  },
  Ve = !0,
  He = "[DecimalError] ",
  Ie = He + "Invalid argument: ",
  Ue = He + "Precision limit exceeded",
  ze = He + "crypto unavailable",
  Qe = "[object Decimal]",
  qe = Math.floor,
  _e = Math.pow,
  Ze = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
  je = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
  Je = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
  $e = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
  Xe = 1e7,
  Ye = Oe.length - 1,
  et = ke.length - 1,
  tt = { toStringTag: Qe };
function rt(e) {
  var t,
    r,
    n,
    i = e.length - 1,
    o = "",
    s = e[0];
  if (i > 0) {
    for (o += s, t = 1; t < i; t++)
      ((r = 7 - (n = e[t] + "").length) && (o += ht(r)), (o += n));
    (r = 7 - (n = (s = e[t]) + "").length) && (o += ht(r));
  } else if (0 === s) return "0";
  for (; s % 10 == 0;) s /= 10;
  return o + s;
}
function nt(e, t, r) {
  if (e !== ~~e || e < t || e > r) throw Error(Ie + e);
}
function it(e, t, r, n) {
  var i, o, s, a;
  for (o = e[0]; o >= 10; o /= 10) --t;
  return (
    --t < 0 ? ((t += 7), (i = 0)) : ((i = Math.ceil((t + 1) / 7)), (t %= 7)),
    (o = _e(10, 7 - t)),
    (a = (e[i] % o) | 0),
    null == n
      ? t < 3
        ? (0 == t ? (a = (a / 100) | 0) : 1 == t && (a = (a / 10) | 0),
          (s =
            (r < 4 && 99999 == a) ||
            (r > 3 && 49999 == a) ||
            5e4 == a ||
            0 == a))
        : (s =
            (((r < 4 && a + 1 == o) || (r > 3 && a + 1 == o / 2)) &&
              ((e[i + 1] / o / 100) | 0) == _e(10, t - 2) - 1) ||
            ((a == o / 2 || 0 == a) && !((e[i + 1] / o / 100) | 0)))
      : t < 4
        ? (0 == t
            ? (a = (a / 1e3) | 0)
            : 1 == t
              ? (a = (a / 100) | 0)
              : 2 == t && (a = (a / 10) | 0),
          (s = ((n || r < 4) && 9999 == a) || (!n && r > 3 && 4999 == a)))
        : (s =
            (((n || r < 4) && a + 1 == o) || (!n && r > 3 && a + 1 == o / 2)) &&
            ((e[i + 1] / o / 1e3) | 0) == _e(10, t - 3) - 1),
    s
  );
}
function ot(e, t, r) {
  for (var n, i, o = [0], s = 0, a = e.length; s < a;) {
    for (i = o.length; i--;) o[i] *= t;
    for (o[0] += Be.indexOf(e.charAt(s++)), n = 0; n < o.length; n++)
      o[n] > r - 1 &&
        (void 0 === o[n + 1] && (o[n + 1] = 0),
        (o[n + 1] += (o[n] / r) | 0),
        (o[n] %= r));
  }
  return o.reverse();
}
((tt.absoluteValue = tt.abs =
  function () {
    var e = new this.constructor(this);
    return (e.s < 0 && (e.s = 1), at(e));
  }),
  (tt.ceil = function () {
    return at(new this.constructor(this), this.e + 1, 2);
  }),
  (tt.clampedTo = tt.clamp =
    function (e, t) {
      var r = this,
        n = r.constructor;
      if (((e = new n(e)), (t = new n(t)), !e.s || !t.s)) return new n(NaN);
      if (e.gt(t)) throw Error(Ie + t);
      return r.cmp(e) < 0 ? e : r.cmp(t) > 0 ? t : new n(r);
    }),
  (tt.comparedTo = tt.cmp =
    function (e) {
      var t,
        r,
        n,
        i,
        o = this,
        s = o.d,
        a = (e = new o.constructor(e)).d,
        c = o.s,
        u = e.s;
      if (!s || !a)
        return c && u
          ? c !== u
            ? c
            : s === a
              ? 0
              : !s ^ (c < 0)
                ? 1
                : -1
          : NaN;
      if (!s[0] || !a[0]) return s[0] ? c : a[0] ? -u : 0;
      if (c !== u) return c;
      if (o.e !== e.e) return (o.e > e.e) ^ (c < 0) ? 1 : -1;
      for (t = 0, r = (n = s.length) < (i = a.length) ? n : i; t < r; ++t)
        if (s[t] !== a[t]) return (s[t] > a[t]) ^ (c < 0) ? 1 : -1;
      return n === i ? 0 : (n > i) ^ (c < 0) ? 1 : -1;
    }),
  (tt.cosine = tt.cos =
    function () {
      var e,
        t,
        r = this,
        n = r.constructor;
      return r.d
        ? r.d[0]
          ? ((e = n.precision),
            (t = n.rounding),
            (n.precision = e + Math.max(r.e, r.sd()) + 7),
            (n.rounding = 1),
            (r = (function (e, t) {
              var r, n, i;
              if (t.isZero()) return t;
              ((n = t.d.length),
                n < 32
                  ? (i = (1 / Mt(4, (r = Math.ceil(n / 3)))).toString())
                  : ((r = 16), (i = "2.3283064365386962890625e-10")));
              ((e.precision += r), (t = Rt(e, 1, t.times(i), new e(1))));
              for (var o = r; o--;) {
                var s = t.times(t);
                t = s.times(s).minus(s).times(8).plus(1);
              }
              return ((e.precision -= r), t);
            })(n, bt(n, r))),
            (n.precision = e),
            (n.rounding = t),
            at(2 == Pe || 3 == Pe ? r.neg() : r, e, t, !0))
          : new n(1)
        : new n(NaN);
    }),
  (tt.cubeRoot = tt.cbrt =
    function () {
      var e,
        t,
        r,
        n,
        i,
        o,
        s,
        a,
        c,
        u,
        l = this,
        d = l.constructor;
      if (!l.isFinite() || l.isZero()) return new d(l);
      for (
        Ve = !1,
          (o = l.s * _e(l.s * l, 1 / 3)) && Math.abs(o) != 1 / 0
            ? (n = new d(o.toString()))
            : ((r = rt(l.d)),
              (o = ((e = l.e) - r.length + 1) % 3) &&
                (r += 1 == o || -2 == o ? "0" : "00"),
              (o = _e(r, 1 / 3)),
              (e = qe((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2))),
              ((n = new d(
                (r =
                  o == 1 / 0
                    ? "5e" + e
                    : (r = o.toExponential()).slice(0, r.indexOf("e") + 1) + e),
              )).s = l.s)),
          s = (e = d.precision) + 3;
        ;
      )
        if (
          ((u = (c = (a = n).times(a).times(a)).plus(l)),
          (n = st(u.plus(l).times(a), u.plus(c), s + 2, 1)),
          rt(a.d).slice(0, s) === (r = rt(n.d)).slice(0, s))
        ) {
          if ("9999" != (r = r.slice(s - 3, s + 1)) && (i || "4999" != r)) {
            (+r && (+r.slice(1) || "5" != r.charAt(0))) ||
              (at(n, e + 1, 1), (t = !n.times(n).times(n).eq(l)));
            break;
          }
          if (!i && (at(a, e + 1, 0), a.times(a).times(a).eq(l))) {
            n = a;
            break;
          }
          ((s += 4), (i = 1));
        }
      return ((Ve = !0), at(n, e, d.rounding, t));
    }),
  (tt.decimalPlaces = tt.dp =
    function () {
      var e,
        t = this.d,
        r = NaN;
      if (t) {
        if (((r = 7 * ((e = t.length - 1) - qe(this.e / 7))), (e = t[e])))
          for (; e % 10 == 0; e /= 10) r--;
        r < 0 && (r = 0);
      }
      return r;
    }),
  (tt.dividedBy = tt.div =
    function (e) {
      return st(this, new this.constructor(e));
    }),
  (tt.dividedToIntegerBy = tt.divToInt =
    function (e) {
      var t = this.constructor;
      return at(st(this, new t(e), 0, 1, 1), t.precision, t.rounding);
    }),
  (tt.equals = tt.eq =
    function (e) {
      return 0 === this.cmp(e);
    }),
  (tt.floor = function () {
    return at(new this.constructor(this), this.e + 1, 3);
  }),
  (tt.greaterThan = tt.gt =
    function (e) {
      return this.cmp(e) > 0;
    }),
  (tt.greaterThanOrEqualTo = tt.gte =
    function (e) {
      var t = this.cmp(e);
      return 1 == t || 0 === t;
    }),
  (tt.hyperbolicCosine = tt.cosh =
    function () {
      var e,
        t,
        r,
        n,
        i,
        o = this,
        s = o.constructor,
        a = new s(1);
      if (!o.isFinite()) return new s(o.s ? 1 / 0 : NaN);
      if (o.isZero()) return a;
      ((r = s.precision),
        (n = s.rounding),
        (s.precision = r + Math.max(o.e, o.sd()) + 4),
        (s.rounding = 1),
        (i = o.d.length) < 32
          ? (t = (1 / Mt(4, (e = Math.ceil(i / 3)))).toString())
          : ((e = 16), (t = "2.3283064365386962890625e-10")),
        (o = Rt(s, 1, o.times(t), new s(1), !0)));
      for (var c, u = e, l = new s(8); u--;)
        ((c = o.times(o)), (o = a.minus(c.times(l.minus(c.times(l))))));
      return at(o, (s.precision = r), (s.rounding = n), !0);
    }),
  (tt.hyperbolicSine = tt.sinh =
    function () {
      var e,
        t,
        r,
        n,
        i = this,
        o = i.constructor;
      if (!i.isFinite() || i.isZero()) return new o(i);
      if (
        ((t = o.precision),
        (r = o.rounding),
        (o.precision = t + Math.max(i.e, i.sd()) + 4),
        (o.rounding = 1),
        (n = i.d.length) < 3)
      )
        i = Rt(o, 2, i, i, !0);
      else {
        ((e = (e = 1.4 * Math.sqrt(n)) > 16 ? 16 : 0 | e),
          (i = Rt(o, 2, (i = i.times(1 / Mt(5, e))), i, !0)));
        for (var s, a = new o(5), c = new o(16), u = new o(20); e--;)
          ((s = i.times(i)),
            (i = i.times(a.plus(s.times(c.times(s).plus(u))))));
      }
      return ((o.precision = t), (o.rounding = r), at(i, t, r, !0));
    }),
  (tt.hyperbolicTangent = tt.tanh =
    function () {
      var e,
        t,
        r = this,
        n = r.constructor;
      return r.isFinite()
        ? r.isZero()
          ? new n(r)
          : ((e = n.precision),
            (t = n.rounding),
            (n.precision = e + 7),
            (n.rounding = 1),
            st(r.sinh(), r.cosh(), (n.precision = e), (n.rounding = t)))
        : new n(r.s);
    }),
  (tt.inverseCosine = tt.acos =
    function () {
      var e = this,
        t = e.constructor,
        r = e.abs().cmp(1),
        n = t.precision,
        i = t.rounding;
      return -1 !== r
        ? 0 === r
          ? e.isNeg()
            ? dt(t, n, i)
            : new t(0)
          : new t(NaN)
        : e.isZero()
          ? dt(t, n + 4, i).times(0.5)
          : ((t.precision = n + 6),
            (t.rounding = 1),
            (e = new t(1).minus(e).div(e.plus(1)).sqrt().atan()),
            (t.precision = n),
            (t.rounding = i),
            e.times(2));
    }),
  (tt.inverseHyperbolicCosine = tt.acosh =
    function () {
      var e,
        t,
        r = this,
        n = r.constructor;
      return r.lte(1)
        ? new n(r.eq(1) ? 0 : NaN)
        : r.isFinite()
          ? ((e = n.precision),
            (t = n.rounding),
            (n.precision = e + Math.max(Math.abs(r.e), r.sd()) + 4),
            (n.rounding = 1),
            (Ve = !1),
            (r = r.times(r).minus(1).sqrt().plus(r)),
            (Ve = !0),
            (n.precision = e),
            (n.rounding = t),
            r.ln())
          : new n(r);
    }),
  (tt.inverseHyperbolicSine = tt.asinh =
    function () {
      var e,
        t,
        r = this,
        n = r.constructor;
      return !r.isFinite() || r.isZero()
        ? new n(r)
        : ((e = n.precision),
          (t = n.rounding),
          (n.precision = e + 2 * Math.max(Math.abs(r.e), r.sd()) + 6),
          (n.rounding = 1),
          (Ve = !1),
          (r = r.times(r).plus(1).sqrt().plus(r)),
          (Ve = !0),
          (n.precision = e),
          (n.rounding = t),
          r.ln());
    }),
  (tt.inverseHyperbolicTangent = tt.atanh =
    function () {
      var e,
        t,
        r,
        n,
        i = this,
        o = i.constructor;
      return i.isFinite()
        ? i.e >= 0
          ? new o(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN)
          : ((e = o.precision),
            (t = o.rounding),
            (n = i.sd()),
            Math.max(n, e) < 2 * -i.e - 1
              ? at(new o(i), e, t, !0)
              : ((o.precision = r = n - i.e),
                (i = st(i.plus(1), new o(1).minus(i), r + e, 1)),
                (o.precision = e + 4),
                (o.rounding = 1),
                (i = i.ln()),
                (o.precision = e),
                (o.rounding = t),
                i.times(0.5)))
        : new o(NaN);
    }),
  (tt.inverseSine = tt.asin =
    function () {
      var e,
        t,
        r,
        n,
        i = this,
        o = i.constructor;
      return i.isZero()
        ? new o(i)
        : ((t = i.abs().cmp(1)),
          (r = o.precision),
          (n = o.rounding),
          -1 !== t
            ? 0 === t
              ? (((e = dt(o, r + 4, n).times(0.5)).s = i.s), e)
              : new o(NaN)
            : ((o.precision = r + 6),
              (o.rounding = 1),
              (i = i.div(new o(1).minus(i.times(i)).sqrt().plus(1)).atan()),
              (o.precision = r),
              (o.rounding = n),
              i.times(2)));
    }),
  (tt.inverseTangent = tt.atan =
    function () {
      var e,
        t,
        r,
        n,
        i,
        o,
        s,
        a,
        c,
        u = this,
        l = u.constructor,
        d = l.precision,
        f = l.rounding;
      if (u.isFinite()) {
        if (u.isZero()) return new l(u);
        if (u.abs().eq(1) && d + 4 <= et)
          return (((s = dt(l, d + 4, f).times(0.25)).s = u.s), s);
      } else {
        if (!u.s) return new l(NaN);
        if (d + 4 <= et) return (((s = dt(l, d + 4, f).times(0.5)).s = u.s), s);
      }
      for (
        l.precision = a = d + 10,
          l.rounding = 1,
          e = r = Math.min(28, (a / 7 + 2) | 0);
        e;
        --e
      )
        u = u.div(u.times(u).plus(1).sqrt().plus(1));
      for (
        Ve = !1,
          t = Math.ceil(a / 7),
          n = 1,
          c = u.times(u),
          s = new l(u),
          i = u;
        -1 !== e;
      )
        if (
          ((i = i.times(c)),
          (o = s.minus(i.div((n += 2)))),
          (i = i.times(c)),
          void 0 !== (s = o.plus(i.div((n += 2)))).d[t])
        )
          for (e = t; s.d[e] === o.d[e] && e--;);
      return (
        r && (s = s.times(2 << (r - 1))),
        (Ve = !0),
        at(s, (l.precision = d), (l.rounding = f), !0)
      );
    }),
  (tt.isFinite = function () {
    return !!this.d;
  }),
  (tt.isInteger = tt.isInt =
    function () {
      return !!this.d && qe(this.e / 7) > this.d.length - 2;
    }),
  (tt.isNaN = function () {
    return !this.s;
  }),
  (tt.isNegative = tt.isNeg =
    function () {
      return this.s < 0;
    }),
  (tt.isPositive = tt.isPos =
    function () {
      return this.s > 0;
    }),
  (tt.isZero = function () {
    return !!this.d && 0 === this.d[0];
  }),
  (tt.lessThan = tt.lt =
    function (e) {
      return this.cmp(e) < 0;
    }),
  (tt.lessThanOrEqualTo = tt.lte =
    function (e) {
      return this.cmp(e) < 1;
    }),
  (tt.logarithm = tt.log =
    function (e) {
      var t,
        r,
        n,
        i,
        o,
        s,
        a,
        c,
        u = this,
        l = u.constructor,
        d = l.precision,
        f = l.rounding;
      if (null == e) ((e = new l(10)), (t = !0));
      else {
        if (((r = (e = new l(e)).d), e.s < 0 || !r || !r[0] || e.eq(1)))
          return new l(NaN);
        t = e.eq(10);
      }
      if (((r = u.d), u.s < 0 || !r || !r[0] || u.eq(1)))
        return new l(r && !r[0] ? -1 / 0 : 1 != u.s ? NaN : r ? 0 : 1 / 0);
      if (t)
        if (r.length > 1) o = !0;
        else {
          for (i = r[0]; i % 10 == 0;) i /= 10;
          o = 1 !== i;
        }
      if (
        ((Ve = !1),
        (s = wt(u, (a = d + 5))),
        (n = t ? lt(l, a + 10) : wt(e, a)),
        it((c = st(s, n, a, 1)).d, (i = d), f))
      )
        do {
          if (
            ((s = wt(u, (a += 10))),
            (n = t ? lt(l, a + 10) : wt(e, a)),
            (c = st(s, n, a, 1)),
            !o)
          ) {
            +rt(c.d).slice(i + 1, i + 15) + 1 == 1e14 && (c = at(c, d + 1, 0));
            break;
          }
        } while (it(c.d, (i += 10), f));
      return ((Ve = !0), at(c, d, f));
    }),
  (tt.minus = tt.sub =
    function (e) {
      var t,
        r,
        n,
        i,
        o,
        s,
        a,
        c,
        u,
        l,
        d,
        f,
        h = this,
        g = h.constructor;
      if (((e = new g(e)), !h.d || !e.d))
        return (
          h.s && e.s
            ? h.d
              ? (e.s = -e.s)
              : (e = new g(e.d || h.s !== e.s ? h : NaN))
            : (e = new g(NaN)),
          e
        );
      if (h.s != e.s) return ((e.s = -e.s), h.plus(e));
      if (
        ((u = h.d),
        (f = e.d),
        (a = g.precision),
        (c = g.rounding),
        !u[0] || !f[0])
      ) {
        if (f[0]) e.s = -e.s;
        else {
          if (!u[0]) return new g(3 === c ? -0 : 0);
          e = new g(h);
        }
        return Ve ? at(e, a, c) : e;
      }
      if (
        ((r = qe(e.e / 7)), (l = qe(h.e / 7)), (u = u.slice()), (o = l - r))
      ) {
        for (
          (d = o < 0)
            ? ((t = u), (o = -o), (s = f.length))
            : ((t = f), (r = l), (s = u.length)),
            o > (n = Math.max(Math.ceil(a / 7), s) + 2) &&
              ((o = n), (t.length = 1)),
            t.reverse(),
            n = o;
          n--;
        )
          t.push(0);
        t.reverse();
      } else {
        for (
          (d = (n = u.length) < (s = f.length)) && (s = n), n = 0;
          n < s;
          n++
        )
          if (u[n] != f[n]) {
            d = u[n] < f[n];
            break;
          }
        o = 0;
      }
      for (
        d && ((t = u), (u = f), (f = t), (e.s = -e.s)),
          s = u.length,
          n = f.length - s;
        n > 0;
        --n
      )
        u[s++] = 0;
      for (n = f.length; n > o;) {
        if (u[--n] < f[n]) {
          for (i = n; i && 0 === u[--i];) u[i] = Xe - 1;
          (--u[i], (u[n] += Xe));
        }
        u[n] -= f[n];
      }
      for (; 0 === u[--s];) u.pop();
      for (; 0 === u[0]; u.shift()) --r;
      return u[0]
        ? ((e.d = u), (e.e = ut(u, r)), Ve ? at(e, a, c) : e)
        : new g(3 === c ? -0 : 0);
    }),
  (tt.modulo = tt.mod =
    function (e) {
      var t,
        r = this,
        n = r.constructor;
      return (
        (e = new n(e)),
        !r.d || !e.s || (e.d && !e.d[0])
          ? new n(NaN)
          : !e.d || (r.d && !r.d[0])
            ? at(new n(r), n.precision, n.rounding)
            : ((Ve = !1),
              9 == n.modulo
                ? ((t = st(r, e.abs(), 0, 3, 1)).s *= e.s)
                : (t = st(r, e, 0, n.modulo, 1)),
              (t = t.times(e)),
              (Ve = !0),
              r.minus(t))
      );
    }),
  (tt.naturalExponential = tt.exp =
    function () {
      return yt(this);
    }),
  (tt.naturalLogarithm = tt.ln =
    function () {
      return wt(this);
    }),
  (tt.negated = tt.neg =
    function () {
      var e = new this.constructor(this);
      return ((e.s = -e.s), at(e));
    }),
  (tt.plus = tt.add =
    function (e) {
      var t,
        r,
        n,
        i,
        o,
        s,
        a,
        c,
        u,
        l,
        d = this,
        f = d.constructor;
      if (((e = new f(e)), !d.d || !e.d))
        return (
          d.s && e.s
            ? d.d || (e = new f(e.d || d.s === e.s ? d : NaN))
            : (e = new f(NaN)),
          e
        );
      if (d.s != e.s) return ((e.s = -e.s), d.minus(e));
      if (
        ((u = d.d),
        (l = e.d),
        (a = f.precision),
        (c = f.rounding),
        !u[0] || !l[0])
      )
        return (l[0] || (e = new f(d)), Ve ? at(e, a, c) : e);
      if (
        ((o = qe(d.e / 7)), (n = qe(e.e / 7)), (u = u.slice()), (i = o - n))
      ) {
        for (
          i < 0
            ? ((r = u), (i = -i), (s = l.length))
            : ((r = l), (n = o), (s = u.length)),
            i > (s = (o = Math.ceil(a / 7)) > s ? o + 1 : s + 1) &&
              ((i = s), (r.length = 1)),
            r.reverse();
          i--;
        )
          r.push(0);
        r.reverse();
      }
      for (
        (s = u.length) - (i = l.length) < 0 &&
          ((i = s), (r = l), (l = u), (u = r)),
          t = 0;
        i;
      )
        ((t = ((u[--i] = u[i] + l[i] + t) / Xe) | 0), (u[i] %= Xe));
      for (t && (u.unshift(t), ++n), s = u.length; 0 == u[--s];) u.pop();
      return ((e.d = u), (e.e = ut(u, n)), Ve ? at(e, a, c) : e);
    }),
  (tt.precision = tt.sd =
    function (e) {
      var t,
        r = this;
      if (void 0 !== e && e !== !!e && 1 !== e && 0 !== e) throw Error(Ie + e);
      return (
        r.d ? ((t = ft(r.d)), e && r.e + 1 > t && (t = r.e + 1)) : (t = NaN),
        t
      );
    }),
  (tt.round = function () {
    var e = this,
      t = e.constructor;
    return at(new t(e), e.e + 1, t.rounding);
  }),
  (tt.sine = tt.sin =
    function () {
      var e,
        t,
        r = this,
        n = r.constructor;
      return r.isFinite()
        ? r.isZero()
          ? new n(r)
          : ((e = n.precision),
            (t = n.rounding),
            (n.precision = e + Math.max(r.e, r.sd()) + 7),
            (n.rounding = 1),
            (r = (function (e, t) {
              var r,
                n = t.d.length;
              if (n < 3) return t.isZero() ? t : Rt(e, 2, t, t);
              ((r = (r = 1.4 * Math.sqrt(n)) > 16 ? 16 : 0 | r),
                (t = t.times(1 / Mt(5, r))),
                (t = Rt(e, 2, t, t)));
              for (var i, o = new e(5), s = new e(16), a = new e(20); r--;)
                ((i = t.times(t)),
                  (t = t.times(o.plus(i.times(s.times(i).minus(a))))));
              return t;
            })(n, bt(n, r))),
            (n.precision = e),
            (n.rounding = t),
            at(Pe > 2 ? r.neg() : r, e, t, !0))
        : new n(NaN);
    }),
  (tt.squareRoot = tt.sqrt =
    function () {
      var e,
        t,
        r,
        n,
        i,
        o,
        s = this,
        a = s.d,
        c = s.e,
        u = s.s,
        l = s.constructor;
      if (1 !== u || !a || !a[0])
        return new l(!u || (u < 0 && (!a || a[0])) ? NaN : a ? s : 1 / 0);
      for (
        Ve = !1,
          0 == (u = Math.sqrt(+s)) || u == 1 / 0
            ? (((t = rt(a)).length + c) % 2 == 0 && (t += "0"),
              (u = Math.sqrt(t)),
              (c = qe((c + 1) / 2) - (c < 0 || c % 2)),
              (n = new l(
                (t =
                  u == 1 / 0
                    ? "5e" + c
                    : (t = u.toExponential()).slice(0, t.indexOf("e") + 1) + c),
              )))
            : (n = new l(u.toString())),
          r = (c = l.precision) + 3;
        ;
      )
        if (
          ((n = (o = n).plus(st(s, o, r + 2, 1)).times(0.5)),
          rt(o.d).slice(0, r) === (t = rt(n.d)).slice(0, r))
        ) {
          if ("9999" != (t = t.slice(r - 3, r + 1)) && (i || "4999" != t)) {
            (+t && (+t.slice(1) || "5" != t.charAt(0))) ||
              (at(n, c + 1, 1), (e = !n.times(n).eq(s)));
            break;
          }
          if (!i && (at(o, c + 1, 0), o.times(o).eq(s))) {
            n = o;
            break;
          }
          ((r += 4), (i = 1));
        }
      return ((Ve = !0), at(n, c, l.rounding, e));
    }),
  (tt.tangent = tt.tan =
    function () {
      var e,
        t,
        r = this,
        n = r.constructor;
      return r.isFinite()
        ? r.isZero()
          ? new n(r)
          : ((e = n.precision),
            (t = n.rounding),
            (n.precision = e + 10),
            (n.rounding = 1),
            ((r = r.sin()).s = 1),
            (r = st(r, new n(1).minus(r.times(r)).sqrt(), e + 10, 0)),
            (n.precision = e),
            (n.rounding = t),
            at(2 == Pe || 4 == Pe ? r.neg() : r, e, t, !0))
        : new n(NaN);
    }),
  (tt.times = tt.mul =
    function (e) {
      var t,
        r,
        n,
        i,
        o,
        s,
        a,
        c,
        u,
        l = this,
        d = l.constructor,
        f = l.d,
        h = (e = new d(e)).d;
      if (((e.s *= l.s), !(f && f[0] && h && h[0])))
        return new d(
          !e.s || (f && !f[0] && !h) || (h && !h[0] && !f)
            ? NaN
            : f && h
              ? 0 * e.s
              : e.s / 0,
        );
      for (
        r = qe(l.e / 7) + qe(e.e / 7),
          (c = f.length) < (u = h.length) &&
            ((o = f), (f = h), (h = o), (s = c), (c = u), (u = s)),
          o = [],
          n = s = c + u;
        n--;
      )
        o.push(0);
      for (n = u; --n >= 0;) {
        for (t = 0, i = c + n; i > n;)
          ((a = o[i] + h[n] * f[i - n - 1] + t),
            (o[i--] = (a % Xe) | 0),
            (t = (a / Xe) | 0));
        o[i] = ((o[i] + t) % Xe) | 0;
      }
      for (; !o[--s];) o.pop();
      return (
        t ? ++r : o.shift(),
        (e.d = o),
        (e.e = ut(o, r)),
        Ve ? at(e, d.precision, d.rounding) : e
      );
    }),
  (tt.toBinary = function (e, t) {
    return Ct(this, 2, e, t);
  }),
  (tt.toDecimalPlaces = tt.toDP =
    function (e, t) {
      var r = this,
        n = r.constructor;
      return (
        (r = new n(r)),
        void 0 === e
          ? r
          : (nt(e, 0, Ee),
            void 0 === t ? (t = n.rounding) : nt(t, 0, 8),
            at(r, e + r.e + 1, t))
      );
    }),
  (tt.toExponential = function (e, t) {
    var r,
      n = this,
      i = n.constructor;
    return (
      void 0 === e
        ? (r = ct(n, !0))
        : (nt(e, 0, Ee),
          void 0 === t ? (t = i.rounding) : nt(t, 0, 8),
          (r = ct((n = at(new i(n), e + 1, t)), !0, e + 1))),
      n.isNeg() && !n.isZero() ? "-" + r : r
    );
  }),
  (tt.toFixed = function (e, t) {
    var r,
      n,
      i = this,
      o = i.constructor;
    return (
      void 0 === e
        ? (r = ct(i))
        : (nt(e, 0, Ee),
          void 0 === t ? (t = o.rounding) : nt(t, 0, 8),
          (r = ct((n = at(new o(i), e + i.e + 1, t)), !1, e + n.e + 1))),
      i.isNeg() && !i.isZero() ? "-" + r : r
    );
  }),
  (tt.toFraction = function (e) {
    var t,
      r,
      n,
      i,
      o,
      s,
      a,
      c,
      u,
      l,
      d,
      f,
      h = this,
      g = h.d,
      p = h.constructor;
    if (!g) return new p(h);
    if (
      ((u = r = new p(1)),
      (n = c = new p(0)),
      (s = (o = (t = new p(n)).e = ft(g) - h.e - 1) % 7),
      (t.d[0] = _e(10, s < 0 ? 7 + s : s)),
      null == e)
    )
      e = o > 0 ? t : u;
    else {
      if (!(a = new p(e)).isInt() || a.lt(u)) throw Error(Ie + a);
      e = a.gt(t) ? (o > 0 ? t : u) : a;
    }
    for (
      Ve = !1,
        a = new p(rt(g)),
        l = p.precision,
        p.precision = o = 7 * g.length * 2;
      (d = st(a, t, 0, 1, 1)), 1 != (i = r.plus(d.times(n))).cmp(e);
    )
      ((r = n),
        (n = i),
        (i = u),
        (u = c.plus(d.times(i))),
        (c = i),
        (i = t),
        (t = a.minus(d.times(i))),
        (a = i));
    return (
      (i = st(e.minus(r), n, 0, 1, 1)),
      (c = c.plus(i.times(u))),
      (r = r.plus(i.times(n))),
      (c.s = u.s = h.s),
      (f =
        st(u, n, o, 1)
          .minus(h)
          .abs()
          .cmp(st(c, r, o, 1).minus(h).abs()) < 1
          ? [u, n]
          : [c, r]),
      (p.precision = l),
      (Ve = !0),
      f
    );
  }),
  (tt.toHexadecimal = tt.toHex =
    function (e, t) {
      return Ct(this, 16, e, t);
    }),
  (tt.toNearest = function (e, t) {
    var r = this,
      n = r.constructor;
    if (((r = new n(r)), null == e)) {
      if (!r.d) return r;
      ((e = new n(1)), (t = n.rounding));
    } else {
      if (((e = new n(e)), void 0 === t ? (t = n.rounding) : nt(t, 0, 8), !r.d))
        return e.s ? r : e;
      if (!e.d) return (e.s && (e.s = r.s), e);
    }
    return (
      e.d[0]
        ? ((Ve = !1), (r = st(r, e, 0, t, 1).times(e)), (Ve = !0), at(r))
        : ((e.s = r.s), (r = e)),
      r
    );
  }),
  (tt.toNumber = function () {
    return +this;
  }),
  (tt.toOctal = function (e, t) {
    return Ct(this, 8, e, t);
  }),
  (tt.toPower = tt.pow =
    function (e) {
      var t,
        r,
        n,
        i,
        o,
        s,
        a = this,
        c = a.constructor,
        u = +(e = new c(e));
      if (!(a.d && e.d && a.d[0] && e.d[0])) return new c(_e(+a, u));
      if ((a = new c(a)).eq(1)) return a;
      if (((n = c.precision), (o = c.rounding), e.eq(1))) return at(a, n, o);
      if (
        (t = qe(e.e / 7)) >= e.d.length - 1 &&
        (r = u < 0 ? -u : u) <= 9007199254740991
      )
        return ((i = gt(c, a, r, n)), e.s < 0 ? new c(1).div(i) : at(i, n, o));
      if ((s = a.s) < 0) {
        if (t < e.d.length - 1) return new c(NaN);
        if ((1 & e.d[t] || (s = 1), 0 == a.e && 1 == a.d[0] && 1 == a.d.length))
          return ((a.s = s), a);
      }
      return (t =
        0 != (r = _e(+a, u)) && isFinite(r)
          ? new c(r + "").e
          : qe(u * (Math.log("0." + rt(a.d)) / Math.LN10 + a.e + 1))) >
        c.maxE + 1 || t < c.minE - 1
        ? new c(t > 0 ? s / 0 : 0)
        : ((Ve = !1),
          (c.rounding = a.s = 1),
          (r = Math.min(12, (t + "").length)),
          (i = yt(e.times(wt(a, n + r)), n)).d &&
            it((i = at(i, n + 5, 1)).d, n, o) &&
            ((t = n + 10),
            +rt((i = at(yt(e.times(wt(a, t + r)), t), t + 5, 1)).d).slice(
              n + 1,
              n + 15,
            ) +
              1 ==
              1e14 && (i = at(i, n + 1, 0))),
          (i.s = s),
          (Ve = !0),
          (c.rounding = o),
          at(i, n, o));
    }),
  (tt.toPrecision = function (e, t) {
    var r,
      n = this,
      i = n.constructor;
    return (
      void 0 === e
        ? (r = ct(n, n.e <= i.toExpNeg || n.e >= i.toExpPos))
        : (nt(e, 1, Ee),
          void 0 === t ? (t = i.rounding) : nt(t, 0, 8),
          (r = ct((n = at(new i(n), e, t)), e <= n.e || n.e <= i.toExpNeg, e))),
      n.isNeg() && !n.isZero() ? "-" + r : r
    );
  }),
  (tt.toSignificantDigits = tt.toSD =
    function (e, t) {
      var r = this.constructor;
      return (
        void 0 === e
          ? ((e = r.precision), (t = r.rounding))
          : (nt(e, 1, Ee), void 0 === t ? (t = r.rounding) : nt(t, 0, 8)),
        at(new r(this), e, t)
      );
    }),
  (tt.toString = function () {
    var e = this,
      t = e.constructor,
      r = ct(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
    return e.isNeg() && !e.isZero() ? "-" + r : r;
  }),
  (tt.truncated = tt.trunc =
    function () {
      return at(new this.constructor(this), this.e + 1, 1);
    }),
  (tt.valueOf = tt.toJSON =
    function () {
      var e = this,
        t = e.constructor,
        r = ct(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
      return e.isNeg() ? "-" + r : r;
    }));
var st = (function () {
  function e(e, t, r) {
    var n,
      i = 0,
      o = e.length;
    for (e = e.slice(); o--;)
      ((n = e[o] * t + i), (e[o] = (n % r) | 0), (i = (n / r) | 0));
    return (i && e.unshift(i), e);
  }
  function t(e, t, r, n) {
    var i, o;
    if (r != n) o = r > n ? 1 : -1;
    else
      for (i = o = 0; i < r; i++)
        if (e[i] != t[i]) {
          o = e[i] > t[i] ? 1 : -1;
          break;
        }
    return o;
  }
  function r(e, t, r, n) {
    for (var i = 0; r--;)
      ((e[r] -= i), (i = e[r] < t[r] ? 1 : 0), (e[r] = i * n + e[r] - t[r]));
    for (; !e[0] && e.length > 1;) e.shift();
  }
  return function (n, i, o, s, a, c) {
    var u,
      l,
      d,
      f,
      h,
      g,
      p,
      m,
      y,
      w,
      S,
      v,
      D,
      R,
      M,
      b,
      C,
      N,
      A,
      G,
      L = n.constructor,
      x = n.s == i.s ? 1 : -1,
      F = n.d,
      T = i.d;
    if (!(F && F[0] && T && T[0]))
      return new L(
        n.s && i.s && (F ? !T || F[0] != T[0] : T)
          ? (F && 0 == F[0]) || !T
            ? 0 * x
            : x / 0
          : NaN,
      );
    for (
      c
        ? ((h = 1), (l = n.e - i.e))
        : ((c = Xe), (h = 7), (l = qe(n.e / h) - qe(i.e / h))),
        A = T.length,
        C = F.length,
        w = (y = new L(x)).d = [],
        d = 0;
      T[d] == (F[d] || 0);
      d++
    );
    if (
      (T[d] > (F[d] || 0) && l--,
      null == o
        ? ((R = o = L.precision), (s = L.rounding))
        : (R = a ? o + (n.e - i.e) + 1 : o),
      R < 0)
    )
      (w.push(1), (g = !0));
    else {
      if (((R = (R / h + 2) | 0), (d = 0), 1 == A)) {
        for (f = 0, T = T[0], R++; (d < C || f) && R--; d++)
          ((M = f * c + (F[d] || 0)), (w[d] = (M / T) | 0), (f = (M % T) | 0));
        g = f || d < C;
      } else {
        for (
          (f = (c / (T[0] + 1)) | 0) > 1 &&
            ((T = e(T, f, c)),
            (F = e(F, f, c)),
            (A = T.length),
            (C = F.length)),
            b = A,
            v = (S = F.slice(0, A)).length;
          v < A;
        )
          S[v++] = 0;
        ((G = T.slice()).unshift(0), (N = T[0]), T[1] >= c / 2 && ++N);
        do {
          ((f = 0),
            (u = t(T, S, A, v)) < 0
              ? ((D = S[0]),
                A != v && (D = D * c + (S[1] || 0)),
                (f = (D / N) | 0) > 1
                  ? (f >= c && (f = c - 1),
                    1 ==
                      (u = t(
                        (p = e(T, f, c)),
                        S,
                        (m = p.length),
                        (v = S.length),
                      )) && (f--, r(p, A < m ? G : T, m, c)))
                  : (0 == f && (u = f = 1), (p = T.slice())),
                (m = p.length) < v && p.unshift(0),
                r(S, p, v, c),
                -1 == u &&
                  (u = t(T, S, A, (v = S.length))) < 1 &&
                  (f++, r(S, A < v ? G : T, v, c)),
                (v = S.length))
              : 0 === u && (f++, (S = [0])),
            (w[d++] = f),
            u && S[0] ? (S[v++] = F[b] || 0) : ((S = [F[b]]), (v = 1)));
        } while ((b++ < C || void 0 !== S[0]) && R--);
        g = void 0 !== S[0];
      }
      w[0] || w.shift();
    }
    if (1 == h) ((y.e = l), (Te = g));
    else {
      for (d = 1, f = w[0]; f >= 10; f /= 10) d++;
      ((y.e = d + l * h - 1), at(y, a ? o + y.e + 1 : o, s, g));
    }
    return y;
  };
})();
function at(e, t, r, n) {
  var i,
    o,
    s,
    a,
    c,
    u,
    l,
    d,
    f,
    h = e.constructor;
  e: if (null != t) {
    if (!(d = e.d)) return e;
    for (i = 1, a = d[0]; a >= 10; a /= 10) i++;
    if ((o = t - i) < 0)
      ((o += 7),
        (s = t),
        (c = (((l = d[(f = 0)]) / _e(10, i - s - 1)) % 10) | 0));
    else if ((f = Math.ceil((o + 1) / 7)) >= (a = d.length)) {
      if (!n) break e;
      for (; a++ <= f;) d.push(0);
      ((l = c = 0), (i = 1), (s = (o %= 7) - 7 + 1));
    } else {
      for (l = a = d[f], i = 1; a >= 10; a /= 10) i++;
      c = (s = (o %= 7) - 7 + i) < 0 ? 0 : ((l / _e(10, i - s - 1)) % 10) | 0;
    }
    if (
      ((n =
        n ||
        t < 0 ||
        void 0 !== d[f + 1] ||
        (s < 0 ? l : l % _e(10, i - s - 1))),
      (u =
        r < 4
          ? (c || n) && (0 == r || r == (e.s < 0 ? 3 : 2))
          : c > 5 ||
            (5 == c &&
              (4 == r ||
                n ||
                (6 == r &&
                  ((o > 0 ? (s > 0 ? l / _e(10, i - s) : 0) : d[f - 1]) % 10) &
                    1) ||
                r == (e.s < 0 ? 8 : 7)))),
      t < 1 || !d[0])
    )
      return (
        (d.length = 0),
        u
          ? ((t -= e.e + 1),
            (d[0] = _e(10, (7 - (t % 7)) % 7)),
            (e.e = -t || 0))
          : (d[0] = e.e = 0),
        e
      );
    if (
      (0 == o
        ? ((d.length = f), (a = 1), f--)
        : ((d.length = f + 1),
          (a = _e(10, 7 - o)),
          (d[f] = s > 0 ? (((l / _e(10, i - s)) % _e(10, s)) | 0) * a : 0)),
      u)
    )
      for (;;) {
        if (0 == f) {
          for (o = 1, s = d[0]; s >= 10; s /= 10) o++;
          for (s = d[0] += a, a = 1; s >= 10; s /= 10) a++;
          o != a && (e.e++, d[0] == Xe && (d[0] = 1));
          break;
        }
        if (((d[f] += a), d[f] != Xe)) break;
        ((d[f--] = 0), (a = 1));
      }
    for (o = d.length; 0 === d[--o];) d.pop();
  }
  return (
    Ve &&
      (e.e > h.maxE
        ? ((e.d = null), (e.e = NaN))
        : e.e < h.minE && ((e.e = 0), (e.d = [0]))),
    e
  );
}
function ct(e, t, r) {
  if (!e.isFinite()) return St(e);
  var n,
    i = e.e,
    o = rt(e.d),
    s = o.length;
  return (
    t
      ? (r && (n = r - s) > 0
          ? (o = o.charAt(0) + "." + o.slice(1) + ht(n))
          : s > 1 && (o = o.charAt(0) + "." + o.slice(1)),
        (o = o + (e.e < 0 ? "e" : "e+") + e.e))
      : i < 0
        ? ((o = "0." + ht(-i - 1) + o), r && (n = r - s) > 0 && (o += ht(n)))
        : i >= s
          ? ((o += ht(i + 1 - s)),
            r && (n = r - i - 1) > 0 && (o = o + "." + ht(n)))
          : ((n = i + 1) < s && (o = o.slice(0, n) + "." + o.slice(n)),
            r && (n = r - s) > 0 && (i + 1 === s && (o += "."), (o += ht(n)))),
    o
  );
}
function ut(e, t) {
  var r = e[0];
  for (t *= 7; r >= 10; r /= 10) t++;
  return t;
}
function lt(e, t, r) {
  if (t > Ye) throw ((Ve = !0), r && (e.precision = r), Error(Ue));
  return at(new e(Oe), t, 1, !0);
}
function dt(e, t, r) {
  if (t > et) throw Error(Ue);
  return at(new e(ke), t, r, !0);
}
function ft(e) {
  var t = e.length - 1,
    r = 7 * t + 1;
  if ((t = e[t])) {
    for (; t % 10 == 0; t /= 10) r--;
    for (t = e[0]; t >= 10; t /= 10) r++;
  }
  return r;
}
function ht(e) {
  for (var t = ""; e--;) t += "0";
  return t;
}
function gt(e, t, r, n) {
  var i,
    o = new e(1),
    s = Math.ceil(n / 7 + 4);
  for (Ve = !1; ;) {
    if (
      (r % 2 && Nt((o = o.times(t)).d, s) && (i = !0), 0 === (r = qe(r / 2)))
    ) {
      ((r = o.d.length - 1), i && 0 === o.d[r] && ++o.d[r]);
      break;
    }
    Nt((t = t.times(t)).d, s);
  }
  return ((Ve = !0), o);
}
function pt(e) {
  return 1 & e.d[e.d.length - 1];
}
function mt(e, t, r) {
  for (var n, i, o = new e(t[0]), s = 0; ++s < t.length;) {
    if (!(i = new e(t[s])).s) {
      o = i;
      break;
    }
    ((n = o.cmp(i)) === r || (0 === n && o.s === r)) && (o = i);
  }
  return o;
}
function yt(e, t) {
  var r,
    n,
    i,
    o,
    s,
    a,
    c,
    u = 0,
    l = 0,
    d = 0,
    f = e.constructor,
    h = f.rounding,
    g = f.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new f(
      e.d
        ? e.d[0]
          ? e.s < 0
            ? 0
            : 1 / 0
          : 1
        : e.s
          ? e.s < 0
            ? 0
            : e
          : NaN,
    );
  for (
    null == t ? ((Ve = !1), (c = g)) : (c = t), a = new f(0.03125);
    e.e > -2;
  )
    ((e = e.times(a)), (d += 5));
  for (
    c += n = ((Math.log(_e(2, d)) / Math.LN10) * 2 + 5) | 0,
      r = o = s = new f(1),
      f.precision = c;
    ;
  ) {
    if (
      ((o = at(o.times(e), c, 1)),
      (r = r.times(++l)),
      rt((a = s.plus(st(o, r, c, 1))).d).slice(0, c) === rt(s.d).slice(0, c))
    ) {
      for (i = d; i--;) s = at(s.times(s), c, 1);
      if (null != t) return ((f.precision = g), s);
      if (!(u < 3 && it(s.d, c - n, h, u)))
        return at(s, (f.precision = g), h, (Ve = !0));
      ((f.precision = c += 10), (r = o = a = new f(1)), (l = 0), u++);
    }
    s = a;
  }
}
function wt(e, t) {
  var r,
    n,
    i,
    o,
    s,
    a,
    c,
    u,
    l,
    d,
    f,
    h = 1,
    g = e,
    p = g.d,
    m = g.constructor,
    y = m.rounding,
    w = m.precision;
  if (g.s < 0 || !p || !p[0] || (!g.e && 1 == p[0] && 1 == p.length))
    return new m(p && !p[0] ? -1 / 0 : 1 != g.s ? NaN : p ? 0 : g);
  if (
    (null == t ? ((Ve = !1), (l = w)) : (l = t),
    (m.precision = l += 10),
    (n = (r = rt(p)).charAt(0)),
    !(Math.abs((o = g.e)) < 15e14))
  )
    return (
      (u = lt(m, l + 2, w).times(o + "")),
      (g = wt(new m(n + "." + r.slice(1)), l - 10).plus(u)),
      (m.precision = w),
      null == t ? at(g, w, y, (Ve = !0)) : g
    );
  for (; (n < 7 && 1 != n) || (1 == n && r.charAt(1) > 3);)
    ((n = (r = rt((g = g.times(e)).d)).charAt(0)), h++);
  for (
    o = g.e,
      n > 1 ? ((g = new m("0." + r)), o++) : (g = new m(n + "." + r.slice(1))),
      d = g,
      c = s = g = st(g.minus(1), g.plus(1), l, 1),
      f = at(g.times(g), l, 1),
      i = 3;
    ;
  ) {
    if (
      ((s = at(s.times(f), l, 1)),
      rt((u = c.plus(st(s, new m(i), l, 1))).d).slice(0, l) ===
        rt(c.d).slice(0, l))
    ) {
      if (
        ((c = c.times(2)),
        0 !== o && (c = c.plus(lt(m, l + 2, w).times(o + ""))),
        (c = st(c, new m(h), l, 1)),
        null != t)
      )
        return ((m.precision = w), c);
      if (!it(c.d, l - 10, y, a)) return at(c, (m.precision = w), y, (Ve = !0));
      ((m.precision = l += 10),
        (u = s = g = st(d.minus(1), d.plus(1), l, 1)),
        (f = at(g.times(g), l, 1)),
        (i = a = 1));
    }
    ((c = u), (i += 2));
  }
}
function St(e) {
  return String((e.s * e.s) / 0);
}
function vt(e, t) {
  var r, n, i;
  for (
    (r = t.indexOf(".")) > -1 && (t = t.replace(".", "")),
      (n = t.search(/e/i)) > 0
        ? (r < 0 && (r = n), (r += +t.slice(n + 1)), (t = t.substring(0, n)))
        : r < 0 && (r = t.length),
      n = 0;
    48 === t.charCodeAt(n);
    n++
  );
  for (i = t.length; 48 === t.charCodeAt(i - 1); --i);
  if ((t = t.slice(n, i))) {
    if (
      ((i -= n),
      (e.e = r = r - n - 1),
      (e.d = []),
      (n = (r + 1) % 7),
      r < 0 && (n += 7),
      n < i)
    ) {
      for (n && e.d.push(+t.slice(0, n)), i -= 7; n < i;)
        e.d.push(+t.slice(n, (n += 7)));
      n = 7 - (t = t.slice(n)).length;
    } else n -= i;
    for (; n--;) t += "0";
    (e.d.push(+t),
      Ve &&
        (e.e > e.constructor.maxE
          ? ((e.d = null), (e.e = NaN))
          : e.e < e.constructor.minE && ((e.e = 0), (e.d = [0]))));
  } else ((e.e = 0), (e.d = [0]));
  return e;
}
function Dt(e, t) {
  var r, n, i, o, s, a, c, u, l;
  if (t.indexOf("_") > -1) {
    if (((t = t.replace(/(\d)_(?=\d)/g, "$1")), $e.test(t))) return vt(e, t);
  } else if ("Infinity" === t || "NaN" === t)
    return (+t || (e.s = NaN), (e.e = NaN), (e.d = null), e);
  if (je.test(t)) ((r = 16), (t = t.toLowerCase()));
  else if (Ze.test(t)) r = 2;
  else {
    if (!Je.test(t)) throw Error(Ie + t);
    r = 8;
  }
  for (
    (o = t.search(/p/i)) > 0
      ? ((c = +t.slice(o + 1)), (t = t.substring(2, o)))
      : (t = t.slice(2)),
      s = (o = t.indexOf(".")) >= 0,
      n = e.constructor,
      s &&
        ((o = (a = (t = t.replace(".", "")).length) - o),
        (i = gt(n, new n(r), o, 2 * o))),
      o = l = (u = ot(t, r, Xe)).length - 1;
    0 === u[o];
    --o
  )
    u.pop();
  return o < 0
    ? new n(0 * e.s)
    : ((e.e = ut(u, l)),
      (e.d = u),
      (Ve = !1),
      s && (e = st(e, i, 4 * a)),
      c && (e = e.times(Math.abs(c) < 54 ? _e(2, c) : hr.pow(2, c))),
      (Ve = !0),
      e);
}
function Rt(e, t, r, n, i) {
  var o,
    s,
    a,
    c,
    u = e.precision,
    l = Math.ceil(u / 7);
  for (Ve = !1, c = r.times(r), a = new e(n); ;) {
    if (
      ((s = st(a.times(c), new e(t++ * t++), u, 1)),
      (a = i ? n.plus(s) : n.minus(s)),
      (n = st(s.times(c), new e(t++ * t++), u, 1)),
      void 0 !== (s = a.plus(n)).d[l])
    ) {
      for (o = l; s.d[o] === a.d[o] && o--;);
      if (-1 == o) break;
    }
    ((o = a), (a = n), (n = s), (s = o));
  }
  return ((Ve = !0), (s.d.length = l + 1), s);
}
function Mt(e, t) {
  for (var r = e; --t;) r *= e;
  return r;
}
function bt(e, t) {
  var r,
    n = t.s < 0,
    i = dt(e, e.precision, 1),
    o = i.times(0.5);
  if ((t = t.abs()).lte(o)) return ((Pe = n ? 4 : 1), t);
  if ((r = t.divToInt(i)).isZero()) Pe = n ? 3 : 2;
  else {
    if ((t = t.minus(r.times(i))).lte(o))
      return ((Pe = pt(r) ? (n ? 2 : 3) : n ? 4 : 1), t);
    Pe = pt(r) ? (n ? 1 : 4) : n ? 3 : 2;
  }
  return t.minus(i).abs();
}
function Ct(e, t, r, n) {
  var i,
    o,
    s,
    a,
    c,
    u,
    l,
    d,
    f,
    h = e.constructor,
    g = void 0 !== r;
  if (
    (g
      ? (nt(r, 1, Ee), void 0 === n ? (n = h.rounding) : nt(n, 0, 8))
      : ((r = h.precision), (n = h.rounding)),
    e.isFinite())
  ) {
    for (
      g
        ? ((i = 2), 16 == t ? (r = 4 * r - 3) : 8 == t && (r = 3 * r - 2))
        : (i = t),
        (s = (l = ct(e)).indexOf(".")) >= 0 &&
          ((l = l.replace(".", "")),
          ((f = new h(1)).e = l.length - s),
          (f.d = ot(ct(f), 10, i)),
          (f.e = f.d.length)),
        o = c = (d = ot(l, 10, i)).length;
      0 == d[--c];
    )
      d.pop();
    if (d[0]) {
      if (
        (s < 0
          ? o--
          : (((e = new h(e)).d = d),
            (e.e = o),
            (d = (e = st(e, f, r, n, 0, i)).d),
            (o = e.e),
            (u = Te)),
        (s = d[r]),
        (a = i / 2),
        (u = u || void 0 !== d[r + 1]),
        (u =
          n < 4
            ? (void 0 !== s || u) && (0 === n || n === (e.s < 0 ? 3 : 2))
            : s > a ||
              (s === a &&
                (4 === n ||
                  u ||
                  (6 === n && 1 & d[r - 1]) ||
                  n === (e.s < 0 ? 8 : 7)))),
        (d.length = r),
        u)
      )
        for (; ++d[--r] > i - 1;) ((d[r] = 0), r || (++o, d.unshift(1)));
      for (c = d.length; !d[c - 1]; --c);
      for (s = 0, l = ""; s < c; s++) l += Be.charAt(d[s]);
      if (g) {
        if (c > 1)
          if (16 == t || 8 == t) {
            for (s = 16 == t ? 4 : 3, --c; c % s; c++) l += "0";
            for (c = (d = ot(l, i, t)).length; !d[c - 1]; --c);
            for (s = 1, l = "1."; s < c; s++) l += Be.charAt(d[s]);
          } else l = l.charAt(0) + "." + l.slice(1);
        l = l + (o < 0 ? "p" : "p+") + o;
      } else if (o < 0) {
        for (; ++o;) l = "0" + l;
        l = "0." + l;
      } else if (++o > c) for (o -= c; o--;) l += "0";
      else o < c && (l = l.slice(0, o) + "." + l.slice(o));
    } else l = g ? "0p+0" : "0";
    l = (16 == t ? "0x" : 2 == t ? "0b" : 8 == t ? "0o" : "") + l;
  } else l = St(e);
  return e.s < 0 ? "-" + l : l;
}
function Nt(e, t) {
  if (e.length > t) return ((e.length = t), !0);
}
function At(e) {
  return new this(e).abs();
}
function Gt(e) {
  return new this(e).acos();
}
function Lt(e) {
  return new this(e).acosh();
}
function xt(e, t) {
  return new this(e).plus(t);
}
function Ft(e) {
  return new this(e).asin();
}
function Tt(e) {
  return new this(e).asinh();
}
function Pt(e) {
  return new this(e).atan();
}
function Kt(e) {
  return new this(e).atanh();
}
function Et(e, t) {
  ((e = new this(e)), (t = new this(t)));
  var r,
    n = this.precision,
    i = this.rounding,
    o = n + 4;
  return (
    e.s && t.s
      ? e.d || t.d
        ? !t.d || e.isZero()
          ? ((r = t.s < 0 ? dt(this, n, i) : new this(0)).s = e.s)
          : !e.d || t.isZero()
            ? ((r = dt(this, o, 1).times(0.5)).s = e.s)
            : t.s < 0
              ? ((this.precision = o),
                (this.rounding = 1),
                (r = this.atan(st(e, t, o, 1))),
                (t = dt(this, o, 1)),
                (this.precision = n),
                (this.rounding = i),
                (r = e.s < 0 ? r.minus(t) : r.plus(t)))
              : (r = this.atan(st(e, t, o, 1)))
        : ((r = dt(this, o, 1).times(t.s > 0 ? 0.25 : 0.75)).s = e.s)
      : (r = new this(NaN)),
    r
  );
}
function Bt(e) {
  return new this(e).cbrt();
}
function Ot(e) {
  return at((e = new this(e)), e.e + 1, 2);
}
function kt(e, t, r) {
  return new this(e).clamp(t, r);
}
function Wt(e) {
  if (!e || "object" != typeof e) throw Error(He + "Object expected");
  var t,
    r,
    n,
    i = !0 === e.defaults,
    o = [
      "precision",
      1,
      Ee,
      "rounding",
      0,
      8,
      "toExpNeg",
      -Ke,
      0,
      "toExpPos",
      0,
      Ke,
      "maxE",
      0,
      Ke,
      "minE",
      -Ke,
      0,
      "modulo",
      0,
      9,
    ];
  for (t = 0; t < o.length; t += 3)
    if (((r = o[t]), i && (this[r] = We[r]), void 0 !== (n = e[r]))) {
      if (!(qe(n) === n && n >= o[t + 1] && n <= o[t + 2]))
        throw Error(Ie + r + ": " + n);
      this[r] = n;
    }
  if (((r = "crypto"), i && (this[r] = We[r]), void 0 !== (n = e[r]))) {
    if (!0 !== n && !1 !== n && 0 !== n && 1 !== n)
      throw Error(Ie + r + ": " + n);
    if (n) {
      if (
        "undefined" == typeof crypto ||
        !crypto ||
        (!crypto.getRandomValues && !crypto.randomBytes)
      )
        throw Error(ze);
      this[r] = !0;
    } else this[r] = !1;
  }
  return this;
}
function Vt(e) {
  return new this(e).cos();
}
function Ht(e) {
  return new this(e).cosh();
}
function It(e, t) {
  return new this(e).div(t);
}
function Ut(e) {
  return new this(e).exp();
}
function zt(e) {
  return at((e = new this(e)), e.e + 1, 3);
}
function Qt() {
  var e,
    t,
    r = new this(0);
  for (Ve = !1, e = 0; e < arguments.length;)
    if ((t = new this(arguments[e++])).d) r.d && (r = r.plus(t.times(t)));
    else {
      if (t.s) return ((Ve = !0), new this(1 / 0));
      r = t;
    }
  return ((Ve = !0), r.sqrt());
}
function qt(e) {
  return e instanceof hr || (e && e.toStringTag === Qe) || !1;
}
function _t(e) {
  return new this(e).ln();
}
function Zt(e, t) {
  return new this(e).log(t);
}
function jt(e) {
  return new this(e).log(2);
}
function Jt(e) {
  return new this(e).log(10);
}
function $t() {
  return mt(this, arguments, -1);
}
function Xt() {
  return mt(this, arguments, 1);
}
function Yt(e, t) {
  return new this(e).mod(t);
}
function er(e, t) {
  return new this(e).mul(t);
}
function tr(e, t) {
  return new this(e).pow(t);
}
function rr(e) {
  var t,
    r,
    n,
    i,
    o = 0,
    s = new this(1),
    a = [];
  if (
    (void 0 === e ? (e = this.precision) : nt(e, 1, Ee),
    (n = Math.ceil(e / 7)),
    this.crypto)
  )
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(n)); o < n;)
        (i = t[o]) >= 429e7
          ? (t[o] = crypto.getRandomValues(new Uint32Array(1))[0])
          : (a[o++] = i % 1e7);
    else {
      if (!crypto.randomBytes) throw Error(ze);
      for (t = crypto.randomBytes((n *= 4)); o < n;)
        (i =
          t[o] +
          (t[o + 1] << 8) +
          (t[o + 2] << 16) +
          ((127 & t[o + 3]) << 24)) >= 214e7
          ? crypto.randomBytes(4).copy(t, o)
          : (a.push(i % 1e7), (o += 4));
      o = n / 4;
    }
  else for (; o < n;) a[o++] = (1e7 * Math.random()) | 0;
  for (
    e %= 7,
      (n = a[--o]) && e && ((i = _e(10, 7 - e)), (a[o] = ((n / i) | 0) * i));
    0 === a[o];
    o--
  )
    a.pop();
  if (o < 0) ((r = 0), (a = [0]));
  else {
    for (r = -1; 0 === a[0]; r -= 7) a.shift();
    for (n = 1, i = a[0]; i >= 10; i /= 10) n++;
    n < 7 && (r -= 7 - n);
  }
  return ((s.e = r), (s.d = a), s);
}
function nr(e) {
  return at((e = new this(e)), e.e + 1, this.rounding);
}
function ir(e) {
  return (e = new this(e)).d ? (e.d[0] ? e.s : 0 * e.s) : e.s || NaN;
}
function or(e) {
  return new this(e).sin();
}
function sr(e) {
  return new this(e).sinh();
}
function ar(e) {
  return new this(e).sqrt();
}
function cr(e, t) {
  return new this(e).sub(t);
}
function ur() {
  var e = 0,
    t = arguments,
    r = new this(t[e]);
  for (Ve = !1; r.s && ++e < t.length;) r = r.plus(t[e]);
  return ((Ve = !0), at(r, this.precision, this.rounding));
}
function lr(e) {
  return new this(e).tan();
}
function dr(e) {
  return new this(e).tanh();
}
function fr(e) {
  return at((e = new this(e)), e.e + 1, 1);
}
((tt[Symbol.for("nodejs.util.inspect.custom")] = tt.toString),
  (tt[Symbol.toStringTag] = "Decimal"));
var hr = (tt.constructor = (function e(t) {
  var r, n, i;
  function o(e) {
    var t,
      r,
      n,
      i = this;
    if (!(i instanceof o)) return new o(e);
    if (((i.constructor = o), qt(e)))
      return (
        (i.s = e.s),
        void (Ve
          ? !e.d || e.e > o.maxE
            ? ((i.e = NaN), (i.d = null))
            : e.e < o.minE
              ? ((i.e = 0), (i.d = [0]))
              : ((i.e = e.e), (i.d = e.d.slice()))
          : ((i.e = e.e), (i.d = e.d ? e.d.slice() : e.d)))
      );
    if ("number" === (n = typeof e)) {
      if (0 === e)
        return ((i.s = 1 / e < 0 ? -1 : 1), (i.e = 0), void (i.d = [0]));
      if ((e < 0 ? ((e = -e), (i.s = -1)) : (i.s = 1), e === ~~e && e < 1e7)) {
        for (t = 0, r = e; r >= 10; r /= 10) t++;
        return void (Ve
          ? t > o.maxE
            ? ((i.e = NaN), (i.d = null))
            : t < o.minE
              ? ((i.e = 0), (i.d = [0]))
              : ((i.e = t), (i.d = [e]))
          : ((i.e = t), (i.d = [e])));
      }
      return 0 * e != 0
        ? (e || (i.s = NaN), (i.e = NaN), void (i.d = null))
        : vt(i, e.toString());
    }
    if ("string" === n)
      return (
        45 === (r = e.charCodeAt(0))
          ? ((e = e.slice(1)), (i.s = -1))
          : (43 === r && (e = e.slice(1)), (i.s = 1)),
        $e.test(e) ? vt(i, e) : Dt(i, e)
      );
    if ("bigint" === n)
      return (e < 0 ? ((e = -e), (i.s = -1)) : (i.s = 1), vt(i, e.toString()));
    throw Error(Ie + e);
  }
  if (
    ((o.prototype = tt),
    (o.ROUND_UP = 0),
    (o.ROUND_DOWN = 1),
    (o.ROUND_CEIL = 2),
    (o.ROUND_FLOOR = 3),
    (o.ROUND_HALF_UP = 4),
    (o.ROUND_HALF_DOWN = 5),
    (o.ROUND_HALF_EVEN = 6),
    (o.ROUND_HALF_CEIL = 7),
    (o.ROUND_HALF_FLOOR = 8),
    (o.EUCLID = 9),
    (o.config = o.set = Wt),
    (o.clone = e),
    (o.isDecimal = qt),
    (o.abs = At),
    (o.acos = Gt),
    (o.acosh = Lt),
    (o.add = xt),
    (o.asin = Ft),
    (o.asinh = Tt),
    (o.atan = Pt),
    (o.atanh = Kt),
    (o.atan2 = Et),
    (o.cbrt = Bt),
    (o.ceil = Ot),
    (o.clamp = kt),
    (o.cos = Vt),
    (o.cosh = Ht),
    (o.div = It),
    (o.exp = Ut),
    (o.floor = zt),
    (o.hypot = Qt),
    (o.ln = _t),
    (o.log = Zt),
    (o.log10 = Jt),
    (o.log2 = jt),
    (o.max = $t),
    (o.min = Xt),
    (o.mod = Yt),
    (o.mul = er),
    (o.pow = tr),
    (o.random = rr),
    (o.round = nr),
    (o.sign = ir),
    (o.sin = or),
    (o.sinh = sr),
    (o.sqrt = ar),
    (o.sub = cr),
    (o.sum = ur),
    (o.tan = lr),
    (o.tanh = dr),
    (o.trunc = fr),
    void 0 === t && (t = {}),
    t && !0 !== t.defaults)
  )
    for (
      i = [
        "precision",
        "rounding",
        "toExpNeg",
        "toExpPos",
        "maxE",
        "minE",
        "modulo",
        "crypto",
      ],
        r = 0;
      r < i.length;
    )
      t.hasOwnProperty((n = i[r++])) || (t[n] = this[n]);
  return (o.config(t), o);
})(We));
((Oe = new hr(Oe)), (ke = new hr(ke)));
const gr = (e) => ({
    min: ((e, t, r, n = 3) => {
      const i = new hr(t),
        o = new hr(r);
      let s;
      switch (e) {
        case "add":
          s = i.plus(o);
          break;
        case "subtract":
          s = i.minus(o);
          break;
        case "multiply":
          s = i.times(o);
          break;
        case "divide":
          s = i.dividedBy(o);
          break;
        default:
          throw new Error("不支持的运算类型");
      }
      return Number(s.toFixed(n));
    })("divide", e[3], 1e3),
  }),
  pr = (e) => ({ R: e[3], G: e[4], B: e[5] }),
  mr = (e) => {
    const t = e[3];
    return { enabled: 1 === t, status: t };
  };
const { HigherKey: yr } = R,
  wr = (e, t) => {
    const { row: r, col: n, mode: i } = t,
      o = G[e],
      s = W[i];
    return [yr, o, r, n, s];
  },
  Sr = (e, t) => wr(e, t),
  vr = (e, t) => {
    const { mode: r } = t;
    switch (r) {
      case "NONE":
      default:
        return Sr(e, t);
      case "DKS":
        return ((e, t) => {
          const r = wr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: n, trps: i, dbs: o } = e,
              s = se(n[0]),
              a = se(n[1]),
              c = se(n[2]),
              u = se(n[3]),
              l = i[0],
              d = i[1],
              f = i[2],
              h = i[3],
              g = se(1e3 * o[0]),
              p = se(1e3 * o[1]);
            return [...r, ...s, ...a, ...c, ...u, l, d, f, h, ...g, ...p];
          }
          return r;
        })(e, t);
      case "MPT":
        return ((e, t) => {
          const r = wr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: n, dbs: i } = e,
              o = se(n[0]),
              s = se(n[1]),
              a = se(n[2]),
              c = se(1e3 * i[0]),
              u = se(1e3 * i[1]),
              l = se(1e3 * i[2]);
            return [...r, ...o, ...s, ...a, ...c, ...u, ...l];
          }
          return r;
        })(e, t);
      case "MT":
        return ((e, t) => {
          const r = wr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: n, time: i } = e,
              o = se(n[0]),
              s = se(n[1]),
              a = se(i);
            return [...r, ...o, ...s, ...a];
          }
          return r;
        })(e, t);
      case "TGL":
        return ((e, t) => {
          const r = wr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: n, time: i } = e,
              o = se(n),
              s = se(i);
            return [...r, ...o, ...s];
          }
          return r;
        })(e, t);
      case "END":
        return ((e, t) => {
          const r = wr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: n, delay: i } = e,
              o = se(n[0]),
              s = se(n[1]),
              a = se(i);
            return [...r, ...o, ...s, ...a];
          }
          return r;
        })(e, t);
      case "SOCD":
        return ((e, t) => {
          const r = wr(e, t);
          if ("Write" === e) {
            const {
                row: r,
                row2: n,
                col: i,
                col2: o,
                kcs: s,
                delay: a,
                socdMode: c,
                mode: u,
              } = t,
              l = se(s[0]),
              d = se(s[1]),
              f = se(a),
              h = wr(e, { row: r, col: i, mode: u }),
              g = wr(e, { row: n, col: o, mode: u });
            let p = [0, 0];
            return (
              0 === c
                ? (p = [0, 0])
                : 1 === c
                  ? (p = [1, 2])
                  : 2 === c
                    ? (p = [2, 1])
                    : 3 === c && (p = [3, 3]),
              [
                [...h, n, o, ...l, ...d, ...f, p[0]],
                [...g, r, i, ...d, ...l, ...f, p[1]],
              ]
            );
          }
          return r;
        })(e, t);
      case "RS":
        return ((e, t) => {
          const r = wr(e, t),
            { data: n } = t;
          if ("Write" === e) {
            const { row2: e, col2: t, kcs: i, delay: o } = n,
              s = e,
              a = t,
              c = se(i[0]),
              u = se(i[1]),
              l = se(o);
            return [...r, s, a, ...c, ...u, ...l];
          }
          return r;
        })(e, t);
    }
  };
const { LayoutAndKey: Dr } = R,
  {
    GetKeyLayout: Rr,
    SetKeyLayout: Mr,
    GetKeyCode: br,
    SetKeyCode: Cr,
    GetKeyLayoutStyle: Nr,
  } = T,
  Ar = (e) => {
    const { layer: t, row: r, keycodes: n } = e,
      i = ((e) => {
        const t = e.reduce((e, t) => (e.push(...se(t)), e), []);
        return new Uint8Array(t);
      })(n);
    return [Dr, Mr, t, r, ...i];
  },
  Gr = (e) => ({
    keyLayoutStyle: ((e) => {
      const t = [],
        r = Array.from(e);
      for (let e = 0; e < 21; e++) {
        const [n, i, o] = r.slice(3 * e, 3 * (e + 1)),
          s = { row: n / 4, col: i / 4, ratio: o };
        t.push(s);
      }
      return t;
    })(
      ((e) => {
        const t = [];
        for (let r = 0; r < e.length; r += 2) {
          const n = e[r],
            i = e[r + 1],
            o = (i >> 3) & 31,
            s = ((7 & i) << 4) | ((n >> 4) & 15),
            a = 15 & n;
          t.push(o, s, a);
        }
        return new Uint8Array(t);
      })(new Uint8Array(e.slice(3, 64))),
    ),
  }),
  Lr = (e) => ({
    layer: e[2],
    row: e[3],
    keyboardLayout: ((e) => {
      const t = [],
        r = Array.from(e);
      for (let e = 0; e < 1; e++) t.push(...r.slice(21 * e, 21 * (e + 1)));
      return t;
    })(
      ((e) => {
        const t = e.reduce(
          (t, r, n) => (n % 2 == 0 && t.push((e[n + 1] << 8) | r), t),
          [],
        );
        return new Uint16Array(t);
      })(new Uint8Array(e.slice(4, 64))),
    ),
  });
const { Lighting: xr } = R,
  Fr = (e, t) => {
    const { area: r, config: n } = t,
      i = d[r],
      o = f[n],
      s = G[e];
    return [xr, s, i, o];
  },
  Tr = (e) => {
    const { protocol: t, area: r } = e,
      n = A[t],
      i = d[r];
    return [xr, n, i];
  },
  Pr = (e) => {
    const t = e.data;
    return [
      ((e, t, r) => {
        if ("Keyboard" === t) {
          if ("SingleLighting" === r) {
            if ("Close" === e) return 0;
            if ("Open" === e) return 1;
          }
          if ("DoubleLighting" === r) return h[e];
        }
        return "Close" === e ? 0 : "Open" === e ? 1 : void 0;
      })(t.open, e.area, e.lamp),
      t.mode,
      t.luminance,
      t.speed,
      ((e) => y[e])(t.direction),
      t.selectStaticColor,
    ];
  },
  Kr = (e) => {
    const t = e.data,
      { staticColors: r } = t,
      n = [];
    for (let e = 0; e < r.length; e++) {
      const { R: t, G: i, B: o, H: s } = r[e];
      n.push(o, i, t, s);
    }
    return n;
  },
  Er = (e) => {
    const t = e.data,
      { R: r, G: n, B: i } = t;
    return [r, n, i];
  },
  Br = (e, t, r = 15) => {
    const { data: n } = e,
      i = n.flat().slice(r * t, r * t + r),
      o = [t];
    for (const e in i) {
      const t = i[e];
      o.push(t.B - 0, t.G - 0, t.R - 0, t.isCustom ? 255 : 0);
    }
    return o;
  },
  Or = (e, t) => {
    const r = Fr(e, t);
    return "Write" === e ? [...r, ...Pr(t)] : r;
  },
  kr = (e, t) => {
    const r = Fr(e, t);
    return "Write" === e ? [...r, ...Kr(t)] : r;
  },
  Wr = (e, t) => {
    const r = Fr(e, t);
    return "Write" === e ? [...r, ...Er(t)] : r;
  },
  Vr = (e, t) => {
    const r = [t];
    for (const t in e) {
      const n = e[t];
      r.push(n.B - 0, n.G - 0, n.R - 0, n.isCustom ? 255 : 0);
    }
    return r;
  },
  Hr = (e) => {
    const { R: t, G: r, B: n } = e;
    return [n, r, t];
  },
  Ir = (e, t = "SingleLighting") => {
    const [, , r] = e,
      n = 0 === r;
    let i = "Open";
    const o = ((e) => ue(h, e))(e[4]);
    i =
      "DoubleLighting" === t && n
        ? void 0 === o
          ? "Open"
          : o
        : 0 === e[4]
          ? "Close"
          : "Open";
    const s = ue(d, r),
      a = e[5],
      c = e[6],
      u = e[7],
      l = ((e) => ue(y, e))(e[8]);
    return {
      area: s,
      open: i,
      mode: a,
      luminance: c,
      speed: u,
      direction: l,
      selectStaticColor: e[9],
    };
  };
const { Macro: Ur } = R,
  { GetMacro: zr, SetMacro: Qr, GetMacroMode: qr, SetMacroMode: _r } = k,
  Zr = (e, t) => {
    const r = "Write" === e ? _r : qr,
      { macroId: n, mode: i, actNum: o, repNum: s, valid: a } = t,
      c = se(o),
      u = se(s),
      l = [Ur, r, n];
    return "Write" === e ? [...l, a, ...c, ...u, i] : l;
  },
  jr = (e, t) => {
    const r = "Write" === e ? Qr : zr,
      { macroId: n, offset: i, actions: o } = t,
      s = o?.reduce(
        (e, t) => (
          e.push(
            ...((e, t, r) => {
              if (t > 32767) throw new Error("Delay 超过最大值 32767");
              if (r > 65535) throw new Error("Keycode 超过最大值 0xFFFF");
              const n = ((1 === e ? 1 : 0) << 31) | (t << 16) | (65535 & r);
              return [
                255 & n,
                (n >>> 8) & 255,
                (n >>> 16) & 255,
                (n >>> 24) & 255,
              ];
            })(t.status, t.delay, t.keyCode),
          ),
          e
        ),
        [],
      ),
      a = [Ur, r, n, i];
    return "Write" === e ? [...a, ...s] : a;
  },
  Jr = (e) => {
    const t = e[2],
      r = e[3],
      n = ae(e[4], e[5]),
      i = ae(e[6], e[7]);
    return { macroId: t, mode: e[8], valid: 1 === r, actNum: n, repNum: i };
  },
  $r = (e) => {
    const t = e[2],
      r = e[3],
      n = e.slice(4, 64),
      i = [];
    for (let e = 0; e < n.length; e += 4) {
      const t = n.slice(e, e + 4);
      if (4 === t.length) {
        const e = de(t);
        i.push(e);
      }
    }
    return { macroId: t, offset: r, macros: i };
  };
const { Performance: Xr } = R,
  { GetPerformance: Yr, SetPerformance: en, AxisData: tn } = x,
  { ADC: rn, Route: nn, Calibrate: on } = F,
  sn = (e) => (null == e || 0 === e ? 0 : e);
const { FirmwareUpgrade: an } = R,
  { AppToBoot: cn, Flash: un, ValiDate: ln, BootToApp: dn } = H;
const { ThreeMode: fn } = R,
  { GetBasicInfo: hn, SetSleepTime: gn, GetSleepTime: pn } = j;
const mn = new (class {
    getDeviceProtocol = () => {
      const e = [ne, M.Protocol];
      return ce(e);
    };
    getDeviceProtocolData = (e) =>
      ((e) => ({
        mainVersion: e[2],
        subVersion: e[3],
        hardwareVersion: e[4],
        softwareVersion: e[5],
      }))(e);
    getDeviceInfo = () => {
      const e = [ne, M.DeviceInfo];
      return ce(e);
    };
    getDeviceInfoData = (e) =>
      ((e) => {
        const t = e[2],
          r = e[3],
          n = e.slice(4, 8),
          i = n[3] | (n[2] << 8) | (n[1] << 16) | (n[0] << 24),
          o = e.slice(8, 12).join("."),
          s = e.slice(12, 16).join("-"),
          a = e[16],
          c = e.slice(17, 29).join(""),
          u = new TextDecoder("utf-8").decode(
            new Uint8Array(e.slice(29, 41)).filter((e) => 0 !== e),
          );
        return {
          type: t,
          subType: r,
          boardId: i,
          appVersion: o,
          pcbVersion: s,
          runModeVersion: a,
          sn: c,
          timestamp: u,
        };
      })(e);
  })(),
  yn = new (class {
    getKeyLayoutStylePack(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [Dr, Nr, t];
      })(e);
      return ce(t);
    }
    keyLayoutStyleResult(e) {
      return Gr(e);
    }
    getKeyLayoutPack(e) {
      const t = ((e) => {
        const { layer: t, row: r } = e;
        return [Dr, Rr, t, r];
      })(e);
      return ce(t);
    }
    setKeyLayoutPack(e) {
      const t = Ar(e);
      return ce(t);
    }
    keyLayoutResult(e) {
      return Lr(e);
    }
    getKeyCodePack(e) {
      const t = ((e) => {
        const { layer: t, row: r, col: n } = e;
        return [Dr, br, t, r, n];
      })(e);
      return ce(t);
    }
    setKeyCodePack(e) {
      const t = ((e) => {
        const { layer: t, row: r, col: n, keycode: i } = e,
          o = se(i);
        return [Dr, Cr, t, r, n, ...o];
      })(e);
      return ce(t);
    }
    keyCodeResult(e) {
      return ((e) => ({
        layer: e[2],
        row: e[3],
        col: e[4],
        keycode: ae(e[5], e[6]),
      }))(e);
    }
  })(),
  wn = new (class {
    getPerformance(e) {
      const t = ((e) => {
        const { row: t, col: r } = e;
        return [Xr, Yr, t, r];
      })(e);
      return ce(t);
    }
    setPerformance(e) {
      const t = ((e) => {
        const {
            mode: t,
            normalPress: r,
            rtFirstTouch: n,
            rtPress: i,
            rtRelease: o,
            pressDeadStroke: s,
            releaseDeadStroke: a,
            axis: c,
            row: u,
            col: l,
            calibrate: d,
            axisV2Id: f,
            axisCoefficient: h,
            axisRangeMax: g,
          } = e,
          p = 0 === sn(h) ? [0, 0] : se(h),
          m = 0 === sn(g) ? [0, 0] : se(g);
        return [
          Xr,
          en,
          u,
          l,
          t,
          ...se(1e3 * r),
          ...se(0),
          ...se(1e3 * n),
          ...se(1e3 * i),
          ...se(1e3 * o),
          ...se(1e3 * s),
          ...se(1e3 * a),
          c,
          d,
          ...((y = f), null == y || 0 === y ? [0, 0] : se(y)),
          ...m,
          ...p,
        ];
        var y;
      })(e);
      return ce(t);
    }
    getPerformanceData(e) {
      return ((e) => ({
        mode: e[4],
        normalPress: ae(e[5], e[6]) / 1e3,
        normalRelease: ae(e[7], e[8]) / 1e3,
        rtFirstTouch: ae(e[9], e[10]) / 1e3,
        rtPress: ae(e[11], e[12]) / 1e3,
        rtRelease: ae(e[13], e[14]) / 1e3,
        pressDeadStroke: ae(e[15], e[16]) / 1e3,
        releaseDeadStroke: ae(e[17], e[18]) / 1e3,
        axis: e[19],
        calibrate: e[20],
        axisV2Id: ae(e[21], e[22]),
        axisRangeMax: ae(e[23], e[24]),
        axisCoefficient: ae(e[25], e[26]),
      }))(e);
    }
    getADC(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [Xr, tn, rn, t];
      })(e);
      return ce(t);
    }
    getADCData(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          n = [],
          i = e.slice(4);
        for (let e = 0; e < i.length; e += 2)
          if (e + 1 < i.length) {
            const t = i[e],
              r = i[e + 1],
              o = ae(t, r);
            n.push(o);
          }
        return { adc: t, row: r, data: n };
      })(e);
    }
    getRoute(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [Xr, tn, nn, t];
      })(e);
      return ce(t);
    }
    getRouteData(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          n = [],
          i = e.slice(4);
        for (let e = 0; e < i.length; e += 2)
          if (e + 1 < i.length) {
            const t = i[e],
              r = i[e + 1],
              o = ae(t, r);
            n.push(o);
          }
        return { route: t, row: r, data: n };
      })(e);
    }
    getCalibrate(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [Xr, tn, on, t];
      })(e);
      return ce(t);
    }
    getCalibrateData(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          n = [],
          i = e.slice(4);
        for (let e = 0; e < i.length; e += 2)
          if (e + 1 < i.length) {
            const t = i[e],
              r = i[e + 1],
              o = ae(t, r);
            n.push(o);
          }
        return { calibrate: t, row: r, data: n };
      })(e);
    }
  })(),
  Sn = new (class {
    getLightingBaseProtocol(e) {
      const t = Or("Read", e);
      return ce(t);
    }
    setLightingBaseProtocol(e) {
      const t = Or("Write", e);
      return ce(t);
    }
    getLightingPaletteProtocol(e) {
      const t = kr("Read", e);
      return ce(t);
    }
    setLightingPaletteProtocol(e) {
      const t = kr("Write", e);
      return ce(t);
    }
    getLightingColorCorrectionProtocol(e) {
      const t = Wr("Read", e);
      return ce(t);
    }
    setLightingColorCorrectionProtocol(e) {
      const t = Wr("Write", e);
      return ce(t);
    }
    getLightingCustomProtocol(e, t) {
      const r = ((e, t) => {
        const { area: r, protocol: n } = e;
        return [...Tr({ protocol: n, area: r }), ...Br(e, t)];
      })(e, t);
      return ce(r);
    }
    getLightingCustom(e, t) {
      const r = ((e, t) => {
        const { ReadBack: r } = A,
          n = d[e];
        return [xr, r, n, t];
      })(e, t);
      return ce(r);
    }
    lightingBaseData(e, t = "SingleLighting") {
      return Ir(e, t);
    }
    lightingPaletteData(e) {
      return ((e) => {
        const t = [];
        for (let r = 0; r < 8; r++) {
          const n = e[4 + 4 * r],
            i = e[5 + 4 * r],
            o = e[6 + 4 * r],
            s = e[7 + 4 * r];
          t.push({ R: o, G: i, B: n, H: s });
        }
        return { staticColors: t };
      })(e);
    }
    lightingColorCorrectionData(e) {
      return ((e) => ({ R: e[4], G: e[5], B: e[6] }))(e);
    }
    lightingCustomData(e) {
      return ((e) => {
        const t = e.slice(4),
          r = [];
        for (let e = 0; e < t.length; e++) {
          const n = t[e],
            i = t[e + 1],
            o = { R: t[e + 2], G: i, B: n, isCustom: 255 === t[e + 3] };
          (r.push(o), (e += 3));
        }
        return r;
      })(e);
    }
    setLightingDirectDrive(e, t, r) {
      const n = ((e, t, r) => [
        ...Tr({ protocol: "DirectDrive", area: e }),
        ...Vr(t, r),
      ])(e, t, r);
      return ce(n);
    }
    setLightingCapsProtocol(e) {
      const t = ((e) => {
        const { Caps: t } = A;
        return [xr, t, ...Hr(e)];
      })(e);
      return ce(t);
    }
  })(),
  vn = new (class {
    getBlackoutProtocol = () => {
      const e = [he, U.Mid, U.Close];
      return ce(e);
    };
    getBlackoutProtocolResult = (e) => ((e) => ({ value: 255 === e[3] }))(e);
    getOpenBlackoutProtocol = () => {
      const e = [he, U.Mid, U.Mid, U.Open];
      return ce(e);
    };
    getCloseBlackoutProtocol = () => {
      const e = [he, U.Mid, U.Mid, U.Close];
      return ce(e);
    };
    GFSRestore = (e) => {
      const r = ((e) => {
        const r = Number(t[e]);
        return [fe, ge, r];
      })(e);
      return ce(r);
    };
    GFSRestoreResult = (e) =>
      ((e) => {
        const r = e[3];
        return { key: ue(t, r), value: r };
      })(e);
    GFSParamSave = (e) => {
      const t = ((e) => {
        const t = r[e];
        return [fe, pe, t];
      })(e);
      return ce(t);
    };
    GFSParamSaveResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: ue(r, t), value: t };
      })(e);
    GFSSystemSettingList = (e, t) => {
      const r = Le(e, t);
      return ce(r);
    };
    GFSSystemSettingResultList = (e) =>
      ((e) => {
        const t = e[3],
          r = [];
        return (
          e.slice(4, 4 + t).forEach((e) => {
            const t = ue(n, e);
            r.push(t);
          }),
          { total: t, list: r }
        );
      })(e);
    GFSSystemSetting = (e, t) => {
      const r = Le(e, t);
      return ce(r);
    };
    GFSSystemSettingResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: ue(n, t), value: t };
      })(e);
    GFSRateOfReturnList = () => {
      const e = (() => {
        const e = L.ReadList;
        return [fe, ye, e];
      })();
      return ce(e);
    };
    GFSRateOfReturnListResult = (e) =>
      ((e) => {
        const t = e[3],
          r = [];
        return (
          e.slice(4, 4 + t).forEach((e) => {
            const t = ue(i, e);
            r.push(t);
          }),
          { total: t, list: r }
        );
      })(e);
    GFSRateOfReturn = (e, t) => {
      const r = ((e, t) => {
        const r = i[t],
          n = L[e],
          o = [fe, ye, n];
        return "Write" === e ? [...o, r] : o;
      })(e, t);
      return ce(r);
    };
    GFSRateOfReturnResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: ue(i, t), value: t };
      })(e);
    GFSConfigSwitchList = (e) => {
      const t = xe(e);
      return ce(t);
    };
    GFSConfigNameGet = (e) => {
      const t = ((e) => [fe, we, 3, e])(e);
      return ce(t);
    };
    GFSRtPrecisionGet = () => ce([fe, Se, 0]);
    GFSConfigNameGetResult = (e) =>
      ((e) => {
        const t = e.slice(4, 36).filter((e) => 0 !== e);
        return new TextDecoder("utf-8").decode(new Uint8Array(t));
      })(e);
    GFSConfigNameSet = (e, t) => {
      const r = ((e, t) => {
        const r = new TextEncoder();
        let n = r.encode(t);
        if (n.length > 32) {
          let e = t;
          for (; r.encode(e).length > 32;) e = e.slice(0, -1);
          n = r.encode(e);
        }
        return [fe, we, 4, e, ...n];
      })(e, t);
      return ce(r);
    };
    GFSConfigNameSetResult = (e) => e;
    GFSConfigSwitchListResult = (e) =>
      ((e) => {
        const t = e[3],
          r = [];
        return (
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].slice(0, t).forEach((e) => {
            const t = ue(o, e);
            r.push(t);
          }),
          { total: t, list: r }
        );
      })(e);
    GFSRtPrecisionGetResult = (e) => gr(e);
    GFSMacroSpaceInfoGet = () => ce([fe, ve, 0]);
    GFSMacroSpaceInfoGetResult = (e) =>
      ((e) => ({ macroCount: e[3], macroNumber: ae(e[4], e[5]) }))(e);
    GFSConfigSwitch = (e, t) => {
      const r = xe(e, t);
      return ce(r);
    };
    GFSConfigSwitchResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: ue(o, t), value: t };
      })(e);
    customCommand = (e) => ((e) => ({ mode: e[3] }))(e);
    GFSCalibration = (e = "Open") => {
      const t = ((e) => {
        const t = s[e];
        return [fe, De, t];
      })(e);
      return ce(t);
    };
    GFSCalibrationResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: ue(s, t), value: t };
      })(e);
    GFSOpenWebDriver = (e = 1, t = 2, r = 0) => {
      const n = ((e = 1, t = 2, r = 0) => [10, 1, e, t, r])(e, t, r);
      return ce(n);
    };
    GFSAxisLibQuery = (e) => {
      const t = ((e) => {
        const t = a[e];
        return [fe, Re, t];
      })(e);
      return ce(t);
    };
    GFSAxisLibQueryAllResult = (e) =>
      ((e) => {
        const t = e[3],
          r = Array.from(e.slice(4, 4 + 2 * t)),
          n = [];
        for (let e = 0; e < r.length; e += 2) {
          const t = ae(r[e], r[e + 1]);
          n.push(t);
        }
        return { total: t, list: n };
      })(e);
    GFSAxisLibQueryCurrentResult = (e) => ((e) => ({ id: e[3] }))(e);
    GFSLightingAreaQuery = () => ce([fe, Me, 0]);
    GFSLightingAreaQueryResult = (e) =>
      ((e) => {
        const t = e[3],
          r = [];
        for (let n = 0; n < t; n++) {
          const t = 4 + 4 * n,
            i = e[t],
            o = e[t + 1],
            s = e[t + 2],
            a = e[t + 3];
          r.push({ index: i, count: o, rows: s, cols: a });
        }
        return { total: t, areas: r };
      })(e);
    GFSAxisLibQueryDefaultRecDataResult = (e) => ((e) => e[3])(e);
    GFSDefaultAxisSet = (e) => ce([fe, be, 0, e]);
    GFSDefaultAxisGet = () => ce([fe, be, 1]);
    GFSDoubleLightingQuery = () => ce([fe, Ce, 0]);
    GFSDoubleLightingResult = (e) => ((e) => ({ doubleLighting: e[3] }))(e);
    GFSSpecialLightingQuery = () => ce([fe, Ne, 0]);
    GFSSpecialLightingResult = (e) =>
      ((e) => ({ specialLighting: [1, 3, 5][e[3]] || 1 }))(e);
    GFSLightingSleepTimeGet = () => ce([fe, Ae, 1]);
    GFSLightingSleepTimeSet = (e) => {
      const t = ((e) => {
        const t = se(e);
        return [fe, Ae, 0, ...t];
      })(e);
      return ce(t);
    };
    GFSLightingSleepTimeResult = (e) => ((e) => ae(e[3], e[4]))(e);
    getDeviceShellColor = (e) => {
      const t = Fe(e);
      return ce(t);
    };
    getDeviceShellColorData = (e) => pr(e);
    setDeviceShellColor = (e, t) => {
      const r = Fe(e, t);
      return ce(r);
    };
    setDeviceShellColorData = (e) => pr(e);
    GFSShakeOptimizationSwitchSet = (e) => {
      const t = ((e) => [fe, Ge, 0, e])(e);
      return ce(t);
    };
    GFSShakeOptimizationSwitchSetResult = (e) => mr(e);
    GFSShakeOptimizationSwitchGet = () => ce([fe, Ge, 1]);
    GFSShakeOptimizationSwitchGetResult = (e) => mr(e);
  })(),
  Dn = {
    deviceProtocol: mn,
    keyProtocol: yn,
    performanceProtocol: wn,
    lightingProtocol: Sn,
    globalSettingProtocol: vn,
    higherKeyProtocol: new (class {
      getHigherKeyData(e) {
        const t = vr("Read", e);
        return ce(t);
      }
      setHigherKeyData(e) {
        const t = vr("Write", e);
        if ("SOCD" === e.mode) {
          return [ce(t[0]), ce(t[1])];
        }
        return ce(t);
      }
      higherKeyUnpackData = (e) => {
        switch (e[4]) {
          case 0:
            return this.higherKeyNoneData(e);
          case 1:
            return this.higherKeyDKSData(e);
          case 2:
            return this.higherKeyMPTData(e);
          case 3:
            return this.higherKeyMTData(e);
          case 4:
            return this.higherKeyTGLData(e);
          case 5:
            return this.higherKeyENDData(e);
          case 6:
            return this.higherKeySOCDData(e);
          case 7:
            return this.higherKeyRSData(e);
          default:
            return null;
        }
      };
      higherKeyNoneData = (e) =>
        ((e) => ({ row: e[2], col: e[3], mode: e[4] }))(e);
      higherKeyDKSData = (e) =>
        ((e) => ({
          row: e[2],
          col: e[3],
          mode: e[4],
          data: {
            kcs: [
              ae(e[5], e[6]),
              ae(e[7], e[8]),
              ae(e[9], e[10]),
              ae(e[11], e[12]),
            ],
            trps: [e[13], e[14], e[15], e[16]],
            dbs: [ae(e[17], e[18]) / 1e3, ae(e[19], e[20]) / 1e3],
          },
        }))(e);
      higherKeyMPTData = (e) =>
        ((e) => ({
          row: e[2],
          col: e[3],
          mode: e[4],
          data: {
            kcs: [ae(e[5], e[6]), ae(e[7], e[8]), ae(e[9], e[10])],
            dbs: [ae(e[11], e[12]), ae(e[13], e[14]), ae(e[15], e[16])],
          },
        }))(e);
      higherKeyMTData = (e) =>
        ((e) => ({
          row: e[2],
          col: e[3],
          mode: e[4],
          data: {
            kcs: [ae(e[5], e[6]), ae(e[7], e[8])],
            time: ae(e[9], e[10]),
          },
        }))(e);
      higherKeyTGLData = (e) =>
        ((e) => ({
          row: e[2],
          col: e[3],
          mode: e[4],
          data: { kcs: ae(e[5], e[6]), time: ae(e[7], e[8]) },
        }))(e);
      higherKeyENDData = (e) =>
        ((e) => ({
          row: e[2],
          col: e[3],
          mode: e[4],
          data: {
            kcs: [ae(e[5], e[6]), ae(e[7], e[8])],
            delay: ae(e[9], e[10]),
          },
        }))(e);
      higherKeySOCDData = (e) =>
        ((e) => ({
          row: e[2],
          col: e[3],
          mode: e[4],
          data: {
            row2: e[5],
            col2: e[6],
            kcs: [ae(e[7], e[8]), ae(e[9], e[10])],
            delay: ae(e[11], e[12]),
            socdMode: e[13],
          },
        }))(e);
      higherKeyRSData = (e) =>
        ((e) => ({
          row: e[2],
          col: e[3],
          mode: e[4],
          data: {
            row2: e[5],
            col2: e[6],
            kcs: [ae(e[7], e[8]), ae(e[9], e[10])],
            delay: ae(e[11], e[12]),
          },
        }))(e);
    })(),
    macroProtocol: new (class {
      macroData(e) {
        const t = jr("Read", e);
        return ce(t);
      }
      setMacroData(e) {
        const t = jr("Write", e);
        return ce(t);
      }
      getMacroData(e) {
        return $r(e);
      }
      macroMode(e) {
        const t = Zr("Read", e);
        return ce(t);
      }
      setMacroMode(e) {
        const t = Zr("Write", e);
        return ce(t);
      }
      getMacroModeData(e) {
        return Jr(e);
      }
      macroRecData(e) {
        return $r(e);
      }
      macroModeRecData(e) {
        return Jr(e);
      }
    })(),
    systemProtocol: new (class {
      getAppToBoot() {
        return ce([an, cn]);
      }
      getBootToApp() {
        return ce([an, dn]);
      }
      getValiDatePack() {
        return ce([an, ln]);
      }
      getFlash(e) {
        const t = ((e) => {
          const { address: t, data: r } = e,
            n = le(t),
            i = se(r.length);
          return [an, un, ...n, ...i, ...r];
        })(e);
        return ce(t);
      }
    })(),
    threeModeProtocol: new (class {
      getBasicInfo() {
        return ce([fn, hn]);
      }
      setSleepTime(e) {
        const t = ((e) => {
          const { shallowSleepTime: t, deepSleepTime: r } = e,
            n = le(t),
            i = le(r);
          return [fn, gn, ...n, ...i];
        })(e);
        return ce(t);
      }
      getSleepTime() {
        return ce([fn, pn]);
      }
      getThreeModeName(e) {
        return ((e) =>
          ({
            [J.USB]: "USB",
            [J.Mode2_4G]: "2.4G",
            [J.Bluetooth1]: "蓝牙1",
            [J.Bluetooth2]: "蓝牙2",
            [J.Bluetooth3]: "蓝牙3",
          })[e] || "未知模式")(e);
      }
      parseThreeModeBasicInfo(e) {
        return ((e) => {
          if (!e || e.length < 5)
            return {
              status: -1,
              statusText: "数据长度不足",
              mode: 0,
              charge: 0,
              battery: 0,
            };
          const t = e[1];
          return {
            status: t,
            statusText: 0 === t ? "success" : "fail",
            mode: e[2],
            charge: e[3],
            battery: e[4],
          };
        })(e);
      }
      parseThreeModeBasicInfoData(e) {
        return ((e) => {
          if (!e || e.length < 5) throw new Error("数据长度不足");
          return { mode: e[2], charge: e[3], battery: e[4] };
        })(e);
      }
      parseThreeModeGetSleepTime(e) {
        return ((e) => {
          if (!e || e.length < 10)
            return {
              status: -1,
              statusText: "数据长度不足",
              shallowSleepTime: 0,
              deepSleepTime: 0,
            };
          const t = e[1];
          return {
            status: t,
            statusText: 0 === t ? "获取成功" : "获取失败",
            shallowSleepTime: e[2] | (e[3] << 8) | (e[4] << 16) | (e[5] << 24),
            deepSleepTime: e[6] | (e[7] << 8) | (e[8] << 16) | (e[9] << 24),
          };
        })(e);
      }
      parseThreeModeGetSleepTimeData(e) {
        return ((e) => {
          if (!e || e.length < 10) throw new Error("数据长度不足");
          return {
            shallowSleepTime: e[2] | (e[3] << 8) | (e[4] << 16) | (e[5] << 24),
            deepSleepTime: e[6] | (e[7] << 8) | (e[8] << 16) | (e[9] << 24),
          };
        })(e);
      }
      parseThreeModeSleepTime(e) {
        return ((e) => ({
          shallowSleepTime: e[2] | (e[3] << 8) | (e[4] << 16) | (e[5] << 24),
          deepSleepTime: e[6] | (e[7] << 8) | (e[8] << 16) | (e[9] << 24),
        }))(e);
      }
    })(),
  };
export {
  F as AxisDataType,
  O as AxisLibrary,
  U as BlackoutMode,
  L as CRW,
  X as CalibrateSetting,
  ee as ChargeStatusType,
  C as CompatibilityProtocol,
  E as ConfigSwitchSetting,
  M as DeviceSetting,
  v as DeviceType,
  I as DisplayerMode,
  H as FirmwareUpgradeMode,
  e as GlobalFeature,
  a as GlobalFeatureAxisLibrary,
  s as GlobalFeatureCalibration,
  l as GlobalFeatureKeyboardLightLibrary,
  c as GlobalFeatureLightArea,
  u as GlobalFeatureLightLibrary,
  i as GlobalFeatureRateOfReturn,
  t as GlobalFeatureReset,
  r as GlobalFeatureSave,
  o as GlobalFeatureSwitchConfig,
  n as GlobalFeatureSystem,
  b as HandleProtocol,
  N as HandleSetting,
  W as HigherKeyMode,
  V as HigherKeySOCDMode,
  T as KeyLayout,
  D as KeyboardSubType,
  Y as KeycodesOperation,
  P as Layout,
  d as LightArea,
  p as LightBrightness,
  f as LightConfig,
  y as LightDir,
  S as LightDynamicMode,
  A as LightProtocol,
  w as LightSleep,
  m as LightSpeed,
  h as LightSwitch,
  g as LightType,
  k as MacroSetting,
  x as PerformanceType,
  R as Protocol,
  te as RESERVE_VALUE,
  G as RW,
  K as ReportRate,
  B as SwitchSetting,
  $ as ThreeDProtocol,
  j as ThreeModeSetting,
  J as ThreeModeType,
  Q as VoicePlayControl,
  q as VoiceRealTimeControl,
  _ as VoiceSpaceControl,
  z as VoiceType,
  Z as VoiceUpdateStatus,
  re as constantsByte,
  Dn as default,
};
