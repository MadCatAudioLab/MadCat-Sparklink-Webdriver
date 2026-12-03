"use strict";
var e, t, r, o, n, i, s, a, c, u, l, d, p, g, h, f, m, y;
(Object.defineProperty(exports, "__esModule", { value: !0 }),
  (exports.GlobalFeature = void 0),
  ((e = exports.GlobalFeature || (exports.GlobalFeature = {}))[
    (e.ResetFactory = 1)
  ] = "ResetFactory"),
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
  (e[(e.ShakeOptimizationSwitch = 16)] = "ShakeOptimizationSwitch"),
  (e[(e.USBModeSetting = 18)] = "USBModeSetting"),
  (e[(e.DoubleColorLightingQuery = 18)] = "DoubleColorLightingQuery"),
  (exports.GlobalFeatureReset = void 0),
  ((t = exports.GlobalFeatureReset || (exports.GlobalFeatureReset = {}))[
    (t.All = 0)
  ] = "All"),
  (t[(t.Calibration = 1)] = "Calibration"),
  (t[(t.Performance = 2)] = "Performance"),
  (t[(t.Lighting = 3)] = "Lighting"),
  (t[(t.Layout = 4)] = "Layout"),
  (t[(t.HigherKey = 5)] = "HigherKey"),
  (t[(t.Macro = 6)] = "Macro"),
  (t[(t.Axis = 7)] = "Axis"),
  (exports.GlobalFeatureSave = void 0),
  ((r = exports.GlobalFeatureSave || (exports.GlobalFeatureSave = {}))[
    (r.All = 0)
  ] = "All"),
  (r[(r.Calibration = 1)] = "Calibration"),
  (r[(r.Performance = 2)] = "Performance"),
  (r[(r.Lighting = 3)] = "Lighting"),
  (r[(r.Layout = 4)] = "Layout"),
  (r[(r.HigherKey = 5)] = "HigherKey"),
  (r[(r.Macro = 6)] = "Macro"),
  (r[(r.Axis = 7)] = "Axis"),
  (r[(r.HighPollingRateReset = 15)] = "HighPollingRateReset"),
  (exports.GlobalFeatureSystem = void 0),
  ((o = exports.GlobalFeatureSystem || (exports.GlobalFeatureSystem = {}))[
    (o.WIN = 0)
  ] = "WIN"),
  (o[(o.MAC = 1)] = "MAC"),
  (exports.GlobalFeatureRateOfReturn = void 0),
  ((n =
    exports.GlobalFeatureRateOfReturn ||
    (exports.GlobalFeatureRateOfReturn = {}))[(n.R8KHz = 0)] = "R8KHz"),
  (n[(n.R4KHz = 1)] = "R4KHz"),
  (n[(n.R2KHz = 2)] = "R2KHz"),
  (n[(n.R1KHz = 3)] = "R1KHz"),
  (n[(n.R500Hz = 4)] = "R500Hz"),
  (n[(n.R250Hz = 5)] = "R250Hz"),
  (n[(n.R125Hz = 6)] = "R125Hz"),
  (exports.GlobalFeatureSwitchConfig = void 0),
  ((i =
    exports.GlobalFeatureSwitchConfig ||
    (exports.GlobalFeatureSwitchConfig = {}))[(i.Config1 = 0)] = "Config1"),
  (i[(i.Config2 = 1)] = "Config2"),
  (i[(i.Config3 = 2)] = "Config3"),
  (i[(i.Config4 = 3)] = "Config4"),
  (exports.GlobalFeatureCalibration = void 0),
  ((s =
    exports.GlobalFeatureCalibration ||
    (exports.GlobalFeatureCalibration = {}))[(s.Open = 0)] = "Open"),
  (s[(s.Close = 1)] = "Close"),
  (exports.GlobalFeatureAxisLibrary = void 0),
  ((a =
    exports.GlobalFeatureAxisLibrary ||
    (exports.GlobalFeatureAxisLibrary = {}))[(a.All = 0)] = "All"),
  (exports.GlobalFeatureLightArea = void 0),
  ((c =
    exports.GlobalFeatureLightArea || (exports.GlobalFeatureLightArea = {}))[
    (c.Keyboard = 0)
  ] = "Keyboard"),
  (c[(c.Decorate1 = 1)] = "Decorate1"),
  (c[(c.Decorate2 = 2)] = "Decorate2"),
  (c[(c.Decorate3 = 3)] = "Decorate3"),
  (c[(c.Decorate4 = 4)] = "Decorate4"),
  (c[(c.Decorate5 = 5)] = "Decorate5"),
  (exports.GlobalFeatureLightLibrary = void 0),
  ((u =
    exports.GlobalFeatureLightLibrary ||
    (exports.GlobalFeatureLightLibrary = {}))[(u.Keyboard = 1)] = "Keyboard"),
  (u[(u.Decorate = 2)] = "Decorate"),
  (exports.GlobalFeatureKeyboardLightLibrary = void 0),
  ((l =
    exports.GlobalFeatureKeyboardLightLibrary ||
    (exports.GlobalFeatureKeyboardLightLibrary = {}))[(l.ripple = 1)] =
    "ripple"),
  (l[(l.EbbAndFlow = 2)] = "EbbAndFlow"),
  (l[(l.RippleGently = 3)] = "RippleGently"),
  (l[(l.RotatingStorm = 4)] = "RotatingStorm"),
  (l[(l.LuckyRainbow = 5)] = "LuckyRainbow"),
  (l[(l.ShiningRainbow = 6)] = "ShiningRainbow"),
  (l[(l.Shining = 7)] = "Shining"),
  (l[(l.MovingWindow = 8)] = "MovingWindow"),
  (l[(l.WaveTransformation = 9)] = "WaveTransformation"),
  (l[(l.Jump = 16)] = "Jump"),
  (l[(l.Shift = 10)] = "Shift"),
  (l[(l.SineCurve = 11)] = "SineCurve"),
  (l[(l.CloudFlow = 12)] = "CloudFlow"),
  (l[(l.Blooming = 13)] = "Blooming"),
  (l[(l.Rainbow = 14)] = "Rainbow"),
  (l[(l.Rainfall = 15)] = "Rainfall"),
  (exports.USBModeSubCommand = void 0),
  ((d = exports.USBModeSubCommand || (exports.USBModeSubCommand = {}))[
    (d.GetStatus = 1)
  ] = "GetStatus"),
  (d[(d.GetStoredMode = 2)] = "GetStoredMode"),
  (d[(d.SetMode = 3)] = "SetMode"),
  (exports.USBRunMode = void 0),
  ((p = exports.USBRunMode || (exports.USBRunMode = {}))[(p.USB2_0 = 0)] =
    "USB2_0"),
  (p[(p.USB3_0_8K = 1)] = "USB3_0_8K"),
  (p[(p.USB3_0_16K = 2)] = "USB3_0_16K"),
  (p[(p.USB3_0_32K = 3)] = "USB3_0_32K"),
  (exports.USBDriverStatus = void 0),
  ((g = exports.USBDriverStatus || (exports.USBDriverStatus = {}))[
    (g.NotInstalled = 0)
  ] = "NotInstalled"),
  (g[(g.Installed = 1)] = "Installed"),
  (exports.DoubleColorLightingArea = void 0),
  ((h =
    exports.DoubleColorLightingArea || (exports.DoubleColorLightingArea = {}))[
    (h.KeyboardUpper = 0)
  ] = "KeyboardUpper"),
  (h[(h.KeyboardLower = 1)] = "KeyboardLower"),
  (h[(h.Decorate1 = 2)] = "Decorate1"),
  (h[(h.Decorate2 = 3)] = "Decorate2"),
  (h[(h.Decorate3 = 4)] = "Decorate3"),
  (h[(h.Decorate4 = 5)] = "Decorate4"),
  (h[(h.Decorate5 = 6)] = "Decorate5"),
  (exports.DoubleColorLightingConfig = void 0),
  ((f =
    exports.DoubleColorLightingConfig ||
    (exports.DoubleColorLightingConfig = {}))[(f.Base = 0)] = "Base"),
  (f[(f.Palette = 1)] = "Palette"),
  (f[(f.ColorCorrection = 2)] = "ColorCorrection"),
  (f[(f.Brightness = 3)] = "Brightness"),
  (f[(f.ColorIndex = 4)] = "ColorIndex"),
  (exports.DoubleColorLightingCommand = void 0),
  ((m =
    exports.DoubleColorLightingCommand ||
    (exports.DoubleColorLightingCommand = {}))[(m.Read = 1)] = "Read"),
  (m[(m.Write = 2)] = "Write"),
  (m[(m.Frame = 3)] = "Frame"),
  (m[(m.Custom = 4)] = "Custom"),
  (m[(m.DirectDrive = 5)] = "DirectDrive"),
  (m[(m.Caps = 6)] = "Caps"),
  (m[(m.Enabled = 7)] = "Enabled"),
  (exports.DoubleColorLightingOperation = void 0),
  ((y =
    exports.DoubleColorLightingOperation ||
    (exports.DoubleColorLightingOperation = {}))[(y.Write = 0)] = "Write"),
  (y[(y.Read = 1)] = "Read"));
const x = 15,
  S = 100;
var w,
  b,
  D,
  C,
  R,
  L,
  v,
  M,
  P,
  T,
  F,
  G,
  A,
  K,
  N,
  E,
  O,
  B,
  k,
  V,
  I,
  U,
  H,
  _,
  W,
  z,
  Z,
  $,
  Q,
  q,
  j,
  J,
  X,
  Y,
  ee;
((exports.LightArea = void 0),
  ((w = exports.LightArea || (exports.LightArea = {}))[(w.Keyboard = 0)] =
    "Keyboard"),
  (w[(w.Decorate1 = 1)] = "Decorate1"),
  (w[(w.Decorate2 = 2)] = "Decorate2"),
  (w[(w.Decorate3 = 3)] = "Decorate3"),
  (w[(w.Decorate4 = 4)] = "Decorate4"),
  (w[(w.Decorate5 = 5)] = "Decorate5"),
  (exports.LightConfig = void 0),
  ((b = exports.LightConfig || (exports.LightConfig = {}))[(b.Base = 0)] =
    "Base"),
  (b[(b.Palette = 1)] = "Palette"),
  (b[(b.ColorCorrection = 2)] = "ColorCorrection"),
  (exports.LightSwitch = void 0),
  ((D = exports.LightSwitch || (exports.LightSwitch = {}))[(D.Close = 0)] =
    "Close"),
  (D[(D.OpenDown = 1)] = "OpenDown"),
  (D[(D.OpenUp = 2)] = "OpenUp"),
  (D[(D.Open = 3)] = "Open"),
  (exports.LightType = void 0),
  ((C = exports.LightType || (exports.LightType = {}))[(C.Static = 0)] =
    "Static"),
  (C[(C.Dynamic = 1)] = "Dynamic"),
  (C[(C.Custom = 2)] = "Custom"),
  (exports.LightBrightness = void 0),
  ((R = exports.LightBrightness || (exports.LightBrightness = {}))[
    (R.Brightness1 = 0)
  ] = "Brightness1"),
  (R[(R.Brightness2 = 1)] = "Brightness2"),
  (R[(R.Brightness3 = 2)] = "Brightness3"),
  (R[(R.Brightness4 = 3)] = "Brightness4"),
  (exports.LightSpeed = void 0),
  ((L = exports.LightSpeed || (exports.LightSpeed = {}))[(L.Speed1 = 0)] =
    "Speed1"),
  (L[(L.Speed2 = 1)] = "Speed2"),
  (L[(L.Speed3 = 2)] = "Speed3"),
  (L[(L.Speed4 = 3)] = "Speed4"),
  (L[(L.Speed5 = 4)] = "Speed5"),
  (exports.LightDir = void 0),
  ((v = exports.LightDir || (exports.LightDir = {}))[(v.Forward = 0)] =
    "Forward"),
  (v[(v.Backward = 1)] = "Backward"),
  (exports.LightSleep = void 0),
  ((M = exports.LightSleep || (exports.LightSleep = {}))[(M.Default = 0)] =
    "Default"),
  (M[(M.Min1 = 1)] = "Min1"),
  (M[(M.Min2 = 2)] = "Min2"),
  (M[(M.Min3 = 3)] = "Min3"),
  (M[(M.Min5 = 5)] = "Min5"),
  (M[(M.Min10 = 10)] = "Min10"),
  (M[(M.Min15 = 15)] = "Min15"),
  (M[(M.Min20 = 20)] = "Min20"),
  (M[(M.Min25 = 25)] = "Min25"),
  (M[(M.Min30 = 30)] = "Min30"),
  (M[(M.Min45 = 45)] = "Min45"),
  (M[(M.Min60 = 60)] = "Min60"),
  (M[(M.Min120 = 120)] = "Min120"),
  (exports.LightDynamicMode = void 0),
  ((P = exports.LightDynamicMode || (exports.LightDynamicMode = {}))[
    (P.Ripple = 1)
  ] = "Ripple"),
  (P[(P.EbbAndFlow = 2)] = "EbbAndFlow"),
  (P[(P.RippleGently = 3)] = "RippleGently"),
  (P[(P.RotatingStorm = 4)] = "RotatingStorm"),
  (P[(P.LuckyRainbow = 5)] = "LuckyRainbow"),
  (P[(P.ShiningRainbow = 6)] = "ShiningRainbow"),
  (P[(P.Shining = 7)] = "Shining"),
  (P[(P.MovingWindow = 8)] = "MovingWindow"),
  (P[(P.WaveTransformation = 9)] = "WaveTransformation"),
  (P[(P.Jump = 16)] = "Jump"),
  (P[(P.Shift = 10)] = "Shift"),
  (P[(P.SineCurve = 11)] = "SineCurve"),
  (P[(P.CloudFlow = 12)] = "CloudFlow"),
  (P[(P.Blooming = 13)] = "Blooming"),
  (P[(P.Rainbow = 14)] = "Rainbow"),
  (P[(P.Rainfall = 15)] = "Rainfall"),
  (exports.DeviceType = void 0),
  ((T = exports.DeviceType || (exports.DeviceType = {}))[(T.Keyboard = 1)] =
    "Keyboard"),
  (T[(T.Mouse = 2)] = "Mouse"),
  (T[(T.Gamepad = 3)] = "Gamepad"),
  (T[(T.Headset = 4)] = "Headset"),
  (exports.KeyboardSubType = void 0),
  ((F = exports.KeyboardSubType || (exports.KeyboardSubType = {}))[
    (F.MagneticAxisWired = 0)
  ] = "MagneticAxisWired"),
  (F[(F.MagneticAxisTripleMode = 1)] = "MagneticAxisTripleMode"),
  (F[(F.MagneticAxisWiredWithScreen = 2)] = "MagneticAxisWiredWithScreen"),
  (F[(F.MechanicalAxisWired = 3)] = "MechanicalAxisWired"),
  (F[(F.MechanicalAxisTripleMode = 4)] = "MechanicalAxisTripleMode"),
  (F[(F.MechanicalAxisWiredWithScreen = 5)] = "MechanicalAxisWiredWithScreen"),
  (F[(F.OpticalAxisWired = 6)] = "OpticalAxisWired"),
  (F[(F.OpticalAxisTripleMode = 7)] = "OpticalAxisTripleMode"),
  (F[(F.OpticalAxisWiredWithScreen = 8)] = "OpticalAxisWiredWithScreen"),
  (F[(F.InductiveAxisWired = 9)] = "InductiveAxisWired"),
  (F[(F.InductiveAxisTripleMode = 10)] = "InductiveAxisTripleMode"),
  (F[(F.InductiveAxisWiredWithScreen = 11)] = "InductiveAxisWiredWithScreen"),
  (F[(F.MagneticAxisWiredFullScreen = 12)] = "MagneticAxisWiredFullScreen"),
  (F[(F.MagneticAxisWiredVibration = 13)] = "MagneticAxisWiredVibration"),
  (F[(F.MagneticAxisWiredVoice = 14)] = "MagneticAxisWiredVoice"),
  (F[(F.MagneticAxisWiredVibrationVoice = 15)] =
    "MagneticAxisWiredVibrationVoice"),
  (F[(F.MagneticAxisWiredGamepad = 16)] = "MagneticAxisWiredGamepad"),
  (exports.Protocol = void 0),
  ((G = exports.Protocol || (exports.Protocol = {}))[(G.Device = 1)] =
    "Device"),
  (G[(G.Global = 2)] = "Global"),
  (G[(G.LayoutAndKey = 3)] = "LayoutAndKey"),
  (G[(G.Performance = 4)] = "Performance"),
  (G[(G.Lighting = 5)] = "Lighting"),
  (G[(G.HigherKey = 6)] = "HigherKey"),
  (G[(G.Macro = 7)] = "Macro"),
  (G[(G.FirmwareUpgrade = 8)] = "FirmwareUpgrade"),
  (G[(G.Displayer = 12)] = "Displayer"),
  (G[(G.CustomCommand = 10)] = "CustomCommand"),
  (G[(G.Voice = 14)] = "Voice"),
  (G[(G.Touch = 15)] = "Touch"),
  (G[(G.ThreeMode = 13)] = "ThreeMode"),
  (G[(G.Handle = 16)] = "Handle"),
  (G[(G.ThreeD = 17)] = "ThreeD"),
  (G[(G.DoubleColorLighting = 19)] = "DoubleColorLighting"),
  (exports.DeviceSetting = void 0),
  ((A = exports.DeviceSetting || (exports.DeviceSetting = {}))[
    (A.Protocol = 1)
  ] = "Protocol"),
  (A[(A.DeviceInfo = 2)] = "DeviceInfo"),
  (A[(A.DeviceFeature = 3)] = "DeviceFeature"),
  (exports.HandleProtocol = void 0),
  ((K = exports.HandleProtocol || (exports.HandleProtocol = {}))[(K.Read = 1)] =
    "Read"),
  (K[(K.Setting = 2)] = "Setting"),
  (exports.CompatibilityProtocol = void 0),
  ((N = exports.CompatibilityProtocol || (exports.CompatibilityProtocol = {}))[
    (N.Compatibility = 1)
  ] = "Compatibility"),
  (exports.HandleSetting = void 0),
  ((E = exports.HandleSetting || (exports.HandleSetting = {}))[(E.Open = 1)] =
    "Open"),
  (E[(E.Close = 0)] = "Close"),
  (exports.LightProtocol = void 0),
  ((O = exports.LightProtocol || (exports.LightProtocol = {}))[
    (O.ReadBack = 3)
  ] = "ReadBack"),
  (O[(O.Custom = 4)] = "Custom"),
  (O[(O.DirectDrive = 5)] = "DirectDrive"),
  (O[(O.Caps = 6)] = "Caps"),
  (exports.RW = void 0),
  ((B = exports.RW || (exports.RW = {}))[(B.Read = 1)] = "Read"),
  (B[(B.Write = 2)] = "Write"),
  (exports.CRW = void 0),
  ((k = exports.CRW || (exports.CRW = {}))[(k.ReadList = 0)] = "ReadList"),
  (k[(k.Read = 1)] = "Read"),
  (k[(k.Write = 2)] = "Write"),
  (exports.PerformanceType = void 0),
  ((V = exports.PerformanceType || (exports.PerformanceType = {}))[
    (V.GetPerformance = 1)
  ] = "GetPerformance"),
  (V[(V.SetPerformance = 2)] = "SetPerformance"),
  (V[(V.AxisData = 3)] = "AxisData"),
  (exports.PerformanceTriggerMode = void 0),
  ((I =
    exports.PerformanceTriggerMode || (exports.PerformanceTriggerMode = {}))[
    (I.Normal = 0)
  ] = "Normal"),
  (I[(I.RT = 1)] = "RT"),
  (I[(I.IntervalRT = 2)] = "IntervalRT"),
  (exports.AxisDataType = void 0),
  ((U = exports.AxisDataType || (exports.AxisDataType = {}))[(U.ADC = 0)] =
    "ADC"),
  (U[(U.Route = 1)] = "Route"),
  (U[(U.Calibrate = 2)] = "Calibrate"),
  (U[(U.KeyStatus = 3)] = "KeyStatus"),
  (exports.KeyLayout = void 0),
  ((H = exports.KeyLayout || (exports.KeyLayout = {}))[(H.GetKeyLayout = 1)] =
    "GetKeyLayout"),
  (H[(H.SetKeyLayout = 2)] = "SetKeyLayout"),
  (H[(H.GetKeyCode = 3)] = "GetKeyCode"),
  (H[(H.SetKeyCode = 4)] = "SetKeyCode"),
  (H[(H.GetKeyLayoutStyle = 5)] = "GetKeyLayoutStyle"),
  (H[(H.GetKeyLayoutDefault = 6)] = "GetKeyLayoutDefault"),
  (exports.Layout = void 0),
  ((_ = exports.Layout || (exports.Layout = {}))[(_.Layout104 = 0)] =
    "Layout104"),
  (_[(_.Layout87 = 1)] = "Layout87"),
  (_[(_.Layout99 = 2)] = "Layout99"),
  (_[(_.Layout68 = 3)] = "Layout68"),
  (_[(_.Layout75 = 4)] = "Layout75"),
  (_[(_.Layout84 = 5)] = "Layout84"),
  (exports.ReportRate = void 0),
  ((W = exports.ReportRate || (exports.ReportRate = {}))[(W.R8KHz = 0)] =
    "R8KHz"),
  (W[(W.R4KHz = 1)] = "R4KHz"),
  (W[(W.R1KHz = 3)] = "R1KHz"),
  (W[(W.R500Hz = 4)] = "R500Hz"),
  (W[(W.R250Hz = 5)] = "R250Hz"),
  (W[(W.R125Hz = 6)] = "R125Hz"),
  (exports.ConfigSwitchSetting = void 0),
  ((z = exports.ConfigSwitchSetting || (exports.ConfigSwitchSetting = {}))[
    (z.Config1 = 0)
  ] = "Config1"),
  (z[(z.Config2 = 1)] = "Config2"),
  (z[(z.Config3 = 2)] = "Config3"),
  (z[(z.Config4 = 3)] = "Config4"),
  (exports.SwitchSetting = void 0),
  ((Z = exports.SwitchSetting || (exports.SwitchSetting = {}))[(Z.Open = 0)] =
    "Open"),
  (Z[(Z.Close = 1)] = "Close"),
  (exports.AxisLibrary = void 0),
  (($ = exports.AxisLibrary || (exports.AxisLibrary = {}))[($.Query = 1)] =
    "Query"),
  ($[($.QueryCurrent = 2)] = "QueryCurrent"),
  (exports.MacroSetting = void 0),
  ((Q = exports.MacroSetting || (exports.MacroSetting = {}))[
    (Q.GetMacroMode = 1)
  ] = "GetMacroMode"),
  (Q[(Q.SetMacroMode = 2)] = "SetMacroMode"),
  (Q[(Q.GetMacro = 3)] = "GetMacro"),
  (Q[(Q.SetMacro = 4)] = "SetMacro"),
  (exports.HigherKeyMode = void 0),
  ((q = exports.HigherKeyMode || (exports.HigherKeyMode = {}))[(q.NONE = 0)] =
    "NONE"),
  (q[(q.DKS = 1)] = "DKS"),
  (q[(q.MPT = 2)] = "MPT"),
  (q[(q.MT = 3)] = "MT"),
  (q[(q.TGL = 4)] = "TGL"),
  (q[(q.END = 5)] = "END"),
  (q[(q.SOCD = 6)] = "SOCD"),
  (q[(q.RS = 7)] = "RS"),
  (q[(q.MDS = 8)] = "MDS"),
  (q[(q.TURBO = 9)] = "TURBO"),
  (q[(q.SOCDV2 = 10)] = "SOCDV2"),
  (q[(q.SOCD4 = 15)] = "SOCD4"),
  (exports.HigherKeySOCDMode = void 0),
  ((j = exports.HigherKeySOCDMode || (exports.HigherKeySOCDMode = {}))[
    (j.Cover = 0)
  ] = "Cover"),
  (j[(j.PriorityA = 1)] = "PriorityA"),
  (j[(j.PriorityB = 2)] = "PriorityB"),
  (j[(j.Neutral = 3)] = "Neutral"),
  (exports.HigherKeySOCD4Mode = void 0),
  ((J = exports.HigherKeySOCD4Mode || (exports.HigherKeySOCD4Mode = {}))[
    (J.Cover = 0)
  ] = "Cover"),
  (J[(J.FirstPressPriority = 1)] = "FirstPressPriority"),
  (J[(J.LowestIndexPriority = 2)] = "LowestIndexPriority"),
  (J[(J.Neutral = 3)] = "Neutral"),
  (exports.FirmwareUpgradeMode = void 0),
  ((X = exports.FirmwareUpgradeMode || (exports.FirmwareUpgradeMode = {}))[
    (X.AppToBoot = 1)
  ] = "AppToBoot"),
  (X[(X.Flash = 2)] = "Flash"),
  (X[(X.ValiDate = 3)] = "ValiDate"),
  (X[(X.BootToApp = 4)] = "BootToApp"),
  (exports.DisplayerMode = void 0),
  ((Y = exports.DisplayerMode || (exports.DisplayerMode = {}))[(Y.Info = 1)] =
    "Info"),
  (Y[(Y.ImageResources = 2)] = "ImageResources"),
  (Y[(Y.UpgradeFlash = 3)] = "UpgradeFlash"),
  (Y[(Y.GIF = 4)] = "GIF"),
  (Y[(Y.bootAnimation = 5)] = "bootAnimation"),
  (exports.DisplayerType = void 0),
  ((ee = exports.DisplayerType || (exports.DisplayerType = {}))[
    (ee.Screen1_47Inch = 0)
  ] = "Screen1_47Inch"),
  (ee[(ee.Screen1_14Inch = 1)] = "Screen1_14Inch"),
  (ee[(ee.Screen2_01Inch = 2)] = "Screen2_01Inch"),
  (ee[(ee.Screen1_12Inch = 3)] = "Screen1_12Inch"));
const te = {
  [exports.DisplayerType.Screen1_47Inch]: { width: 320, height: 172 },
  [exports.DisplayerType.Screen1_14Inch]: { width: 240, height: 135 },
  [exports.DisplayerType.Screen2_01Inch]: { width: 296, height: 240 },
  [exports.DisplayerType.Screen1_12Inch]: { width: 160, height: 50 },
};
var re, oe, ne, ie, se, ae, ce, ue, le, de, pe, ge;
((exports.BlackoutMode = void 0),
  ((re = exports.BlackoutMode || (exports.BlackoutMode = {}))[(re.Mid = 1)] =
    "Mid"),
  (re[(re.Open = 255)] = "Open"),
  (re[(re.Close = 0)] = "Close"),
  (exports.VoiceType = void 0),
  ((oe = exports.VoiceType || (exports.VoiceType = {}))[
    (oe.GetVoiceParams = 1)
  ] = "GetVoiceParams"),
  (oe[(oe.GetTrumpetListAndPosition = 2)] = "GetTrumpetListAndPosition"),
  (oe[(oe.StartVoiceUpdate = 3)] = "StartVoiceUpdate"),
  (oe[(oe.SendVoiceFile = 4)] = "SendVoiceFile"),
  (oe[(oe.StopVoiceUpdate = 5)] = "StopVoiceUpdate"),
  (oe[(oe.ReadVoiceInfo = 6)] = "ReadVoiceInfo"),
  (oe[(oe.StartReadVoiceFile = 7)] = "StartReadVoiceFile"),
  (oe[(oe.ReadVoiceFile = 8)] = "ReadVoiceFile"),
  (oe[(oe.StopReadVoiceFile = 9)] = "StopReadVoiceFile"),
  (oe[(oe.PlayVoiceRealTime = 10)] = "PlayVoiceRealTime"),
  (oe[(oe.PlayVoice = 11)] = "PlayVoice"),
  (oe[(oe.VoiceSpaceManagement = 12)] = "VoiceSpaceManagement"),
  (oe[(oe.WriteKeyVoice = 13)] = "WriteKeyVoice"),
  (oe[(oe.ReadKeyVoice = 14)] = "ReadKeyVoice"),
  (oe[(oe.ReadKeyVoiceByPosition = 15)] = "ReadKeyVoiceByPosition"),
  (exports.VoicePlayControl = void 0),
  ((ne = exports.VoicePlayControl || (exports.VoicePlayControl = {}))[
    (ne.Stop = 0)
  ] = "Stop"),
  (ne[(ne.Start = 1)] = "Start"),
  (ne[(ne.Volume = 2)] = "Volume"),
  (exports.VoiceRealTimeControl = void 0),
  ((ie = exports.VoiceRealTimeControl || (exports.VoiceRealTimeControl = {}))[
    (ie.Stop = 0)
  ] = "Stop"),
  (ie[(ie.Start = 1)] = "Start"),
  (ie[(ie.TransmitDirect = 2)] = "TransmitDirect"),
  (ie[(ie.TransmitADPCM = 3)] = "TransmitADPCM"),
  (ie[(ie.RestartDirect = 4)] = "RestartDirect"),
  (ie[(ie.RestartADPCM = 5)] = "RestartADPCM"),
  (exports.VoiceSpaceControl = void 0),
  ((se = exports.VoiceSpaceControl || (exports.VoiceSpaceControl = {}))[
    (se.DeleteAllVoice = 1)
  ] = "DeleteAllVoice"),
  (se[(se.DeleteAllKeyMapping = 2)] = "DeleteAllKeyMapping"),
  (se[(se.DeleteKeyMapping = 3)] = "DeleteKeyMapping"),
  (se[(se.DeleteVoiceByNumber = 4)] = "DeleteVoiceByNumber"),
  (se[(se.Defragment = 5)] = "Defragment"),
  (exports.VoiceUpdateStatus = void 0),
  ((ae = exports.VoiceUpdateStatus || (exports.VoiceUpdateStatus = {}))[
    (ae.Success = 0)
  ] = "Success"),
  (ae[(ae.UpdatingVoiceData = 1)] = "UpdatingVoiceData"),
  (ae[(ae.RealTimePlaying = 2)] = "RealTimePlaying"),
  (ae[(ae.BufferAlmostFull = 3)] = "BufferAlmostFull"),
  (ae[(ae.BufferAlmostEmpty = 4)] = "BufferAlmostEmpty"),
  (ae[(ae.BufferFull = 5)] = "BufferFull"),
  (ae[(ae.PeripheralFault = 255)] = "PeripheralFault"),
  (ae[(ae.IndexNotFound = 254)] = "IndexNotFound"),
  (ae[(ae.ParameterError = 253)] = "ParameterError"),
  (ae[(ae.ChecksumError = 252)] = "ChecksumError"),
  (ae[(ae.CommandRejected = 251)] = "CommandRejected"),
  (ae[(ae.InsufficientSpace = 250)] = "InsufficientSpace"),
  (ae[(ae.TidySpace = 249)] = "TidySpace"),
  (exports.ThreeModeSetting = void 0),
  ((ce = exports.ThreeModeSetting || (exports.ThreeModeSetting = {}))[
    (ce.GetBasicInfo = 1)
  ] = "GetBasicInfo"),
  (ce[(ce.SetSleepTime = 2)] = "SetSleepTime"),
  (ce[(ce.GetSleepTime = 3)] = "GetSleepTime"),
  (exports.ThreeModeType = void 0),
  ((ue = exports.ThreeModeType || (exports.ThreeModeType = {}))[(ue.USB = 0)] =
    "USB"),
  (ue[(ue.Mode2_4G = 1)] = "Mode2_4G"),
  (ue[(ue.Bluetooth1 = 2)] = "Bluetooth1"),
  (ue[(ue.Bluetooth2 = 3)] = "Bluetooth2"),
  (ue[(ue.Bluetooth3 = 4)] = "Bluetooth3"),
  (exports.ThreeDProtocol = void 0),
  ((le = exports.ThreeDProtocol || (exports.ThreeDProtocol = {}))[
    (le.GetPerformance = 1)
  ] = "GetPerformance"),
  (le[(le.SetPerformance = 2)] = "SetPerformance"),
  (le[(le.CalibrateSetting = 3)] = "CalibrateSetting"),
  (le[(le.GetThreeDData = 4)] = "GetThreeDData"),
  (le[(le.KeycodesSetting = 5)] = "KeycodesSetting"),
  (le[(le.GetAxisCount = 6)] = "GetAxisCount"),
  (exports.CalibrateSetting = void 0),
  ((de = exports.CalibrateSetting || (exports.CalibrateSetting = {}))[
    (de.Close = 0)
  ] = "Close"),
  (de[(de.Open = 1)] = "Open"),
  (exports.KeycodesOperation = void 0),
  ((pe = exports.KeycodesOperation || (exports.KeycodesOperation = {}))[
    (pe.GetKeycode = 1)
  ] = "GetKeycode"),
  (pe[(pe.SetKeycode = 2)] = "SetKeycode"),
  (exports.ChargeStatusType = void 0),
  ((ge = exports.ChargeStatusType || (exports.ChargeStatusType = {}))[
    (ge.NotCharging = 0)
  ] = "NotCharging"),
  (ge[(ge.Charging = 1)] = "Charging"));
const he = 255;
var fe;
((exports.KeyboardColorSubCommand = void 0),
  ((fe =
    exports.KeyboardColorSubCommand || (exports.KeyboardColorSubCommand = {}))[
    (fe.Read = 1)
  ] = "Read"),
  (fe[(fe.Write = 2)] = "Write"));
var me = Object.freeze({
  __proto__: null,
  get AxisDataType() {
    return exports.AxisDataType;
  },
  get AxisLibrary() {
    return exports.AxisLibrary;
  },
  get BlackoutMode() {
    return exports.BlackoutMode;
  },
  get CRW() {
    return exports.CRW;
  },
  get CalibrateSetting() {
    return exports.CalibrateSetting;
  },
  get ChargeStatusType() {
    return exports.ChargeStatusType;
  },
  get CompatibilityProtocol() {
    return exports.CompatibilityProtocol;
  },
  get ConfigSwitchSetting() {
    return exports.ConfigSwitchSetting;
  },
  DOUBLE_COLOR_LIGHTING_COLOR_BYTES: 4,
  DOUBLE_COLOR_LIGHTING_PACKET_SIZE: x,
  DOUBLE_COLOR_LIGHTING_PALETTE_SIZE: 8,
  DOUBLE_COLOR_LIGHTING_VALUE_MAX: S,
  get DeviceSetting() {
    return exports.DeviceSetting;
  },
  get DeviceType() {
    return exports.DeviceType;
  },
  get DisplayerMode() {
    return exports.DisplayerMode;
  },
  DisplayerScreenSize: te,
  get DisplayerType() {
    return exports.DisplayerType;
  },
  get DoubleColorLightingArea() {
    return exports.DoubleColorLightingArea;
  },
  get DoubleColorLightingCommand() {
    return exports.DoubleColorLightingCommand;
  },
  get DoubleColorLightingConfig() {
    return exports.DoubleColorLightingConfig;
  },
  get DoubleColorLightingOperation() {
    return exports.DoubleColorLightingOperation;
  },
  get FirmwareUpgradeMode() {
    return exports.FirmwareUpgradeMode;
  },
  get GlobalFeature() {
    return exports.GlobalFeature;
  },
  get GlobalFeatureAxisLibrary() {
    return exports.GlobalFeatureAxisLibrary;
  },
  get GlobalFeatureCalibration() {
    return exports.GlobalFeatureCalibration;
  },
  get GlobalFeatureKeyboardLightLibrary() {
    return exports.GlobalFeatureKeyboardLightLibrary;
  },
  get GlobalFeatureLightArea() {
    return exports.GlobalFeatureLightArea;
  },
  get GlobalFeatureLightLibrary() {
    return exports.GlobalFeatureLightLibrary;
  },
  get GlobalFeatureRateOfReturn() {
    return exports.GlobalFeatureRateOfReturn;
  },
  get GlobalFeatureReset() {
    return exports.GlobalFeatureReset;
  },
  get GlobalFeatureSave() {
    return exports.GlobalFeatureSave;
  },
  get GlobalFeatureSwitchConfig() {
    return exports.GlobalFeatureSwitchConfig;
  },
  get GlobalFeatureSystem() {
    return exports.GlobalFeatureSystem;
  },
  get HandleProtocol() {
    return exports.HandleProtocol;
  },
  get HandleSetting() {
    return exports.HandleSetting;
  },
  get HigherKeyMode() {
    return exports.HigherKeyMode;
  },
  get HigherKeySOCD4Mode() {
    return exports.HigherKeySOCD4Mode;
  },
  get HigherKeySOCDMode() {
    return exports.HigherKeySOCDMode;
  },
  get KeyLayout() {
    return exports.KeyLayout;
  },
  KeyboardColor: 1,
  get KeyboardColorSubCommand() {
    return exports.KeyboardColorSubCommand;
  },
  get KeyboardSubType() {
    return exports.KeyboardSubType;
  },
  get KeycodesOperation() {
    return exports.KeycodesOperation;
  },
  get Layout() {
    return exports.Layout;
  },
  get LightArea() {
    return exports.LightArea;
  },
  get LightBrightness() {
    return exports.LightBrightness;
  },
  get LightConfig() {
    return exports.LightConfig;
  },
  get LightDir() {
    return exports.LightDir;
  },
  get LightDynamicMode() {
    return exports.LightDynamicMode;
  },
  get LightProtocol() {
    return exports.LightProtocol;
  },
  get LightSleep() {
    return exports.LightSleep;
  },
  get LightSpeed() {
    return exports.LightSpeed;
  },
  get LightSwitch() {
    return exports.LightSwitch;
  },
  get LightType() {
    return exports.LightType;
  },
  get MacroSetting() {
    return exports.MacroSetting;
  },
  get PerformanceTriggerMode() {
    return exports.PerformanceTriggerMode;
  },
  get PerformanceType() {
    return exports.PerformanceType;
  },
  get Protocol() {
    return exports.Protocol;
  },
  RESERVE_VALUE: he,
  get RW() {
    return exports.RW;
  },
  get ReportRate() {
    return exports.ReportRate;
  },
  get SwitchSetting() {
    return exports.SwitchSetting;
  },
  get ThreeDProtocol() {
    return exports.ThreeDProtocol;
  },
  get ThreeModeSetting() {
    return exports.ThreeModeSetting;
  },
  get ThreeModeType() {
    return exports.ThreeModeType;
  },
  get USBDriverStatus() {
    return exports.USBDriverStatus;
  },
  get USBModeSubCommand() {
    return exports.USBModeSubCommand;
  },
  get USBRunMode() {
    return exports.USBRunMode;
  },
  get VoicePlayControl() {
    return exports.VoicePlayControl;
  },
  get VoiceRealTimeControl() {
    return exports.VoiceRealTimeControl;
  },
  get VoiceSpaceControl() {
    return exports.VoiceSpaceControl;
  },
  get VoiceType() {
    return exports.VoiceType;
  },
  get VoiceUpdateStatus() {
    return exports.VoiceUpdateStatus;
  },
});
const { CustomCommand: ye } = exports.Protocol,
  xe = (e, t) => {
    if (!Number.isInteger(e) || e < 0 || e > 255)
      throw new RangeError(`${t} must be an integer between 0 and 255`);
  },
  Se = (e, t, r) => {
    if (!Array.isArray(e)) throw new TypeError(`${r} must be an array`);
    if (e.length > t)
      throw new RangeError(`${r} length must be less than or equal to ${t}`);
    const o = new Array(t).fill(0);
    return (
      e.forEach((e, t) => {
        (xe(e, `${r}[${t}]`), (o[t] = e));
      }),
      o
    );
  },
  we = (e) => {
    if ("string" == typeof e) {
      const t = Array.from(new TextEncoder().encode(e));
      return Se(t, 56, "name");
    }
    return Se(e, 56, "name");
  },
  be = (e) => {
    if (!Array.isArray(e)) throw new TypeError("disabledKeys must be an array");
    if (e.length > 16)
      throw new RangeError(
        "disabledKeys length must be less than or equal to 16",
      );
    const t = new Array(32).fill(0);
    return (
      e.forEach((e, r) => {
        (((e, t) => {
          if (!Number.isInteger(e) || e < 0 || e > 65535)
            throw new RangeError(`${t} must be an integer between 0 and 65535`);
        })(e, `disabledKeys[${r}]`),
          (t[2 * r] = 255 & e),
          (t[2 * r + 1] = (e >> 8) & 255));
      }),
      t
    );
  },
  De = (e) => {
    const { functionId: t } = e;
    return (xe(t, "functionId"), [ye, 3, t]);
  },
  Ce = (e) => {
    const { step: t } = e;
    return (xe(t, "step"), [ye, 5, t]);
  },
  Re = (e) => {
    const t = e.filter((e) => 0 !== e && 255 !== e);
    return 0 === t.length ? "" : new TextDecoder().decode(new Uint8Array(t));
  },
  Le = (e) => Array.from(e instanceof Uint8Array ? e : new Uint8Array(e)),
  ve = (e) => e.every((e) => 255 === e),
  Me = (e) => {
    const t = Le(e);
    return { functionId: t[2], status: t[3], success: 0 === t[3] };
  },
  Pe = (e) => {
    const t = Le(e),
      r = t[2] ?? 0,
      o = t[3] ?? 0;
    return {
      count: r,
      status: o,
      disabledKeys: t
        .slice(4, 36)
        .slice(0, 2 * Math.min(r, 16))
        .reduce(
          (e, t, r, o) => (r % 2 == 0 && e.push(t | ((o[r + 1] ?? 0) << 8)), e),
          [],
        ),
      success: 0 === o,
    };
  },
  Te = (e) => {
    const t = Le(e);
    return { step: t[2], percentage: t[3], status: t[4], success: 0 === t[4] };
  },
  Fe = (e) => 255 & e,
  Ge = (e) => (e >> 8) & 255,
  Ae = (e) => [Fe(e), Ge(e)],
  Ke = (e, t) => (t << 8) | e,
  Ne = (e) => {
    const t = e.reduce(
      (t, r, o) => (o % 2 == 0 && t.push((e[o + 1] << 8) | r), t),
      [],
    );
    return new Uint16Array(t);
  },
  Ee = (e, t, r = 255) => {
    if (!Number.isInteger(e) || e < 0 || e > r)
      throw new RangeError(`${t} must be an integer between 0 and ${r}`);
    return e;
  },
  Oe = (e) => {
    const t = new Uint8Array(64).fill(0);
    return (
      e.forEach((e, r) => {
        t[r] = e;
      }),
      t
    );
  },
  Be = (e, t) => Object.keys(e).find((r) => e[r] === t),
  ke = (e) => {
    const t = [],
      r = Array.from(e);
    for (let e = 0; e < 1; e++) t.push(...r.slice(21 * e, 21 * (e + 1)));
    return t;
  },
  Ve = (e) => [255 & e, (e >> 8) & 255, (e >> 16) & 255, (e >> 24) & 255],
  Ie = (e, t, r, o) => e | (t << 8) | (r << 16) | (o << 24),
  Ue = (e) => {
    const t = e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24);
    return {
      status: (t >> 31) & 1,
      delay: (t >> 16) & 32767,
      keyCode: 65535 & t,
    };
  };
const { Device: He } = exports.Protocol;
const { Displayer: _e } = exports.Protocol;
const { Global: We, CustomCommand: ze } = exports.Protocol,
  {
    ResetFactory: Ze,
    SaveParam: $e,
    SystemSetting: Qe,
    ReportRateSetting: qe,
    ConfigSwitch: je,
    RtPrecisionQuery: Je,
    MacroSpaceInfoQuery: Xe,
    CalibrationSetting: Ye,
    AxisLibraryQuery: et,
    EffectAreaQuery: tt,
    ModifyDefaultAxis: rt,
    DoubleLightingQuery: ot,
    SpecialLightingQuery: nt,
    SleepTimeQuery: it,
    ShakeOptimizationSwitch: st,
  } = exports.GlobalFeature,
  at = (e, t = "WIN") => {
    const r = exports.GlobalFeatureSystem[t],
      o = exports.CRW[e],
      n = [We, Qe, o];
    return "Write" === e ? [...n, r] : n;
  },
  ct = (e, t = "Config1") => {
    const r = exports.GlobalFeatureSwitchConfig[t],
      o = exports.CRW[e],
      n = [We, je, o];
    return "Write" === e ? [...n, r] : n;
  },
  ut = (e, t) => {
    const r = [10, 1, exports.CRW[e]];
    return "Write" === e ? [...r, ...t, 0] : r;
  };
/*!
 *  decimal.js v10.5.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var lt,
  dt,
  pt = 9e15,
  gt = 1e9,
  ht = "0123456789abcdef",
  ft =
    "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058",
  mt =
    "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789",
  yt = {
    precision: 20,
    rounding: 4,
    modulo: 1,
    toExpNeg: -7,
    toExpPos: 21,
    minE: -9e15,
    maxE: pt,
    crypto: !1,
  },
  xt = !0,
  St = "[DecimalError] ",
  wt = St + "Invalid argument: ",
  bt = St + "Precision limit exceeded",
  Dt = St + "crypto unavailable",
  Ct = "[object Decimal]",
  Rt = Math.floor,
  Lt = Math.pow,
  vt = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
  Mt = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
  Pt = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
  Tt = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
  Ft = 1e7,
  Gt = ft.length - 1,
  At = mt.length - 1,
  Kt = { toStringTag: Ct };
function Nt(e) {
  var t,
    r,
    o,
    n = e.length - 1,
    i = "",
    s = e[0];
  if (n > 0) {
    for (i += s, t = 1; t < n; t++)
      ((r = 7 - (o = e[t] + "").length) && (i += zt(r)), (i += o));
    (r = 7 - (o = (s = e[t]) + "").length) && (i += zt(r));
  } else if (0 === s) return "0";
  for (; s % 10 == 0;) s /= 10;
  return i + s;
}
function Et(e, t, r) {
  if (e !== ~~e || e < t || e > r) throw Error(wt + e);
}
function Ot(e, t, r, o) {
  var n, i, s, a;
  for (i = e[0]; i >= 10; i /= 10) --t;
  return (
    --t < 0 ? ((t += 7), (n = 0)) : ((n = Math.ceil((t + 1) / 7)), (t %= 7)),
    (i = Lt(10, 7 - t)),
    (a = (e[n] % i) | 0),
    null == o
      ? t < 3
        ? (0 == t ? (a = (a / 100) | 0) : 1 == t && (a = (a / 10) | 0),
          (s =
            (r < 4 && 99999 == a) ||
            (r > 3 && 49999 == a) ||
            5e4 == a ||
            0 == a))
        : (s =
            (((r < 4 && a + 1 == i) || (r > 3 && a + 1 == i / 2)) &&
              ((e[n + 1] / i / 100) | 0) == Lt(10, t - 2) - 1) ||
            ((a == i / 2 || 0 == a) && !((e[n + 1] / i / 100) | 0)))
      : t < 4
        ? (0 == t
            ? (a = (a / 1e3) | 0)
            : 1 == t
              ? (a = (a / 100) | 0)
              : 2 == t && (a = (a / 10) | 0),
          (s = ((o || r < 4) && 9999 == a) || (!o && r > 3 && 4999 == a)))
        : (s =
            (((o || r < 4) && a + 1 == i) || (!o && r > 3 && a + 1 == i / 2)) &&
            ((e[n + 1] / i / 1e3) | 0) == Lt(10, t - 3) - 1),
    s
  );
}
function Bt(e, t, r) {
  for (var o, n, i = [0], s = 0, a = e.length; s < a;) {
    for (n = i.length; n--;) i[n] *= t;
    for (i[0] += ht.indexOf(e.charAt(s++)), o = 0; o < i.length; o++)
      i[o] > r - 1 &&
        (void 0 === i[o + 1] && (i[o + 1] = 0),
        (i[o + 1] += (i[o] / r) | 0),
        (i[o] %= r));
  }
  return i.reverse();
}
((Kt.absoluteValue = Kt.abs =
  function () {
    var e = new this.constructor(this);
    return (e.s < 0 && (e.s = 1), Vt(e));
  }),
  (Kt.ceil = function () {
    return Vt(new this.constructor(this), this.e + 1, 2);
  }),
  (Kt.clampedTo = Kt.clamp =
    function (e, t) {
      var r = this,
        o = r.constructor;
      if (((e = new o(e)), (t = new o(t)), !e.s || !t.s)) return new o(NaN);
      if (e.gt(t)) throw Error(wt + t);
      return r.cmp(e) < 0 ? e : r.cmp(t) > 0 ? t : new o(r);
    }),
  (Kt.comparedTo = Kt.cmp =
    function (e) {
      var t,
        r,
        o,
        n,
        i = this,
        s = i.d,
        a = (e = new i.constructor(e)).d,
        c = i.s,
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
      if (i.e !== e.e) return (i.e > e.e) ^ (c < 0) ? 1 : -1;
      for (t = 0, r = (o = s.length) < (n = a.length) ? o : n; t < r; ++t)
        if (s[t] !== a[t]) return (s[t] > a[t]) ^ (c < 0) ? 1 : -1;
      return o === n ? 0 : (o > n) ^ (c < 0) ? 1 : -1;
    }),
  (Kt.cosine = Kt.cos =
    function () {
      var e,
        t,
        r = this,
        o = r.constructor;
      return r.d
        ? r.d[0]
          ? ((e = o.precision),
            (t = o.rounding),
            (o.precision = e + Math.max(r.e, r.sd()) + 7),
            (o.rounding = 1),
            (r = (function (e, t) {
              var r, o, n;
              if (t.isZero()) return t;
              ((o = t.d.length),
                o < 32
                  ? (n = (1 / tr(4, (r = Math.ceil(o / 3)))).toString())
                  : ((r = 16), (n = "2.3283064365386962890625e-10")));
              ((e.precision += r), (t = er(e, 1, t.times(n), new e(1))));
              for (var i = r; i--;) {
                var s = t.times(t);
                t = s.times(s).minus(s).times(8).plus(1);
              }
              return ((e.precision -= r), t);
            })(o, rr(o, r))),
            (o.precision = e),
            (o.rounding = t),
            Vt(2 == dt || 3 == dt ? r.neg() : r, e, t, !0))
          : new o(1)
        : new o(NaN);
    }),
  (Kt.cubeRoot = Kt.cbrt =
    function () {
      var e,
        t,
        r,
        o,
        n,
        i,
        s,
        a,
        c,
        u,
        l = this,
        d = l.constructor;
      if (!l.isFinite() || l.isZero()) return new d(l);
      for (
        xt = !1,
          (i = l.s * Lt(l.s * l, 1 / 3)) && Math.abs(i) != 1 / 0
            ? (o = new d(i.toString()))
            : ((r = Nt(l.d)),
              (i = ((e = l.e) - r.length + 1) % 3) &&
                (r += 1 == i || -2 == i ? "0" : "00"),
              (i = Lt(r, 1 / 3)),
              (e = Rt((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2))),
              ((o = new d(
                (r =
                  i == 1 / 0
                    ? "5e" + e
                    : (r = i.toExponential()).slice(0, r.indexOf("e") + 1) + e),
              )).s = l.s)),
          s = (e = d.precision) + 3;
        ;
      )
        if (
          ((u = (c = (a = o).times(a).times(a)).plus(l)),
          (o = kt(u.plus(l).times(a), u.plus(c), s + 2, 1)),
          Nt(a.d).slice(0, s) === (r = Nt(o.d)).slice(0, s))
        ) {
          if ("9999" != (r = r.slice(s - 3, s + 1)) && (n || "4999" != r)) {
            (+r && (+r.slice(1) || "5" != r.charAt(0))) ||
              (Vt(o, e + 1, 1), (t = !o.times(o).times(o).eq(l)));
            break;
          }
          if (!n && (Vt(a, e + 1, 0), a.times(a).times(a).eq(l))) {
            o = a;
            break;
          }
          ((s += 4), (n = 1));
        }
      return ((xt = !0), Vt(o, e, d.rounding, t));
    }),
  (Kt.decimalPlaces = Kt.dp =
    function () {
      var e,
        t = this.d,
        r = NaN;
      if (t) {
        if (((r = 7 * ((e = t.length - 1) - Rt(this.e / 7))), (e = t[e])))
          for (; e % 10 == 0; e /= 10) r--;
        r < 0 && (r = 0);
      }
      return r;
    }),
  (Kt.dividedBy = Kt.div =
    function (e) {
      return kt(this, new this.constructor(e));
    }),
  (Kt.dividedToIntegerBy = Kt.divToInt =
    function (e) {
      var t = this.constructor;
      return Vt(kt(this, new t(e), 0, 1, 1), t.precision, t.rounding);
    }),
  (Kt.equals = Kt.eq =
    function (e) {
      return 0 === this.cmp(e);
    }),
  (Kt.floor = function () {
    return Vt(new this.constructor(this), this.e + 1, 3);
  }),
  (Kt.greaterThan = Kt.gt =
    function (e) {
      return this.cmp(e) > 0;
    }),
  (Kt.greaterThanOrEqualTo = Kt.gte =
    function (e) {
      var t = this.cmp(e);
      return 1 == t || 0 === t;
    }),
  (Kt.hyperbolicCosine = Kt.cosh =
    function () {
      var e,
        t,
        r,
        o,
        n,
        i = this,
        s = i.constructor,
        a = new s(1);
      if (!i.isFinite()) return new s(i.s ? 1 / 0 : NaN);
      if (i.isZero()) return a;
      ((r = s.precision),
        (o = s.rounding),
        (s.precision = r + Math.max(i.e, i.sd()) + 4),
        (s.rounding = 1),
        (n = i.d.length) < 32
          ? (t = (1 / tr(4, (e = Math.ceil(n / 3)))).toString())
          : ((e = 16), (t = "2.3283064365386962890625e-10")),
        (i = er(s, 1, i.times(t), new s(1), !0)));
      for (var c, u = e, l = new s(8); u--;)
        ((c = i.times(i)), (i = a.minus(c.times(l.minus(c.times(l))))));
      return Vt(i, (s.precision = r), (s.rounding = o), !0);
    }),
  (Kt.hyperbolicSine = Kt.sinh =
    function () {
      var e,
        t,
        r,
        o,
        n = this,
        i = n.constructor;
      if (!n.isFinite() || n.isZero()) return new i(n);
      if (
        ((t = i.precision),
        (r = i.rounding),
        (i.precision = t + Math.max(n.e, n.sd()) + 4),
        (i.rounding = 1),
        (o = n.d.length) < 3)
      )
        n = er(i, 2, n, n, !0);
      else {
        ((e = (e = 1.4 * Math.sqrt(o)) > 16 ? 16 : 0 | e),
          (n = er(i, 2, (n = n.times(1 / tr(5, e))), n, !0)));
        for (var s, a = new i(5), c = new i(16), u = new i(20); e--;)
          ((s = n.times(n)),
            (n = n.times(a.plus(s.times(c.times(s).plus(u))))));
      }
      return ((i.precision = t), (i.rounding = r), Vt(n, t, r, !0));
    }),
  (Kt.hyperbolicTangent = Kt.tanh =
    function () {
      var e,
        t,
        r = this,
        o = r.constructor;
      return r.isFinite()
        ? r.isZero()
          ? new o(r)
          : ((e = o.precision),
            (t = o.rounding),
            (o.precision = e + 7),
            (o.rounding = 1),
            kt(r.sinh(), r.cosh(), (o.precision = e), (o.rounding = t)))
        : new o(r.s);
    }),
  (Kt.inverseCosine = Kt.acos =
    function () {
      var e = this,
        t = e.constructor,
        r = e.abs().cmp(1),
        o = t.precision,
        n = t.rounding;
      return -1 !== r
        ? 0 === r
          ? e.isNeg()
            ? _t(t, o, n)
            : new t(0)
          : new t(NaN)
        : e.isZero()
          ? _t(t, o + 4, n).times(0.5)
          : ((t.precision = o + 6),
            (t.rounding = 1),
            (e = new t(1).minus(e).div(e.plus(1)).sqrt().atan()),
            (t.precision = o),
            (t.rounding = n),
            e.times(2));
    }),
  (Kt.inverseHyperbolicCosine = Kt.acosh =
    function () {
      var e,
        t,
        r = this,
        o = r.constructor;
      return r.lte(1)
        ? new o(r.eq(1) ? 0 : NaN)
        : r.isFinite()
          ? ((e = o.precision),
            (t = o.rounding),
            (o.precision = e + Math.max(Math.abs(r.e), r.sd()) + 4),
            (o.rounding = 1),
            (xt = !1),
            (r = r.times(r).minus(1).sqrt().plus(r)),
            (xt = !0),
            (o.precision = e),
            (o.rounding = t),
            r.ln())
          : new o(r);
    }),
  (Kt.inverseHyperbolicSine = Kt.asinh =
    function () {
      var e,
        t,
        r = this,
        o = r.constructor;
      return !r.isFinite() || r.isZero()
        ? new o(r)
        : ((e = o.precision),
          (t = o.rounding),
          (o.precision = e + 2 * Math.max(Math.abs(r.e), r.sd()) + 6),
          (o.rounding = 1),
          (xt = !1),
          (r = r.times(r).plus(1).sqrt().plus(r)),
          (xt = !0),
          (o.precision = e),
          (o.rounding = t),
          r.ln());
    }),
  (Kt.inverseHyperbolicTangent = Kt.atanh =
    function () {
      var e,
        t,
        r,
        o,
        n = this,
        i = n.constructor;
      return n.isFinite()
        ? n.e >= 0
          ? new i(n.abs().eq(1) ? n.s / 0 : n.isZero() ? n : NaN)
          : ((e = i.precision),
            (t = i.rounding),
            (o = n.sd()),
            Math.max(o, e) < 2 * -n.e - 1
              ? Vt(new i(n), e, t, !0)
              : ((i.precision = r = o - n.e),
                (n = kt(n.plus(1), new i(1).minus(n), r + e, 1)),
                (i.precision = e + 4),
                (i.rounding = 1),
                (n = n.ln()),
                (i.precision = e),
                (i.rounding = t),
                n.times(0.5)))
        : new i(NaN);
    }),
  (Kt.inverseSine = Kt.asin =
    function () {
      var e,
        t,
        r,
        o,
        n = this,
        i = n.constructor;
      return n.isZero()
        ? new i(n)
        : ((t = n.abs().cmp(1)),
          (r = i.precision),
          (o = i.rounding),
          -1 !== t
            ? 0 === t
              ? (((e = _t(i, r + 4, o).times(0.5)).s = n.s), e)
              : new i(NaN)
            : ((i.precision = r + 6),
              (i.rounding = 1),
              (n = n.div(new i(1).minus(n.times(n)).sqrt().plus(1)).atan()),
              (i.precision = r),
              (i.rounding = o),
              n.times(2)));
    }),
  (Kt.inverseTangent = Kt.atan =
    function () {
      var e,
        t,
        r,
        o,
        n,
        i,
        s,
        a,
        c,
        u = this,
        l = u.constructor,
        d = l.precision,
        p = l.rounding;
      if (u.isFinite()) {
        if (u.isZero()) return new l(u);
        if (u.abs().eq(1) && d + 4 <= At)
          return (((s = _t(l, d + 4, p).times(0.25)).s = u.s), s);
      } else {
        if (!u.s) return new l(NaN);
        if (d + 4 <= At) return (((s = _t(l, d + 4, p).times(0.5)).s = u.s), s);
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
        xt = !1,
          t = Math.ceil(a / 7),
          o = 1,
          c = u.times(u),
          s = new l(u),
          n = u;
        -1 !== e;
      )
        if (
          ((n = n.times(c)),
          (i = s.minus(n.div((o += 2)))),
          (n = n.times(c)),
          void 0 !== (s = i.plus(n.div((o += 2)))).d[t])
        )
          for (e = t; s.d[e] === i.d[e] && e--;);
      return (
        r && (s = s.times(2 << (r - 1))),
        (xt = !0),
        Vt(s, (l.precision = d), (l.rounding = p), !0)
      );
    }),
  (Kt.isFinite = function () {
    return !!this.d;
  }),
  (Kt.isInteger = Kt.isInt =
    function () {
      return !!this.d && Rt(this.e / 7) > this.d.length - 2;
    }),
  (Kt.isNaN = function () {
    return !this.s;
  }),
  (Kt.isNegative = Kt.isNeg =
    function () {
      return this.s < 0;
    }),
  (Kt.isPositive = Kt.isPos =
    function () {
      return this.s > 0;
    }),
  (Kt.isZero = function () {
    return !!this.d && 0 === this.d[0];
  }),
  (Kt.lessThan = Kt.lt =
    function (e) {
      return this.cmp(e) < 0;
    }),
  (Kt.lessThanOrEqualTo = Kt.lte =
    function (e) {
      return this.cmp(e) < 1;
    }),
  (Kt.logarithm = Kt.log =
    function (e) {
      var t,
        r,
        o,
        n,
        i,
        s,
        a,
        c,
        u = this,
        l = u.constructor,
        d = l.precision,
        p = l.rounding;
      if (null == e) ((e = new l(10)), (t = !0));
      else {
        if (((r = (e = new l(e)).d), e.s < 0 || !r || !r[0] || e.eq(1)))
          return new l(NaN);
        t = e.eq(10);
      }
      if (((r = u.d), u.s < 0 || !r || !r[0] || u.eq(1)))
        return new l(r && !r[0] ? -1 / 0 : 1 != u.s ? NaN : r ? 0 : 1 / 0);
      if (t)
        if (r.length > 1) i = !0;
        else {
          for (n = r[0]; n % 10 == 0;) n /= 10;
          i = 1 !== n;
        }
      if (
        ((xt = !1),
        (s = jt(u, (a = d + 5))),
        (o = t ? Ht(l, a + 10) : jt(e, a)),
        Ot((c = kt(s, o, a, 1)).d, (n = d), p))
      )
        do {
          if (
            ((s = jt(u, (a += 10))),
            (o = t ? Ht(l, a + 10) : jt(e, a)),
            (c = kt(s, o, a, 1)),
            !i)
          ) {
            +Nt(c.d).slice(n + 1, n + 15) + 1 == 1e14 && (c = Vt(c, d + 1, 0));
            break;
          }
        } while (Ot(c.d, (n += 10), p));
      return ((xt = !0), Vt(c, d, p));
    }),
  (Kt.minus = Kt.sub =
    function (e) {
      var t,
        r,
        o,
        n,
        i,
        s,
        a,
        c,
        u,
        l,
        d,
        p,
        g = this,
        h = g.constructor;
      if (((e = new h(e)), !g.d || !e.d))
        return (
          g.s && e.s
            ? g.d
              ? (e.s = -e.s)
              : (e = new h(e.d || g.s !== e.s ? g : NaN))
            : (e = new h(NaN)),
          e
        );
      if (g.s != e.s) return ((e.s = -e.s), g.plus(e));
      if (
        ((u = g.d),
        (p = e.d),
        (a = h.precision),
        (c = h.rounding),
        !u[0] || !p[0])
      ) {
        if (p[0]) e.s = -e.s;
        else {
          if (!u[0]) return new h(3 === c ? -0 : 0);
          e = new h(g);
        }
        return xt ? Vt(e, a, c) : e;
      }
      if (
        ((r = Rt(e.e / 7)), (l = Rt(g.e / 7)), (u = u.slice()), (i = l - r))
      ) {
        for (
          (d = i < 0)
            ? ((t = u), (i = -i), (s = p.length))
            : ((t = p), (r = l), (s = u.length)),
            i > (o = Math.max(Math.ceil(a / 7), s) + 2) &&
              ((i = o), (t.length = 1)),
            t.reverse(),
            o = i;
          o--;
        )
          t.push(0);
        t.reverse();
      } else {
        for (
          (d = (o = u.length) < (s = p.length)) && (s = o), o = 0;
          o < s;
          o++
        )
          if (u[o] != p[o]) {
            d = u[o] < p[o];
            break;
          }
        i = 0;
      }
      for (
        d && ((t = u), (u = p), (p = t), (e.s = -e.s)),
          s = u.length,
          o = p.length - s;
        o > 0;
        --o
      )
        u[s++] = 0;
      for (o = p.length; o > i;) {
        if (u[--o] < p[o]) {
          for (n = o; n && 0 === u[--n];) u[n] = Ft - 1;
          (--u[n], (u[o] += Ft));
        }
        u[o] -= p[o];
      }
      for (; 0 === u[--s];) u.pop();
      for (; 0 === u[0]; u.shift()) --r;
      return u[0]
        ? ((e.d = u), (e.e = Ut(u, r)), xt ? Vt(e, a, c) : e)
        : new h(3 === c ? -0 : 0);
    }),
  (Kt.modulo = Kt.mod =
    function (e) {
      var t,
        r = this,
        o = r.constructor;
      return (
        (e = new o(e)),
        !r.d || !e.s || (e.d && !e.d[0])
          ? new o(NaN)
          : !e.d || (r.d && !r.d[0])
            ? Vt(new o(r), o.precision, o.rounding)
            : ((xt = !1),
              9 == o.modulo
                ? ((t = kt(r, e.abs(), 0, 3, 1)).s *= e.s)
                : (t = kt(r, e, 0, o.modulo, 1)),
              (t = t.times(e)),
              (xt = !0),
              r.minus(t))
      );
    }),
  (Kt.naturalExponential = Kt.exp =
    function () {
      return qt(this);
    }),
  (Kt.naturalLogarithm = Kt.ln =
    function () {
      return jt(this);
    }),
  (Kt.negated = Kt.neg =
    function () {
      var e = new this.constructor(this);
      return ((e.s = -e.s), Vt(e));
    }),
  (Kt.plus = Kt.add =
    function (e) {
      var t,
        r,
        o,
        n,
        i,
        s,
        a,
        c,
        u,
        l,
        d = this,
        p = d.constructor;
      if (((e = new p(e)), !d.d || !e.d))
        return (
          d.s && e.s
            ? d.d || (e = new p(e.d || d.s === e.s ? d : NaN))
            : (e = new p(NaN)),
          e
        );
      if (d.s != e.s) return ((e.s = -e.s), d.minus(e));
      if (
        ((u = d.d),
        (l = e.d),
        (a = p.precision),
        (c = p.rounding),
        !u[0] || !l[0])
      )
        return (l[0] || (e = new p(d)), xt ? Vt(e, a, c) : e);
      if (
        ((i = Rt(d.e / 7)), (o = Rt(e.e / 7)), (u = u.slice()), (n = i - o))
      ) {
        for (
          n < 0
            ? ((r = u), (n = -n), (s = l.length))
            : ((r = l), (o = i), (s = u.length)),
            n > (s = (i = Math.ceil(a / 7)) > s ? i + 1 : s + 1) &&
              ((n = s), (r.length = 1)),
            r.reverse();
          n--;
        )
          r.push(0);
        r.reverse();
      }
      for (
        (s = u.length) - (n = l.length) < 0 &&
          ((n = s), (r = l), (l = u), (u = r)),
          t = 0;
        n;
      )
        ((t = ((u[--n] = u[n] + l[n] + t) / Ft) | 0), (u[n] %= Ft));
      for (t && (u.unshift(t), ++o), s = u.length; 0 == u[--s];) u.pop();
      return ((e.d = u), (e.e = Ut(u, o)), xt ? Vt(e, a, c) : e);
    }),
  (Kt.precision = Kt.sd =
    function (e) {
      var t,
        r = this;
      if (void 0 !== e && e !== !!e && 1 !== e && 0 !== e) throw Error(wt + e);
      return (
        r.d ? ((t = Wt(r.d)), e && r.e + 1 > t && (t = r.e + 1)) : (t = NaN),
        t
      );
    }),
  (Kt.round = function () {
    var e = this,
      t = e.constructor;
    return Vt(new t(e), e.e + 1, t.rounding);
  }),
  (Kt.sine = Kt.sin =
    function () {
      var e,
        t,
        r = this,
        o = r.constructor;
      return r.isFinite()
        ? r.isZero()
          ? new o(r)
          : ((e = o.precision),
            (t = o.rounding),
            (o.precision = e + Math.max(r.e, r.sd()) + 7),
            (o.rounding = 1),
            (r = (function (e, t) {
              var r,
                o = t.d.length;
              if (o < 3) return t.isZero() ? t : er(e, 2, t, t);
              ((r = (r = 1.4 * Math.sqrt(o)) > 16 ? 16 : 0 | r),
                (t = t.times(1 / tr(5, r))),
                (t = er(e, 2, t, t)));
              for (var n, i = new e(5), s = new e(16), a = new e(20); r--;)
                ((n = t.times(t)),
                  (t = t.times(i.plus(n.times(s.times(n).minus(a))))));
              return t;
            })(o, rr(o, r))),
            (o.precision = e),
            (o.rounding = t),
            Vt(dt > 2 ? r.neg() : r, e, t, !0))
        : new o(NaN);
    }),
  (Kt.squareRoot = Kt.sqrt =
    function () {
      var e,
        t,
        r,
        o,
        n,
        i,
        s = this,
        a = s.d,
        c = s.e,
        u = s.s,
        l = s.constructor;
      if (1 !== u || !a || !a[0])
        return new l(!u || (u < 0 && (!a || a[0])) ? NaN : a ? s : 1 / 0);
      for (
        xt = !1,
          0 == (u = Math.sqrt(+s)) || u == 1 / 0
            ? (((t = Nt(a)).length + c) % 2 == 0 && (t += "0"),
              (u = Math.sqrt(t)),
              (c = Rt((c + 1) / 2) - (c < 0 || c % 2)),
              (o = new l(
                (t =
                  u == 1 / 0
                    ? "5e" + c
                    : (t = u.toExponential()).slice(0, t.indexOf("e") + 1) + c),
              )))
            : (o = new l(u.toString())),
          r = (c = l.precision) + 3;
        ;
      )
        if (
          ((o = (i = o).plus(kt(s, i, r + 2, 1)).times(0.5)),
          Nt(i.d).slice(0, r) === (t = Nt(o.d)).slice(0, r))
        ) {
          if ("9999" != (t = t.slice(r - 3, r + 1)) && (n || "4999" != t)) {
            (+t && (+t.slice(1) || "5" != t.charAt(0))) ||
              (Vt(o, c + 1, 1), (e = !o.times(o).eq(s)));
            break;
          }
          if (!n && (Vt(i, c + 1, 0), i.times(i).eq(s))) {
            o = i;
            break;
          }
          ((r += 4), (n = 1));
        }
      return ((xt = !0), Vt(o, c, l.rounding, e));
    }),
  (Kt.tangent = Kt.tan =
    function () {
      var e,
        t,
        r = this,
        o = r.constructor;
      return r.isFinite()
        ? r.isZero()
          ? new o(r)
          : ((e = o.precision),
            (t = o.rounding),
            (o.precision = e + 10),
            (o.rounding = 1),
            ((r = r.sin()).s = 1),
            (r = kt(r, new o(1).minus(r.times(r)).sqrt(), e + 10, 0)),
            (o.precision = e),
            (o.rounding = t),
            Vt(2 == dt || 4 == dt ? r.neg() : r, e, t, !0))
        : new o(NaN);
    }),
  (Kt.times = Kt.mul =
    function (e) {
      var t,
        r,
        o,
        n,
        i,
        s,
        a,
        c,
        u,
        l = this,
        d = l.constructor,
        p = l.d,
        g = (e = new d(e)).d;
      if (((e.s *= l.s), !(p && p[0] && g && g[0])))
        return new d(
          !e.s || (p && !p[0] && !g) || (g && !g[0] && !p)
            ? NaN
            : p && g
              ? 0 * e.s
              : e.s / 0,
        );
      for (
        r = Rt(l.e / 7) + Rt(e.e / 7),
          (c = p.length) < (u = g.length) &&
            ((i = p), (p = g), (g = i), (s = c), (c = u), (u = s)),
          i = [],
          o = s = c + u;
        o--;
      )
        i.push(0);
      for (o = u; --o >= 0;) {
        for (t = 0, n = c + o; n > o;)
          ((a = i[n] + g[o] * p[n - o - 1] + t),
            (i[n--] = (a % Ft) | 0),
            (t = (a / Ft) | 0));
        i[n] = ((i[n] + t) % Ft) | 0;
      }
      for (; !i[--s];) i.pop();
      return (
        t ? ++r : i.shift(),
        (e.d = i),
        (e.e = Ut(i, r)),
        xt ? Vt(e, d.precision, d.rounding) : e
      );
    }),
  (Kt.toBinary = function (e, t) {
    return or(this, 2, e, t);
  }),
  (Kt.toDecimalPlaces = Kt.toDP =
    function (e, t) {
      var r = this,
        o = r.constructor;
      return (
        (r = new o(r)),
        void 0 === e
          ? r
          : (Et(e, 0, gt),
            void 0 === t ? (t = o.rounding) : Et(t, 0, 8),
            Vt(r, e + r.e + 1, t))
      );
    }),
  (Kt.toExponential = function (e, t) {
    var r,
      o = this,
      n = o.constructor;
    return (
      void 0 === e
        ? (r = It(o, !0))
        : (Et(e, 0, gt),
          void 0 === t ? (t = n.rounding) : Et(t, 0, 8),
          (r = It((o = Vt(new n(o), e + 1, t)), !0, e + 1))),
      o.isNeg() && !o.isZero() ? "-" + r : r
    );
  }),
  (Kt.toFixed = function (e, t) {
    var r,
      o,
      n = this,
      i = n.constructor;
    return (
      void 0 === e
        ? (r = It(n))
        : (Et(e, 0, gt),
          void 0 === t ? (t = i.rounding) : Et(t, 0, 8),
          (r = It((o = Vt(new i(n), e + n.e + 1, t)), !1, e + o.e + 1))),
      n.isNeg() && !n.isZero() ? "-" + r : r
    );
  }),
  (Kt.toFraction = function (e) {
    var t,
      r,
      o,
      n,
      i,
      s,
      a,
      c,
      u,
      l,
      d,
      p,
      g = this,
      h = g.d,
      f = g.constructor;
    if (!h) return new f(g);
    if (
      ((u = r = new f(1)),
      (o = c = new f(0)),
      (s = (i = (t = new f(o)).e = Wt(h) - g.e - 1) % 7),
      (t.d[0] = Lt(10, s < 0 ? 7 + s : s)),
      null == e)
    )
      e = i > 0 ? t : u;
    else {
      if (!(a = new f(e)).isInt() || a.lt(u)) throw Error(wt + a);
      e = a.gt(t) ? (i > 0 ? t : u) : a;
    }
    for (
      xt = !1,
        a = new f(Nt(h)),
        l = f.precision,
        f.precision = i = 7 * h.length * 2;
      (d = kt(a, t, 0, 1, 1)), 1 != (n = r.plus(d.times(o))).cmp(e);
    )
      ((r = o),
        (o = n),
        (n = u),
        (u = c.plus(d.times(n))),
        (c = n),
        (n = t),
        (t = a.minus(d.times(n))),
        (a = n));
    return (
      (n = kt(e.minus(r), o, 0, 1, 1)),
      (c = c.plus(n.times(u))),
      (r = r.plus(n.times(o))),
      (c.s = u.s = g.s),
      (p =
        kt(u, o, i, 1)
          .minus(g)
          .abs()
          .cmp(kt(c, r, i, 1).minus(g).abs()) < 1
          ? [u, o]
          : [c, r]),
      (f.precision = l),
      (xt = !0),
      p
    );
  }),
  (Kt.toHexadecimal = Kt.toHex =
    function (e, t) {
      return or(this, 16, e, t);
    }),
  (Kt.toNearest = function (e, t) {
    var r = this,
      o = r.constructor;
    if (((r = new o(r)), null == e)) {
      if (!r.d) return r;
      ((e = new o(1)), (t = o.rounding));
    } else {
      if (((e = new o(e)), void 0 === t ? (t = o.rounding) : Et(t, 0, 8), !r.d))
        return e.s ? r : e;
      if (!e.d) return (e.s && (e.s = r.s), e);
    }
    return (
      e.d[0]
        ? ((xt = !1), (r = kt(r, e, 0, t, 1).times(e)), (xt = !0), Vt(r))
        : ((e.s = r.s), (r = e)),
      r
    );
  }),
  (Kt.toNumber = function () {
    return +this;
  }),
  (Kt.toOctal = function (e, t) {
    return or(this, 8, e, t);
  }),
  (Kt.toPower = Kt.pow =
    function (e) {
      var t,
        r,
        o,
        n,
        i,
        s,
        a = this,
        c = a.constructor,
        u = +(e = new c(e));
      if (!(a.d && e.d && a.d[0] && e.d[0])) return new c(Lt(+a, u));
      if ((a = new c(a)).eq(1)) return a;
      if (((o = c.precision), (i = c.rounding), e.eq(1))) return Vt(a, o, i);
      if (
        (t = Rt(e.e / 7)) >= e.d.length - 1 &&
        (r = u < 0 ? -u : u) <= 9007199254740991
      )
        return ((n = Zt(c, a, r, o)), e.s < 0 ? new c(1).div(n) : Vt(n, o, i));
      if ((s = a.s) < 0) {
        if (t < e.d.length - 1) return new c(NaN);
        if ((1 & e.d[t] || (s = 1), 0 == a.e && 1 == a.d[0] && 1 == a.d.length))
          return ((a.s = s), a);
      }
      return (t =
        0 != (r = Lt(+a, u)) && isFinite(r)
          ? new c(r + "").e
          : Rt(u * (Math.log("0." + Nt(a.d)) / Math.LN10 + a.e + 1))) >
        c.maxE + 1 || t < c.minE - 1
        ? new c(t > 0 ? s / 0 : 0)
        : ((xt = !1),
          (c.rounding = a.s = 1),
          (r = Math.min(12, (t + "").length)),
          (n = qt(e.times(jt(a, o + r)), o)).d &&
            Ot((n = Vt(n, o + 5, 1)).d, o, i) &&
            ((t = o + 10),
            +Nt((n = Vt(qt(e.times(jt(a, t + r)), t), t + 5, 1)).d).slice(
              o + 1,
              o + 15,
            ) +
              1 ==
              1e14 && (n = Vt(n, o + 1, 0))),
          (n.s = s),
          (xt = !0),
          (c.rounding = i),
          Vt(n, o, i));
    }),
  (Kt.toPrecision = function (e, t) {
    var r,
      o = this,
      n = o.constructor;
    return (
      void 0 === e
        ? (r = It(o, o.e <= n.toExpNeg || o.e >= n.toExpPos))
        : (Et(e, 1, gt),
          void 0 === t ? (t = n.rounding) : Et(t, 0, 8),
          (r = It((o = Vt(new n(o), e, t)), e <= o.e || o.e <= n.toExpNeg, e))),
      o.isNeg() && !o.isZero() ? "-" + r : r
    );
  }),
  (Kt.toSignificantDigits = Kt.toSD =
    function (e, t) {
      var r = this.constructor;
      return (
        void 0 === e
          ? ((e = r.precision), (t = r.rounding))
          : (Et(e, 1, gt), void 0 === t ? (t = r.rounding) : Et(t, 0, 8)),
        Vt(new r(this), e, t)
      );
    }),
  (Kt.toString = function () {
    var e = this,
      t = e.constructor,
      r = It(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
    return e.isNeg() && !e.isZero() ? "-" + r : r;
  }),
  (Kt.truncated = Kt.trunc =
    function () {
      return Vt(new this.constructor(this), this.e + 1, 1);
    }),
  (Kt.valueOf = Kt.toJSON =
    function () {
      var e = this,
        t = e.constructor,
        r = It(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
      return e.isNeg() ? "-" + r : r;
    }));
var kt = (function () {
  function e(e, t, r) {
    var o,
      n = 0,
      i = e.length;
    for (e = e.slice(); i--;)
      ((o = e[i] * t + n), (e[i] = (o % r) | 0), (n = (o / r) | 0));
    return (n && e.unshift(n), e);
  }
  function t(e, t, r, o) {
    var n, i;
    if (r != o) i = r > o ? 1 : -1;
    else
      for (n = i = 0; n < r; n++)
        if (e[n] != t[n]) {
          i = e[n] > t[n] ? 1 : -1;
          break;
        }
    return i;
  }
  function r(e, t, r, o) {
    for (var n = 0; r--;)
      ((e[r] -= n), (n = e[r] < t[r] ? 1 : 0), (e[r] = n * o + e[r] - t[r]));
    for (; !e[0] && e.length > 1;) e.shift();
  }
  return function (o, n, i, s, a, c) {
    var u,
      l,
      d,
      p,
      g,
      h,
      f,
      m,
      y,
      x,
      S,
      w,
      b,
      D,
      C,
      R,
      L,
      v,
      M,
      P,
      T = o.constructor,
      F = o.s == n.s ? 1 : -1,
      G = o.d,
      A = n.d;
    if (!(G && G[0] && A && A[0]))
      return new T(
        o.s && n.s && (G ? !A || G[0] != A[0] : A)
          ? (G && 0 == G[0]) || !A
            ? 0 * F
            : F / 0
          : NaN,
      );
    for (
      c
        ? ((g = 1), (l = o.e - n.e))
        : ((c = Ft), (g = 7), (l = Rt(o.e / g) - Rt(n.e / g))),
        M = A.length,
        L = G.length,
        x = (y = new T(F)).d = [],
        d = 0;
      A[d] == (G[d] || 0);
      d++
    );
    if (
      (A[d] > (G[d] || 0) && l--,
      null == i
        ? ((D = i = T.precision), (s = T.rounding))
        : (D = a ? i + (o.e - n.e) + 1 : i),
      D < 0)
    )
      (x.push(1), (h = !0));
    else {
      if (((D = (D / g + 2) | 0), (d = 0), 1 == M)) {
        for (p = 0, A = A[0], D++; (d < L || p) && D--; d++)
          ((C = p * c + (G[d] || 0)), (x[d] = (C / A) | 0), (p = (C % A) | 0));
        h = p || d < L;
      } else {
        for (
          (p = (c / (A[0] + 1)) | 0) > 1 &&
            ((A = e(A, p, c)),
            (G = e(G, p, c)),
            (M = A.length),
            (L = G.length)),
            R = M,
            w = (S = G.slice(0, M)).length;
          w < M;
        )
          S[w++] = 0;
        ((P = A.slice()).unshift(0), (v = A[0]), A[1] >= c / 2 && ++v);
        do {
          ((p = 0),
            (u = t(A, S, M, w)) < 0
              ? ((b = S[0]),
                M != w && (b = b * c + (S[1] || 0)),
                (p = (b / v) | 0) > 1
                  ? (p >= c && (p = c - 1),
                    1 ==
                      (u = t(
                        (f = e(A, p, c)),
                        S,
                        (m = f.length),
                        (w = S.length),
                      )) && (p--, r(f, M < m ? P : A, m, c)))
                  : (0 == p && (u = p = 1), (f = A.slice())),
                (m = f.length) < w && f.unshift(0),
                r(S, f, w, c),
                -1 == u &&
                  (u = t(A, S, M, (w = S.length))) < 1 &&
                  (p++, r(S, M < w ? P : A, w, c)),
                (w = S.length))
              : 0 === u && (p++, (S = [0])),
            (x[d++] = p),
            u && S[0] ? (S[w++] = G[R] || 0) : ((S = [G[R]]), (w = 1)));
        } while ((R++ < L || void 0 !== S[0]) && D--);
        h = void 0 !== S[0];
      }
      x[0] || x.shift();
    }
    if (1 == g) ((y.e = l), (lt = h));
    else {
      for (d = 1, p = x[0]; p >= 10; p /= 10) d++;
      ((y.e = d + l * g - 1), Vt(y, a ? i + y.e + 1 : i, s, h));
    }
    return y;
  };
})();
function Vt(e, t, r, o) {
  var n,
    i,
    s,
    a,
    c,
    u,
    l,
    d,
    p,
    g = e.constructor;
  e: if (null != t) {
    if (!(d = e.d)) return e;
    for (n = 1, a = d[0]; a >= 10; a /= 10) n++;
    if ((i = t - n) < 0)
      ((i += 7),
        (s = t),
        (c = (((l = d[(p = 0)]) / Lt(10, n - s - 1)) % 10) | 0));
    else if ((p = Math.ceil((i + 1) / 7)) >= (a = d.length)) {
      if (!o) break e;
      for (; a++ <= p;) d.push(0);
      ((l = c = 0), (n = 1), (s = (i %= 7) - 7 + 1));
    } else {
      for (l = a = d[p], n = 1; a >= 10; a /= 10) n++;
      c = (s = (i %= 7) - 7 + n) < 0 ? 0 : ((l / Lt(10, n - s - 1)) % 10) | 0;
    }
    if (
      ((o =
        o ||
        t < 0 ||
        void 0 !== d[p + 1] ||
        (s < 0 ? l : l % Lt(10, n - s - 1))),
      (u =
        r < 4
          ? (c || o) && (0 == r || r == (e.s < 0 ? 3 : 2))
          : c > 5 ||
            (5 == c &&
              (4 == r ||
                o ||
                (6 == r &&
                  ((i > 0 ? (s > 0 ? l / Lt(10, n - s) : 0) : d[p - 1]) % 10) &
                    1) ||
                r == (e.s < 0 ? 8 : 7)))),
      t < 1 || !d[0])
    )
      return (
        (d.length = 0),
        u
          ? ((t -= e.e + 1),
            (d[0] = Lt(10, (7 - (t % 7)) % 7)),
            (e.e = -t || 0))
          : (d[0] = e.e = 0),
        e
      );
    if (
      (0 == i
        ? ((d.length = p), (a = 1), p--)
        : ((d.length = p + 1),
          (a = Lt(10, 7 - i)),
          (d[p] = s > 0 ? (((l / Lt(10, n - s)) % Lt(10, s)) | 0) * a : 0)),
      u)
    )
      for (;;) {
        if (0 == p) {
          for (i = 1, s = d[0]; s >= 10; s /= 10) i++;
          for (s = d[0] += a, a = 1; s >= 10; s /= 10) a++;
          i != a && (e.e++, d[0] == Ft && (d[0] = 1));
          break;
        }
        if (((d[p] += a), d[p] != Ft)) break;
        ((d[p--] = 0), (a = 1));
      }
    for (i = d.length; 0 === d[--i];) d.pop();
  }
  return (
    xt &&
      (e.e > g.maxE
        ? ((e.d = null), (e.e = NaN))
        : e.e < g.minE && ((e.e = 0), (e.d = [0]))),
    e
  );
}
function It(e, t, r) {
  if (!e.isFinite()) return Jt(e);
  var o,
    n = e.e,
    i = Nt(e.d),
    s = i.length;
  return (
    t
      ? (r && (o = r - s) > 0
          ? (i = i.charAt(0) + "." + i.slice(1) + zt(o))
          : s > 1 && (i = i.charAt(0) + "." + i.slice(1)),
        (i = i + (e.e < 0 ? "e" : "e+") + e.e))
      : n < 0
        ? ((i = "0." + zt(-n - 1) + i), r && (o = r - s) > 0 && (i += zt(o)))
        : n >= s
          ? ((i += zt(n + 1 - s)),
            r && (o = r - n - 1) > 0 && (i = i + "." + zt(o)))
          : ((o = n + 1) < s && (i = i.slice(0, o) + "." + i.slice(o)),
            r && (o = r - s) > 0 && (n + 1 === s && (i += "."), (i += zt(o)))),
    i
  );
}
function Ut(e, t) {
  var r = e[0];
  for (t *= 7; r >= 10; r /= 10) t++;
  return t;
}
function Ht(e, t, r) {
  if (t > Gt) throw ((xt = !0), r && (e.precision = r), Error(bt));
  return Vt(new e(ft), t, 1, !0);
}
function _t(e, t, r) {
  if (t > At) throw Error(bt);
  return Vt(new e(mt), t, r, !0);
}
function Wt(e) {
  var t = e.length - 1,
    r = 7 * t + 1;
  if ((t = e[t])) {
    for (; t % 10 == 0; t /= 10) r--;
    for (t = e[0]; t >= 10; t /= 10) r++;
  }
  return r;
}
function zt(e) {
  for (var t = ""; e--;) t += "0";
  return t;
}
function Zt(e, t, r, o) {
  var n,
    i = new e(1),
    s = Math.ceil(o / 7 + 4);
  for (xt = !1; ;) {
    if (
      (r % 2 && nr((i = i.times(t)).d, s) && (n = !0), 0 === (r = Rt(r / 2)))
    ) {
      ((r = i.d.length - 1), n && 0 === i.d[r] && ++i.d[r]);
      break;
    }
    nr((t = t.times(t)).d, s);
  }
  return ((xt = !0), i);
}
function $t(e) {
  return 1 & e.d[e.d.length - 1];
}
function Qt(e, t, r) {
  for (var o, n, i = new e(t[0]), s = 0; ++s < t.length;) {
    if (!(n = new e(t[s])).s) {
      i = n;
      break;
    }
    ((o = i.cmp(n)) === r || (0 === o && i.s === r)) && (i = n);
  }
  return i;
}
function qt(e, t) {
  var r,
    o,
    n,
    i,
    s,
    a,
    c,
    u = 0,
    l = 0,
    d = 0,
    p = e.constructor,
    g = p.rounding,
    h = p.precision;
  if (!e.d || !e.d[0] || e.e > 17)
    return new p(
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
    null == t ? ((xt = !1), (c = h)) : (c = t), a = new p(0.03125);
    e.e > -2;
  )
    ((e = e.times(a)), (d += 5));
  for (
    c += o = ((Math.log(Lt(2, d)) / Math.LN10) * 2 + 5) | 0,
      r = i = s = new p(1),
      p.precision = c;
    ;
  ) {
    if (
      ((i = Vt(i.times(e), c, 1)),
      (r = r.times(++l)),
      Nt((a = s.plus(kt(i, r, c, 1))).d).slice(0, c) === Nt(s.d).slice(0, c))
    ) {
      for (n = d; n--;) s = Vt(s.times(s), c, 1);
      if (null != t) return ((p.precision = h), s);
      if (!(u < 3 && Ot(s.d, c - o, g, u)))
        return Vt(s, (p.precision = h), g, (xt = !0));
      ((p.precision = c += 10), (r = i = a = new p(1)), (l = 0), u++);
    }
    s = a;
  }
}
function jt(e, t) {
  var r,
    o,
    n,
    i,
    s,
    a,
    c,
    u,
    l,
    d,
    p,
    g = 1,
    h = e,
    f = h.d,
    m = h.constructor,
    y = m.rounding,
    x = m.precision;
  if (h.s < 0 || !f || !f[0] || (!h.e && 1 == f[0] && 1 == f.length))
    return new m(f && !f[0] ? -1 / 0 : 1 != h.s ? NaN : f ? 0 : h);
  if (
    (null == t ? ((xt = !1), (l = x)) : (l = t),
    (m.precision = l += 10),
    (o = (r = Nt(f)).charAt(0)),
    !(Math.abs((i = h.e)) < 15e14))
  )
    return (
      (u = Ht(m, l + 2, x).times(i + "")),
      (h = jt(new m(o + "." + r.slice(1)), l - 10).plus(u)),
      (m.precision = x),
      null == t ? Vt(h, x, y, (xt = !0)) : h
    );
  for (; (o < 7 && 1 != o) || (1 == o && r.charAt(1) > 3);)
    ((o = (r = Nt((h = h.times(e)).d)).charAt(0)), g++);
  for (
    i = h.e,
      o > 1 ? ((h = new m("0." + r)), i++) : (h = new m(o + "." + r.slice(1))),
      d = h,
      c = s = h = kt(h.minus(1), h.plus(1), l, 1),
      p = Vt(h.times(h), l, 1),
      n = 3;
    ;
  ) {
    if (
      ((s = Vt(s.times(p), l, 1)),
      Nt((u = c.plus(kt(s, new m(n), l, 1))).d).slice(0, l) ===
        Nt(c.d).slice(0, l))
    ) {
      if (
        ((c = c.times(2)),
        0 !== i && (c = c.plus(Ht(m, l + 2, x).times(i + ""))),
        (c = kt(c, new m(g), l, 1)),
        null != t)
      )
        return ((m.precision = x), c);
      if (!Ot(c.d, l - 10, y, a)) return Vt(c, (m.precision = x), y, (xt = !0));
      ((m.precision = l += 10),
        (u = s = h = kt(d.minus(1), d.plus(1), l, 1)),
        (p = Vt(h.times(h), l, 1)),
        (n = a = 1));
    }
    ((c = u), (n += 2));
  }
}
function Jt(e) {
  return String((e.s * e.s) / 0);
}
function Xt(e, t) {
  var r, o, n;
  for (
    (r = t.indexOf(".")) > -1 && (t = t.replace(".", "")),
      (o = t.search(/e/i)) > 0
        ? (r < 0 && (r = o), (r += +t.slice(o + 1)), (t = t.substring(0, o)))
        : r < 0 && (r = t.length),
      o = 0;
    48 === t.charCodeAt(o);
    o++
  );
  for (n = t.length; 48 === t.charCodeAt(n - 1); --n);
  if ((t = t.slice(o, n))) {
    if (
      ((n -= o),
      (e.e = r = r - o - 1),
      (e.d = []),
      (o = (r + 1) % 7),
      r < 0 && (o += 7),
      o < n)
    ) {
      for (o && e.d.push(+t.slice(0, o)), n -= 7; o < n;)
        e.d.push(+t.slice(o, (o += 7)));
      o = 7 - (t = t.slice(o)).length;
    } else o -= n;
    for (; o--;) t += "0";
    (e.d.push(+t),
      xt &&
        (e.e > e.constructor.maxE
          ? ((e.d = null), (e.e = NaN))
          : e.e < e.constructor.minE && ((e.e = 0), (e.d = [0]))));
  } else ((e.e = 0), (e.d = [0]));
  return e;
}
function Yt(e, t) {
  var r, o, n, i, s, a, c, u, l;
  if (t.indexOf("_") > -1) {
    if (((t = t.replace(/(\d)_(?=\d)/g, "$1")), Tt.test(t))) return Xt(e, t);
  } else if ("Infinity" === t || "NaN" === t)
    return (+t || (e.s = NaN), (e.e = NaN), (e.d = null), e);
  if (Mt.test(t)) ((r = 16), (t = t.toLowerCase()));
  else if (vt.test(t)) r = 2;
  else {
    if (!Pt.test(t)) throw Error(wt + t);
    r = 8;
  }
  for (
    (i = t.search(/p/i)) > 0
      ? ((c = +t.slice(i + 1)), (t = t.substring(2, i)))
      : (t = t.slice(2)),
      s = (i = t.indexOf(".")) >= 0,
      o = e.constructor,
      s &&
        ((i = (a = (t = t.replace(".", "")).length) - i),
        (n = Zt(o, new o(r), i, 2 * i))),
      i = l = (u = Bt(t, r, Ft)).length - 1;
    0 === u[i];
    --i
  )
    u.pop();
  return i < 0
    ? new o(0 * e.s)
    : ((e.e = Ut(u, l)),
      (e.d = u),
      (xt = !1),
      s && (e = kt(e, n, 4 * a)),
      c && (e = e.times(Math.abs(c) < 54 ? Lt(2, c) : zr.pow(2, c))),
      (xt = !0),
      e);
}
function er(e, t, r, o, n) {
  var i,
    s,
    a,
    c,
    u = e.precision,
    l = Math.ceil(u / 7);
  for (xt = !1, c = r.times(r), a = new e(o); ;) {
    if (
      ((s = kt(a.times(c), new e(t++ * t++), u, 1)),
      (a = n ? o.plus(s) : o.minus(s)),
      (o = kt(s.times(c), new e(t++ * t++), u, 1)),
      void 0 !== (s = a.plus(o)).d[l])
    ) {
      for (i = l; s.d[i] === a.d[i] && i--;);
      if (-1 == i) break;
    }
    ((i = a), (a = o), (o = s), (s = i));
  }
  return ((xt = !0), (s.d.length = l + 1), s);
}
function tr(e, t) {
  for (var r = e; --t;) r *= e;
  return r;
}
function rr(e, t) {
  var r,
    o = t.s < 0,
    n = _t(e, e.precision, 1),
    i = n.times(0.5);
  if ((t = t.abs()).lte(i)) return ((dt = o ? 4 : 1), t);
  if ((r = t.divToInt(n)).isZero()) dt = o ? 3 : 2;
  else {
    if ((t = t.minus(r.times(n))).lte(i))
      return ((dt = $t(r) ? (o ? 2 : 3) : o ? 4 : 1), t);
    dt = $t(r) ? (o ? 1 : 4) : o ? 3 : 2;
  }
  return t.minus(n).abs();
}
function or(e, t, r, o) {
  var n,
    i,
    s,
    a,
    c,
    u,
    l,
    d,
    p,
    g = e.constructor,
    h = void 0 !== r;
  if (
    (h
      ? (Et(r, 1, gt), void 0 === o ? (o = g.rounding) : Et(o, 0, 8))
      : ((r = g.precision), (o = g.rounding)),
    e.isFinite())
  ) {
    for (
      h
        ? ((n = 2), 16 == t ? (r = 4 * r - 3) : 8 == t && (r = 3 * r - 2))
        : (n = t),
        (s = (l = It(e)).indexOf(".")) >= 0 &&
          ((l = l.replace(".", "")),
          ((p = new g(1)).e = l.length - s),
          (p.d = Bt(It(p), 10, n)),
          (p.e = p.d.length)),
        i = c = (d = Bt(l, 10, n)).length;
      0 == d[--c];
    )
      d.pop();
    if (d[0]) {
      if (
        (s < 0
          ? i--
          : (((e = new g(e)).d = d),
            (e.e = i),
            (d = (e = kt(e, p, r, o, 0, n)).d),
            (i = e.e),
            (u = lt)),
        (s = d[r]),
        (a = n / 2),
        (u = u || void 0 !== d[r + 1]),
        (u =
          o < 4
            ? (void 0 !== s || u) && (0 === o || o === (e.s < 0 ? 3 : 2))
            : s > a ||
              (s === a &&
                (4 === o ||
                  u ||
                  (6 === o && 1 & d[r - 1]) ||
                  o === (e.s < 0 ? 8 : 7)))),
        (d.length = r),
        u)
      )
        for (; ++d[--r] > n - 1;) ((d[r] = 0), r || (++i, d.unshift(1)));
      for (c = d.length; !d[c - 1]; --c);
      for (s = 0, l = ""; s < c; s++) l += ht.charAt(d[s]);
      if (h) {
        if (c > 1)
          if (16 == t || 8 == t) {
            for (s = 16 == t ? 4 : 3, --c; c % s; c++) l += "0";
            for (c = (d = Bt(l, n, t)).length; !d[c - 1]; --c);
            for (s = 1, l = "1."; s < c; s++) l += ht.charAt(d[s]);
          } else l = l.charAt(0) + "." + l.slice(1);
        l = l + (i < 0 ? "p" : "p+") + i;
      } else if (i < 0) {
        for (; ++i;) l = "0" + l;
        l = "0." + l;
      } else if (++i > c) for (i -= c; i--;) l += "0";
      else i < c && (l = l.slice(0, i) + "." + l.slice(i));
    } else l = h ? "0p+0" : "0";
    l = (16 == t ? "0x" : 2 == t ? "0b" : 8 == t ? "0o" : "") + l;
  } else l = Jt(e);
  return e.s < 0 ? "-" + l : l;
}
function nr(e, t) {
  if (e.length > t) return ((e.length = t), !0);
}
function ir(e) {
  return new this(e).abs();
}
function sr(e) {
  return new this(e).acos();
}
function ar(e) {
  return new this(e).acosh();
}
function cr(e, t) {
  return new this(e).plus(t);
}
function ur(e) {
  return new this(e).asin();
}
function lr(e) {
  return new this(e).asinh();
}
function dr(e) {
  return new this(e).atan();
}
function pr(e) {
  return new this(e).atanh();
}
function gr(e, t) {
  ((e = new this(e)), (t = new this(t)));
  var r,
    o = this.precision,
    n = this.rounding,
    i = o + 4;
  return (
    e.s && t.s
      ? e.d || t.d
        ? !t.d || e.isZero()
          ? ((r = t.s < 0 ? _t(this, o, n) : new this(0)).s = e.s)
          : !e.d || t.isZero()
            ? ((r = _t(this, i, 1).times(0.5)).s = e.s)
            : t.s < 0
              ? ((this.precision = i),
                (this.rounding = 1),
                (r = this.atan(kt(e, t, i, 1))),
                (t = _t(this, i, 1)),
                (this.precision = o),
                (this.rounding = n),
                (r = e.s < 0 ? r.minus(t) : r.plus(t)))
              : (r = this.atan(kt(e, t, i, 1)))
        : ((r = _t(this, i, 1).times(t.s > 0 ? 0.25 : 0.75)).s = e.s)
      : (r = new this(NaN)),
    r
  );
}
function hr(e) {
  return new this(e).cbrt();
}
function fr(e) {
  return Vt((e = new this(e)), e.e + 1, 2);
}
function mr(e, t, r) {
  return new this(e).clamp(t, r);
}
function yr(e) {
  if (!e || "object" != typeof e) throw Error(St + "Object expected");
  var t,
    r,
    o,
    n = !0 === e.defaults,
    i = [
      "precision",
      1,
      gt,
      "rounding",
      0,
      8,
      "toExpNeg",
      -9e15,
      0,
      "toExpPos",
      0,
      pt,
      "maxE",
      0,
      pt,
      "minE",
      -9e15,
      0,
      "modulo",
      0,
      9,
    ];
  for (t = 0; t < i.length; t += 3)
    if (((r = i[t]), n && (this[r] = yt[r]), void 0 !== (o = e[r]))) {
      if (!(Rt(o) === o && o >= i[t + 1] && o <= i[t + 2]))
        throw Error(wt + r + ": " + o);
      this[r] = o;
    }
  if (((r = "crypto"), n && (this[r] = yt[r]), void 0 !== (o = e[r]))) {
    if (!0 !== o && !1 !== o && 0 !== o && 1 !== o)
      throw Error(wt + r + ": " + o);
    if (o) {
      if (
        "undefined" == typeof crypto ||
        !crypto ||
        (!crypto.getRandomValues && !crypto.randomBytes)
      )
        throw Error(Dt);
      this[r] = !0;
    } else this[r] = !1;
  }
  return this;
}
function xr(e) {
  return new this(e).cos();
}
function Sr(e) {
  return new this(e).cosh();
}
function wr(e, t) {
  return new this(e).div(t);
}
function br(e) {
  return new this(e).exp();
}
function Dr(e) {
  return Vt((e = new this(e)), e.e + 1, 3);
}
function Cr() {
  var e,
    t,
    r = new this(0);
  for (xt = !1, e = 0; e < arguments.length;)
    if ((t = new this(arguments[e++])).d) r.d && (r = r.plus(t.times(t)));
    else {
      if (t.s) return ((xt = !0), new this(1 / 0));
      r = t;
    }
  return ((xt = !0), r.sqrt());
}
function Rr(e) {
  return e instanceof zr || (e && e.toStringTag === Ct) || !1;
}
function Lr(e) {
  return new this(e).ln();
}
function vr(e, t) {
  return new this(e).log(t);
}
function Mr(e) {
  return new this(e).log(2);
}
function Pr(e) {
  return new this(e).log(10);
}
function Tr() {
  return Qt(this, arguments, -1);
}
function Fr() {
  return Qt(this, arguments, 1);
}
function Gr(e, t) {
  return new this(e).mod(t);
}
function Ar(e, t) {
  return new this(e).mul(t);
}
function Kr(e, t) {
  return new this(e).pow(t);
}
function Nr(e) {
  var t,
    r,
    o,
    n,
    i = 0,
    s = new this(1),
    a = [];
  if (
    (void 0 === e ? (e = this.precision) : Et(e, 1, gt),
    (o = Math.ceil(e / 7)),
    this.crypto)
  )
    if (crypto.getRandomValues)
      for (t = crypto.getRandomValues(new Uint32Array(o)); i < o;)
        (n = t[i]) >= 429e7
          ? (t[i] = crypto.getRandomValues(new Uint32Array(1))[0])
          : (a[i++] = n % 1e7);
    else {
      if (!crypto.randomBytes) throw Error(Dt);
      for (t = crypto.randomBytes((o *= 4)); i < o;)
        (n =
          t[i] +
          (t[i + 1] << 8) +
          (t[i + 2] << 16) +
          ((127 & t[i + 3]) << 24)) >= 214e7
          ? crypto.randomBytes(4).copy(t, i)
          : (a.push(n % 1e7), (i += 4));
      i = o / 4;
    }
  else for (; i < o;) a[i++] = (1e7 * Math.random()) | 0;
  for (
    e %= 7,
      (o = a[--i]) && e && ((n = Lt(10, 7 - e)), (a[i] = ((o / n) | 0) * n));
    0 === a[i];
    i--
  )
    a.pop();
  if (i < 0) ((r = 0), (a = [0]));
  else {
    for (r = -1; 0 === a[0]; r -= 7) a.shift();
    for (o = 1, n = a[0]; n >= 10; n /= 10) o++;
    o < 7 && (r -= 7 - o);
  }
  return ((s.e = r), (s.d = a), s);
}
function Er(e) {
  return Vt((e = new this(e)), e.e + 1, this.rounding);
}
function Or(e) {
  return (e = new this(e)).d ? (e.d[0] ? e.s : 0 * e.s) : e.s || NaN;
}
function Br(e) {
  return new this(e).sin();
}
function kr(e) {
  return new this(e).sinh();
}
function Vr(e) {
  return new this(e).sqrt();
}
function Ir(e, t) {
  return new this(e).sub(t);
}
function Ur() {
  var e = 0,
    t = arguments,
    r = new this(t[e]);
  for (xt = !1; r.s && ++e < t.length;) r = r.plus(t[e]);
  return ((xt = !0), Vt(r, this.precision, this.rounding));
}
function Hr(e) {
  return new this(e).tan();
}
function _r(e) {
  return new this(e).tanh();
}
function Wr(e) {
  return Vt((e = new this(e)), e.e + 1, 1);
}
((Kt[Symbol.for("nodejs.util.inspect.custom")] = Kt.toString),
  (Kt[Symbol.toStringTag] = "Decimal"));
var zr = (Kt.constructor = (function e(t) {
  var r, o, n;
  function i(e) {
    var t,
      r,
      o,
      n = this;
    if (!(n instanceof i)) return new i(e);
    if (((n.constructor = i), Rr(e)))
      return (
        (n.s = e.s),
        void (xt
          ? !e.d || e.e > i.maxE
            ? ((n.e = NaN), (n.d = null))
            : e.e < i.minE
              ? ((n.e = 0), (n.d = [0]))
              : ((n.e = e.e), (n.d = e.d.slice()))
          : ((n.e = e.e), (n.d = e.d ? e.d.slice() : e.d)))
      );
    if ("number" === (o = typeof e)) {
      if (0 === e)
        return ((n.s = 1 / e < 0 ? -1 : 1), (n.e = 0), void (n.d = [0]));
      if ((e < 0 ? ((e = -e), (n.s = -1)) : (n.s = 1), e === ~~e && e < 1e7)) {
        for (t = 0, r = e; r >= 10; r /= 10) t++;
        return void (xt
          ? t > i.maxE
            ? ((n.e = NaN), (n.d = null))
            : t < i.minE
              ? ((n.e = 0), (n.d = [0]))
              : ((n.e = t), (n.d = [e]))
          : ((n.e = t), (n.d = [e])));
      }
      return 0 * e != 0
        ? (e || (n.s = NaN), (n.e = NaN), void (n.d = null))
        : Xt(n, e.toString());
    }
    if ("string" === o)
      return (
        45 === (r = e.charCodeAt(0))
          ? ((e = e.slice(1)), (n.s = -1))
          : (43 === r && (e = e.slice(1)), (n.s = 1)),
        Tt.test(e) ? Xt(n, e) : Yt(n, e)
      );
    if ("bigint" === o)
      return (e < 0 ? ((e = -e), (n.s = -1)) : (n.s = 1), Xt(n, e.toString()));
    throw Error(wt + e);
  }
  if (
    ((i.prototype = Kt),
    (i.ROUND_UP = 0),
    (i.ROUND_DOWN = 1),
    (i.ROUND_CEIL = 2),
    (i.ROUND_FLOOR = 3),
    (i.ROUND_HALF_UP = 4),
    (i.ROUND_HALF_DOWN = 5),
    (i.ROUND_HALF_EVEN = 6),
    (i.ROUND_HALF_CEIL = 7),
    (i.ROUND_HALF_FLOOR = 8),
    (i.EUCLID = 9),
    (i.config = i.set = yr),
    (i.clone = e),
    (i.isDecimal = Rr),
    (i.abs = ir),
    (i.acos = sr),
    (i.acosh = ar),
    (i.add = cr),
    (i.asin = ur),
    (i.asinh = lr),
    (i.atan = dr),
    (i.atanh = pr),
    (i.atan2 = gr),
    (i.cbrt = hr),
    (i.ceil = fr),
    (i.clamp = mr),
    (i.cos = xr),
    (i.cosh = Sr),
    (i.div = wr),
    (i.exp = br),
    (i.floor = Dr),
    (i.hypot = Cr),
    (i.ln = Lr),
    (i.log = vr),
    (i.log10 = Pr),
    (i.log2 = Mr),
    (i.max = Tr),
    (i.min = Fr),
    (i.mod = Gr),
    (i.mul = Ar),
    (i.pow = Kr),
    (i.random = Nr),
    (i.round = Er),
    (i.sign = Or),
    (i.sin = Br),
    (i.sinh = kr),
    (i.sqrt = Vr),
    (i.sub = Ir),
    (i.sum = Ur),
    (i.tan = Hr),
    (i.tanh = _r),
    (i.trunc = Wr),
    void 0 === t && (t = {}),
    t && !0 !== t.defaults)
  )
    for (
      n = [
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
      r < n.length;
    )
      t.hasOwnProperty((o = n[r++])) || (t[o] = this[o]);
  return (i.config(t), i);
})(yt));
((ft = new zr(ft)), (mt = new zr(mt)));
const Zr = (e, t, r, o = 3) => {
    const n = new zr(t),
      i = new zr(r);
    let s;
    switch (e) {
      case "add":
        s = n.plus(i);
        break;
      case "subtract":
        s = n.minus(i);
        break;
      case "multiply":
        s = n.times(i);
        break;
      case "divide":
        s = n.dividedBy(i);
        break;
      default:
        throw new Error("不支持的运算类型");
    }
    return Number(s.toFixed(o));
  },
  $r = (e) => ({ R: e[3], G: e[4], B: e[5] }),
  Qr = (e) => {
    const t = e[3];
    return { enabled: 1 === t, status: t };
  },
  qr = (e) => ({ r: e[6], g: e[5], b: e[4] });
const { Handle: jr } = exports.Protocol;
const { HigherKey: Jr } = exports.Protocol,
  Xr = (e, t) => {
    const { row: r, col: o, mode: n } = t,
      i = exports.RW[e],
      s = exports.HigherKeyMode[n];
    return [Jr, i, r, o, s];
  },
  Yr = (e, t) => Xr(e, t),
  eo = (e, t) => {
    const { mode: r } = t;
    switch (r) {
      case "NONE":
      default:
        return Yr(e, t);
      case "DKS":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: o, trps: n, dbs: i } = e,
              s = Ae(o[0]),
              a = Ae(o[1]),
              c = Ae(o[2]),
              u = Ae(o[3]),
              l = n[0],
              d = n[1],
              p = n[2],
              g = n[3],
              h = Ae(Zr("multiply", i[0], 1e3)),
              f = Ae(Zr("multiply", i[1], 1e3));
            return [...r, ...s, ...a, ...c, ...u, l, d, p, g, ...h, ...f];
          }
          return r;
        })(e, t);
      case "MPT":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: o, dbs: n } = e,
              i = Ae(o[0]),
              s = Ae(o[1]),
              a = Ae(o[2]),
              c = Ae(Zr("multiply", n[0], 1e3)),
              u = Ae(Zr("multiply", n[1], 1e3)),
              l = Ae(Zr("multiply", n[2], 1e3));
            return [...r, ...i, ...s, ...a, ...c, ...u, ...l];
          }
          return r;
        })(e, t);
      case "MT":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: o, time: n } = e,
              i = Ae(o[0]),
              s = Ae(o[1]),
              a = Ae(n);
            return [...r, ...i, ...s, ...a];
          }
          return r;
        })(e, t);
      case "TGL":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: o, time: n } = e,
              i = Ae(o),
              s = Ae(n);
            return [...r, ...i, ...s];
          }
          return r;
        })(e, t);
      case "END":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: o, delay: n } = e,
              i = Ae(o[0]),
              s = Ae(o[1]),
              a = Ae(n);
            return [...r, ...i, ...s, ...a];
          }
          return r;
        })(e, t);
      case "SOCD":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const {
                row: r,
                row2: o,
                col: n,
                col2: i,
                kcs: s,
                delay: a,
                socdMode: c,
                mode: u,
              } = t,
              l = Ae(s[0]),
              d = Ae(s[1]),
              p = Ae(a),
              g = Xr(e, { row: r, col: n, mode: u }),
              h = Xr(e, { row: o, col: i, mode: u });
            let f = [0, 0];
            return (
              0 === c
                ? (f = [0, 0])
                : 1 === c
                  ? (f = [1, 2])
                  : 2 === c
                    ? (f = [2, 1])
                    : 3 === c && (f = [3, 3]),
              [
                [...g, o, i, ...l, ...d, ...p, f[0]],
                [...h, r, n, ...d, ...l, ...p, f[1]],
              ]
            );
          }
          return r;
        })(e, t);
      case "RS":
        return ((e, t) => {
          const r = Xr(e, t),
            { data: o, row: n, col: i, mode: s } = t;
          if ("Write" === e) {
            const { row2: t, col2: r, kcs: a, delay: c } = o,
              u = Ae(a[0]),
              l = Ae(a[1]),
              d = Ae(c),
              p = Xr(e, { row: n, col: i, mode: s }),
              g = Xr(e, { row: t, col: r, mode: s });
            return [
              [...p, t, r, ...u, ...l, ...d],
              [...g, n, i, ...l, ...u, ...d],
            ];
          }
          return r;
        })(e, t);
      case "MDS":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { kcs: o, delay: n, row2: i, col2: s, len: a } = e,
              c = Ae(o[0]),
              u = Ae(o[1]),
              l = Ae(o[2]),
              d = Ae(o[3]),
              p = Ae(o[4]),
              g = Ae(o[5]),
              h = Ae(o[6]),
              f = Ae(o[7]),
              m = Ae(o[8]),
              y = Ae(o[9]),
              x = Ae(n);
            return [
              ...r,
              a,
              ...x,
              i[0],
              s[0],
              ...c,
              i[1],
              s[1],
              ...u,
              i[2],
              s[2],
              ...l,
              i[3],
              s[3],
              ...d,
              i[4],
              s[4],
              ...p,
              i[5],
              s[5],
              ...g,
              i[6],
              s[6],
              ...h,
              i[7],
              s[7],
              ...f,
              i[8],
              s[8],
              ...m,
              i[9],
              s[9],
              ...y,
            ];
          }
          return r;
        })(e, t);
      case "TURBO":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const { data: e } = t,
              { row2: o, col2: n, kcs: i, delay: s } = e,
              a = Ae(i),
              c = Ae(s);
            return [...r, o, n, ...a, ...c];
          }
          return r;
        })(e, t);
      case "SOCDV2":
        return ((e, t) => {
          const r = Xr(e, t);
          if ("Write" === e) {
            const {
                row: r,
                col: o,
                mode: n,
                row2: i,
                col2: s,
                row3: a,
                col3: c,
                kcs: u,
                delay: l,
                socdMode: d,
              } = t,
              p = Ae(u[0]),
              g = Ae(u[1]),
              h = Ae(u[2]),
              f = Ae(l),
              m = Xr(e, { row: r, col: o, mode: n }),
              y = Xr(e, { row: i, col: s, mode: n }),
              x = Xr(e, { row: a, col: c, mode: n });
            let S = [0, 0, 0];
            0 === d
              ? (S = [0, 0, 0])
              : 1 === d
                ? (S = [1, 2, 2])
                : 2 === d
                  ? (S = [2, 1, 2])
                  : 3 === d && (S = [3, 3, 3]);
            const w =
              2 === d
                ? [...x, i, s, r, o, ...h, ...g, ...p, ...f, S[2]]
                : [...x, r, o, i, s, ...h, ...p, ...g, ...f, S[2]];
            return [
              [...m, i, s, a, c, ...p, ...g, ...h, ...f, S[0]],
              [...y, r, o, a, c, ...g, ...p, ...h, ...f, S[1]],
              w,
            ];
          }
          return r;
        })(e, t);
      case "SOCD4":
        return ((e, t) => {
          const { row: r, col: o } = t;
          if ("Read" === e) return Xr(e, { row: r, col: o, mode: "NONE" });
          const {
            row2: n,
            col2: i,
            row3: s,
            col3: a,
            row4: c,
            col4: u,
            kcs: l,
            socdMode: d,
            count: p,
          } = t.data ?? t;
          if (!Number.isInteger(d) || d < 0 || d > 3)
            throw new Error(
              "SOCD4 socdMode must be an integer between 0 and 3",
            );
          if (!Array.isArray(l))
            throw new Error("SOCD4 requires a keycode array");
          const g = p ?? l.length;
          if (!Number.isInteger(g) || g < 2 || g > 4)
            throw new Error("SOCD4 count must be an integer between 2 and 4");
          if (l.length < g || l.length > 4)
            throw new Error(
              "SOCD4 requires a keycode for each active member and at most four slots",
            );
          const h = Array.from(l).slice(0, g);
          if (h.some((e) => !Number.isInteger(e) || e < 4 || e > 255))
            throw new Error(
              "SOCD4 keycodes must be standard keyboard usages between 0x04 and 0x00ff",
            );
          const f = [
            { row: r, col: o },
            { row: n, col: i },
            { row: s, col: a },
            { row: c, col: u },
          ].slice(0, g);
          if (
            f.some(
              (e) =>
                !Number.isInteger(e.row) ||
                e.row < 0 ||
                e.row >= 6 ||
                !Number.isInteger(e.col) ||
                e.col < 0 ||
                e.col >= 21,
            )
          )
            throw new Error(
              "SOCD4 coordinates must be within the 6 x 21 keyboard matrix",
            );
          if (new Set(f.map((e) => `${e.row}:${e.col}`)).size !== g)
            throw new Error(
              "SOCD4 requires distinct physical keys for all active members",
            );
          const m = [d, g];
          return (
            f.forEach((e, t) => m.push(e.row, e.col, ...Ae(h[t]))),
            m.push(...new Array(4 * (4 - g)).fill(0)),
            f.map((t) => [...Xr(e, { ...t, mode: "SOCD4" }), ...m])
          );
        })(e, t);
    }
  };
const { LayoutAndKey: to } = exports.Protocol,
  {
    GetKeyLayout: ro,
    SetKeyLayout: oo,
    GetKeyCode: no,
    SetKeyCode: io,
    GetKeyLayoutStyle: so,
    GetKeyLayoutDefault: ao,
  } = exports.KeyLayout,
  co = (e) => {
    const { layer: t, row: r, keycodes: o } = e,
      n = ((e) => {
        const t = e.reduce((e, t) => (e.push(...Ae(t)), e), []);
        return new Uint8Array(t);
      })(o);
    return [to, oo, t, r, ...n];
  },
  uo = (e) => ({
    keyLayoutStyle: ((e) => {
      const t = [],
        r = Array.from(e);
      for (let e = 0; e < 21; e++) {
        const [o, n, i] = r.slice(3 * e, 3 * (e + 1)),
          s = { row: o / 4, col: n / 4, ratio: i, type: "key" };
        (12 === s.ratio && (s.type = "knob"),
          (13 !== s.ratio && 14 !== s.ratio && 15 !== s.ratio) ||
            (s.type = "screen"),
          t.push(s));
      }
      return t;
    })(
      ((e) => {
        const t = [];
        for (let r = 0; r < e.length; r += 2) {
          const o = e[r],
            n = (e[r + 1] << 8) | o,
            i = (n >> 11) & 31,
            s = (n >> 4) & 127,
            a = 15 & n;
          t.push(i, s, a);
        }
        return new Uint8Array(t);
      })(new Uint8Array(e.slice(3, 64))),
    ),
  });
const { Lighting: lo } = exports.Protocol,
  po = (e, t) => {
    const { area: r, config: o } = t,
      n = exports.LightArea[r],
      i = exports.LightConfig[o],
      s = exports.RW[e];
    return [lo, s, n, i];
  },
  go = (e) => {
    const { protocol: t, area: r } = e,
      o = exports.LightProtocol[t],
      n = exports.LightArea[r];
    return [lo, o, n];
  },
  ho = (e) => {
    const t = e.data;
    return [
      ((e, t, r) => {
        if ("Keyboard" === t) {
          if ("SingleLighting" === r) {
            if ("Close" === e) return 0;
            if ("Open" === e) return 1;
          }
          if ("DoubleLighting" === r) return exports.LightSwitch[e];
        }
        return "Close" === e ? 0 : "Open" === e ? 1 : void 0;
      })(t.open, e.area, e.lamp),
      t.mode,
      t.luminance,
      t.speed,
      ((e) => exports.LightDir[e])(t.direction),
      t.selectStaticColor,
    ];
  },
  fo = (e) => {
    const t = e.data,
      { staticColors: r } = t,
      o = [];
    for (let e = 0; e < r.length; e++) {
      const { R: t, G: n, B: i, H: s } = r[e];
      o.push(i, n, t, s);
    }
    return o;
  },
  mo = (e) => {
    const t = e.data,
      { R: r, G: o, B: n } = t;
    return [r, o, n];
  },
  yo = (e, t, r = 15) => {
    const { data: o } = e,
      n = o.flat().slice(r * t, r * t + r),
      i = [t];
    for (const e in n) {
      const t = n[e];
      i.push(t.B - 0, t.G - 0, t.R - 0, t.isCustom ? 255 : 0);
    }
    return i;
  },
  xo = (e, t) => {
    const r = [t];
    for (const t in e) {
      const o = e[t];
      r.push(o.B - 0, o.G - 0, o.R - 0, o.isCustom ? 255 : 0);
    }
    return r;
  },
  So = (e, t) => {
    const r = po(e, t);
    return "Write" === e ? [...r, ...ho(t)] : r;
  },
  wo = (e, t) => {
    const r = po(e, t);
    return "Write" === e ? [...r, ...fo(t)] : r;
  },
  bo = (e, t) => {
    const r = po(e, t);
    return "Write" === e ? [...r, ...mo(t)] : r;
  },
  Do = (e, t) => {
    const { ReadBack: r } = exports.LightProtocol,
      o = exports.LightArea[e];
    return [lo, r, o, t];
  },
  Co = (e) => {
    const { R: t, G: r, B: o } = e;
    return [o, r, t];
  },
  Ro = (e) => [Ee(e.B, "B"), Ee(e.G, "G"), Ee(e.R, "R"), Ee(e.A, "A")],
  Lo = (e) => {
    const t = exports.DoubleColorLightingConfig[e.config];
    if ("number" != typeof t)
      throw new RangeError("Unknown double color lighting config");
    return [
      exports.Protocol.DoubleColorLighting,
      exports.DoubleColorLightingCommand.Read,
      Ee(e.area, "area"),
      t,
    ];
  },
  vo = (e) => {
    switch (e.config) {
      case "Base":
        return [
          Ee(e.data.open, "open", exports.LightSwitch.Open),
          Ee(e.data.mode, "mode"),
          Ee(e.data.speed, "speed", S),
          Ee(e.data.direction, "direction", exports.LightDir.Backward),
        ];
      case "Palette":
        if (8 !== e.data.staticColors.length)
          throw new RangeError("staticColors must contain 8 colors");
        return Array.from(e.data.staticColors).flatMap(Ro);
      case "ColorCorrection":
        return [
          Ee(e.data.R, "R", S),
          Ee(e.data.G, "G", S),
          Ee(e.data.B, "B", S),
        ];
      case "Brightness":
        return [Ee(e.data.luminance, "luminance", S)];
      case "ColorIndex":
        return [Ee(e.data.selectStaticColor, "selectStaticColor")];
      default:
        throw new RangeError("Unknown double color lighting config");
    }
  },
  Mo = (e, t) => [
    exports.Protocol.DoubleColorLighting,
    exports.DoubleColorLightingCommand.Frame,
    Ee(e, "area"),
    Ee(t, "pack"),
  ],
  Po = (e, t) => {
    if (e.colors.length < 1 || e.colors.length > x)
      throw new RangeError("colors must contain between 1 and 15 colors");
    const r = Mo(e.area, e.pack);
    return ((r[1] = t), [...r, ...Array.from(e.colors).flatMap(Ro)]);
  },
  To = (e, t = "SingleLighting") => {
    const [, , r] = e,
      o = 0 === r;
    let n = "Open";
    const i = ((e) => Be(exports.LightSwitch, e))(e[4]);
    n =
      "DoubleLighting" === t && o
        ? void 0 === i
          ? "Open"
          : i
        : 0 === e[4]
          ? "Close"
          : "Open";
    const s = Be(exports.LightArea, r),
      a = e[5],
      c = e[6],
      u = e[7],
      l = ((e) => Be(exports.LightDir, e))(e[8]);
    return {
      area: s,
      open: n,
      mode: a,
      luminance: c,
      speed: u,
      direction: l,
      selectStaticColor: e[9],
    };
  },
  Fo = (e, t, r, o, n = r) => {
    if (
      e.length < r ||
      e[0] !== exports.Protocol.DoubleColorLighting ||
      !t.includes(e[1])
    )
      throw new Error("Invalid double color lighting response");
    for (let t = 0; t < r; t++) Ee(e[t], `response[${t}]`);
    if (
      o &&
      (o.length < n || !Array.from(o.slice(0, n)).every((t, r) => t === e[r]))
    )
      throw new Error("Double color lighting response does not match request");
  },
  Go = (e, t) => ({ R: e[t + 2], G: e[t + 1], B: e[t], A: e[t + 3] });
const { Macro: Ao } = exports.Protocol,
  {
    GetMacro: Ko,
    SetMacro: No,
    GetMacroMode: Eo,
    SetMacroMode: Oo,
  } = exports.MacroSetting,
  Bo = (e, t) => {
    const r = "Write" === e ? Oo : Eo,
      { macroId: o, mode: n, actNum: i, repNum: s, valid: a } = t,
      c = Ae(i),
      u = Ae(s),
      l = [Ao, r, o];
    return "Write" === e ? [...l, a, ...c, ...u, n] : l;
  },
  ko = (e, t) => {
    const r = "Write" === e ? No : Ko,
      { macroId: o, offset: n, actions: i } = t,
      s = i?.reduce(
        (e, t) => (
          e.push(
            ...((e, t, r) => {
              if (t > 32767) throw new Error("Delay 超过最大值 32767");
              if (r > 65535) throw new Error("Keycode 超过最大值 0xFFFF");
              const o = ((1 === e ? 1 : 0) << 31) | (t << 16) | (65535 & r);
              return [
                255 & o,
                (o >>> 8) & 255,
                (o >>> 16) & 255,
                (o >>> 24) & 255,
              ];
            })(t.status, t.delay, t.keyCode),
          ),
          e
        ),
        [],
      ),
      a = [Ao, r, o, n];
    return "Write" === e ? [...a, ...s] : a;
  },
  Vo = (e) => {
    const t = e[2],
      r = e[3],
      o = e.slice(4, 64),
      n = [];
    for (let e = 0; e < o.length; e += 4) {
      const t = o.slice(e, e + 4);
      if (4 === t.length) {
        const e = Ue(t);
        n.push(e);
      }
    }
    return { macroId: t, offset: r, macros: n };
  };
const { Performance: Io } = exports.Protocol,
  {
    GetPerformance: Uo,
    SetPerformance: Ho,
    AxisData: _o,
  } = exports.PerformanceType,
  { ADC: Wo, Route: zo, Calibrate: Zo, KeyStatus: $o } = exports.AxisDataType,
  Qo = (e) => (null == e || 0 === e ? 0 : e);
const { FirmwareUpgrade: qo } = exports.Protocol,
  {
    AppToBoot: jo,
    Flash: Jo,
    ValiDate: Xo,
    BootToApp: Yo,
  } = exports.FirmwareUpgradeMode;
const { ThreeD: en } = exports.Protocol,
  tn = (e, t) => (t << 8) | e;
const { ThreeMode: rn } = exports.Protocol,
  {
    GetBasicInfo: on,
    SetSleepTime: nn,
    GetSleepTime: sn,
  } = exports.ThreeModeSetting;
const { Touch: an } = exports.Protocol,
  cn = {
    0: "成功",
    1: "更新波形数据中",
    2: "实时播放中",
    3: "数据buf快满，放缓传输",
    4: "数据buf快空，加快传输",
    5: "数据buf已满，当前数据无法写入",
    255: "外设故障，无法进行数据传输",
    254: "无法找到对应的触感电机",
    253: "参数错误",
    252: "数据校验错误",
    251: "指令被拒绝",
  };
const { Voice: un } = exports.Protocol,
  {
    StartVoiceUpdate: ln,
    SendVoiceFile: dn,
    StopVoiceUpdate: pn,
    ReadVoiceInfo: gn,
    StartReadVoiceFile: hn,
    ReadVoiceFile: fn,
    StopReadVoiceFile: mn,
    PlayVoiceRealTime: yn,
    PlayVoice: xn,
    VoiceSpaceManagement: Sn,
    WriteKeyVoice: wn,
    ReadKeyVoice: bn,
    ReadKeyVoiceByPosition: Dn,
  } = exports.VoiceType,
  Cn = {
    [exports.VoiceUpdateStatus.Success]: "成功",
    [exports.VoiceUpdateStatus.UpdatingVoiceData]: "更新语音数据中",
    [exports.VoiceUpdateStatus.RealTimePlaying]: "实时播放中",
    [exports.VoiceUpdateStatus.BufferAlmostFull]: "数据buf快满，放缓传输",
    [exports.VoiceUpdateStatus.BufferAlmostEmpty]: "数据buf快空，加快传输",
    [exports.VoiceUpdateStatus.BufferFull]: "数据buf已满，当前数据无法写入",
    [exports.VoiceUpdateStatus.PeripheralFault]: "外设故障，无法进行数据传输",
    [exports.VoiceUpdateStatus.IndexNotFound]: "无法找到对应的索引",
    [exports.VoiceUpdateStatus.ParameterError]: "参数错误",
    [exports.VoiceUpdateStatus.ChecksumError]: "数据校验错误",
    [exports.VoiceUpdateStatus.CommandRejected]: "指令被拒绝",
    [exports.VoiceUpdateStatus.InsufficientSpace]: "空间不足",
    [exports.VoiceUpdateStatus.TidySpace]: "空间整理",
  };
const Rn = new (class {
    getDeviceProtocol = () => {
      const e = [He, exports.DeviceSetting.Protocol];
      return Oe(e);
    };
    getDeviceProtocolData = (e) =>
      ((e) => ({
        mainVersion: e[2],
        subVersion: e[3],
        hardwareVersion: e[4],
        softwareVersion: e[5],
      }))(e);
    getDeviceInfo = () => {
      const e = [He, exports.DeviceSetting.DeviceInfo];
      return Oe(e);
    };
    getDeviceInfoData = (e) =>
      ((e) => {
        const t = e[2],
          r = e[3],
          o = e.slice(4, 8),
          n = o[3] | (o[2] << 8) | (o[1] << 16) | (o[0] << 24),
          i = e.slice(8, 12).join("."),
          s = e.slice(12, 16).join("-"),
          a = e[16],
          c = e.slice(17, 29).join(""),
          u = new TextDecoder("utf-8").decode(
            new Uint8Array(e.slice(29, 41)).filter((e) => 0 !== e),
          );
        return {
          type: t,
          subType: r,
          boardId: n,
          appVersion: i,
          pcbVersion: s,
          runModeVersion: a,
          sn: c,
          timestamp: u,
        };
      })(e);
    getDeviceFeature = () => {
      const e = [He, exports.DeviceSetting.DeviceFeature];
      return Oe(e);
    };
    getDeviceFeatureData = (e) =>
      ((e) => {
        const t = e[2],
          r = {
            mechanical: !!(1 & t),
            magnetic: !!(2 & t),
            optical: !!(4 & t),
            inductive: !!(8 & t),
            magnetic3D: !!(16 & t),
          },
          o = e[3],
          n = {
            usb: !!(1 & o),
            mode2_4G: !!(2 & o),
            ble: !!(4 & o),
            usb3: !!(8 & o),
          },
          i = e[4],
          s = { rgbLighting: !!(1 & i), knob: !!(2 & i) },
          a = e[5];
        return {
          axisType: r,
          connectionMode: n,
          basicFunctions: s,
          extendedFunctions: {
            smallScreen: !!(1 & a),
            fullScreen: !!(2 & a),
            hapticFeedback: !!(4 & a),
            voicePlayback: !!(8 & a),
            voiceRecognition: !!(16 & a),
            gamepad: !!(32 & a),
            dotMatrix: !!(64 & a),
          },
        };
      })(e);
  })(),
  Ln = new (class {
    getKeyLayoutStylePack(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [to, so, t];
      })(e);
      return Oe(t);
    }
    keyLayoutStyleResult(e) {
      return uo(e);
    }
    getKeyLayoutPack(e) {
      const t = ((e) => {
        const { layer: t, row: r } = e;
        return [to, ro, t, r];
      })(e);
      return Oe(t);
    }
    setKeyLayoutPack(e) {
      const t = co(e);
      return Oe(t);
    }
    keyLayoutResult(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          o = Ne(new Uint8Array(e.slice(4, 64)));
        return { layer: t, row: r, keyboardLayout: ke(o) };
      })(e);
    }
    getKeyCodePack(e) {
      const t = ((e) => {
        const { layer: t, row: r, col: o } = e;
        return [to, no, t, r, o];
      })(e);
      return Oe(t);
    }
    setKeyCodePack(e) {
      const t = ((e) => {
        const { layer: t, row: r, col: o, keycode: n } = e,
          i = Ae(n);
        return [to, io, t, r, o, ...i];
      })(e);
      return Oe(t);
    }
    keyCodeResult(e) {
      return ((e) => ({
        layer: e[2],
        row: e[3],
        col: e[4],
        keycode: Ke(e[5], e[6]),
      }))(e);
    }
    getDefaultKeyLayoutPack(e) {
      const t = ((e) => {
        const { fn: t, system: r, row: o } = e;
        return [to, ao, (r << 4) | t, o];
      })(e);
      return Oe(t);
    }
    getDefaultKeyLayoutResult(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          o = t >> 4,
          n = 15 & t,
          i = Ne(new Uint8Array(e.slice(4, 64)));
        return { system: o, fn: n, row: r, keyCodes: ke(i) };
      })(e);
    }
  })(),
  vn = new (class {
    getPerformance(e) {
      const t = ((e) => {
        const { row: t, col: r } = e;
        return [Io, Uo, t, r];
      })(e);
      return Oe(t);
    }
    setPerformance(e) {
      const t = ((e) => {
        const {
            mode: t,
            normalPress: r,
            normalRelease: o,
            rtFirstTouch: n,
            rtPress: i,
            rtRelease: s,
            pressDeadStroke: a,
            releaseDeadStroke: c,
            axis: u,
            row: l,
            col: d,
            calibrate: p,
            axisV2Id: g,
            axisCoefficient: h,
            axisRangeMax: f,
          } = e,
          m = 0 === Qo(h) ? [0, 0] : Ae(h),
          y = 0 === Qo(f) ? [0, 0] : Ae(f);
        return [
          Io,
          Ho,
          l,
          d,
          t,
          ...Ae(Zr("multiply", r, 1e3)),
          ...Ae(Zr("multiply", o ?? 0, 1e3)),
          ...Ae(Zr("multiply", n, 1e3)),
          ...Ae(Zr("multiply", i, 1e3)),
          ...Ae(Zr("multiply", s, 1e3)),
          ...Ae(Zr("multiply", a, 1e3)),
          ...Ae(Zr("multiply", c, 1e3)),
          u,
          p,
          ...((x = g), null == x || 0 === x ? [0, 0] : Ae(x)),
          ...y,
          ...m,
        ];
        var x;
      })(e);
      return Oe(t);
    }
    getPerformanceData(e) {
      return ((e) => ({
        mode: e[4],
        normalPress: Zr("divide", Ke(e[5], e[6]), 1e3),
        normalRelease: Zr("divide", Ke(e[7], e[8]), 1e3),
        rtFirstTouch: Zr("divide", Ke(e[9], e[10]), 1e3),
        rtPress: Zr("divide", Ke(e[11], e[12]), 1e3),
        rtRelease: Zr("divide", Ke(e[13], e[14]), 1e3),
        pressDeadStroke: Zr("divide", Ke(e[15], e[16]), 1e3),
        releaseDeadStroke: Zr("divide", Ke(e[17], e[18]), 1e3),
        axis: e[19],
        calibrate: e[20],
        axisV2Id: Ke(e[21], e[22]),
        axisRangeMax: Ke(e[23], e[24]),
        axisCoefficient: Ke(e[25], e[26]),
      }))(e);
    }
    getADC(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [Io, _o, Wo, t];
      })(e);
      return Oe(t);
    }
    getADCData(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          o = [],
          n = e.slice(4);
        for (let e = 0; e < n.length; e += 2)
          if (e + 1 < n.length) {
            const t = n[e],
              r = n[e + 1],
              i = Ke(t, r);
            o.push(i);
          }
        return { adc: t, row: r, data: o };
      })(e);
    }
    getRoute(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [Io, _o, zo, t];
      })(e);
      return Oe(t);
    }
    getRouteData(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          o = [],
          n = e.slice(4);
        for (let e = 0; e < n.length; e += 2)
          if (e + 1 < n.length) {
            const t = n[e],
              r = n[e + 1],
              i = Ke(t, r);
            o.push(i);
          }
        return { route: t, row: r, data: o };
      })(e);
    }
    getCalibrate(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [Io, _o, Zo, t];
      })(e);
      return Oe(t);
    }
    getCalibrateData(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          o = [],
          n = e.slice(4);
        for (let e = 0; e < n.length; e += 2)
          if (e + 1 < n.length) {
            const t = n[e],
              r = n[e + 1],
              i = Ke(t, r);
            o.push(i);
          }
        return { calibrate: t, row: r, data: o };
      })(e);
    }
    getKeyStatus(e) {
      const t = ((e) => {
        const { row: t } = e;
        return [Io, _o, $o, t];
      })(e);
      return Oe(t);
    }
    getKeyStatusData(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          o = [],
          n = e.slice(4);
        for (let e = 0; e < n.length; e += 2)
          if (e + 1 < n.length) {
            const t = n[e],
              r = n[e + 1],
              i = Ke(t, r);
            o.push(i);
          }
        return { calibrate: t, row: r, data: o };
      })(e);
    }
  })(),
  Mn = new (class {
    getDoubleColorLightingProtocol(e) {
      return Oe(Lo(e));
    }
    setDoubleColorLightingProtocol(e) {
      return Oe(
        ((e) => {
          const t = Lo(e);
          return (
            (t[1] = exports.DoubleColorLightingCommand.Write),
            [...t, ...vo(e)]
          );
        })(e),
      );
    }
    doubleColorLightingData(e, t) {
      return ((e, t) => {
        const r = [
          exports.DoubleColorLightingCommand.Read,
          exports.DoubleColorLightingCommand.Write,
        ];
        Fo(e, r, 4, t, 4);
        const o = e[2],
          n = (o) => {
            const n =
              t?.[1] === exports.DoubleColorLightingCommand.Write ? o : 4;
            Fo(e, r, o, t, n);
          };
        switch (e[3]) {
          case exports.DoubleColorLightingConfig.Base: {
            n(8);
            const t = e[4],
              r = e[7];
            if (
              t !== exports.LightSwitch.Close &&
              t !== exports.LightSwitch.OpenDown &&
              t !== exports.LightSwitch.OpenUp &&
              t !== exports.LightSwitch.Open
            )
              throw new Error("Invalid lighting open value");
            if (
              r !== exports.LightDir.Forward &&
              r !== exports.LightDir.Backward
            )
              throw new Error("Invalid lighting direction");
            return {
              area: o,
              config: "Base",
              data: {
                open: t,
                mode: e[5],
                speed: Ee(e[6], "speed", S),
                direction: r,
              },
            };
          }
          case exports.DoubleColorLightingConfig.Palette:
            return (
              n(36),
              {
                area: o,
                config: "Palette",
                data: {
                  staticColors: Array.from({ length: 8 }, (t, r) =>
                    Go(e, 4 + 4 * r),
                  ),
                },
              }
            );
          case exports.DoubleColorLightingConfig.ColorCorrection:
            return (
              n(7),
              {
                area: o,
                config: "ColorCorrection",
                data: {
                  R: Ee(e[4], "R", S),
                  G: Ee(e[5], "G", S),
                  B: Ee(e[6], "B", S),
                },
              }
            );
          case exports.DoubleColorLightingConfig.Brightness:
            return (
              n(5),
              {
                area: o,
                config: "Brightness",
                data: { luminance: Ee(e[4], "luminance", S) },
              }
            );
          case exports.DoubleColorLightingConfig.ColorIndex:
            return (
              n(5),
              {
                area: o,
                config: "ColorIndex",
                data: { selectStaticColor: e[4] },
              }
            );
          default:
            throw new Error("Unknown double color lighting config");
        }
      })(e, t);
    }
    getDoubleColorLightingFrameProtocol(e, t) {
      return Oe(Mo(e, t));
    }
    setDoubleColorLightingCustomProtocol(e) {
      return Oe(Po(e, exports.DoubleColorLightingCommand.Custom));
    }
    setDoubleColorLightingDirectDriveProtocol(e) {
      return Oe(Po(e, exports.DoubleColorLightingCommand.DirectDrive));
    }
    doubleColorLightingFrameData(e, t) {
      return ((e, t) => {
        const r = [
            exports.DoubleColorLightingCommand.Frame,
            exports.DoubleColorLightingCommand.Custom,
            exports.DoubleColorLightingCommand.DirectDrive,
          ],
          o = t?.[1] === exports.DoubleColorLightingCommand.Frame ? 4 : 64;
        return (
          Fo(e, r, 64, t, o),
          {
            area: e[2],
            pack: e[3],
            colors: Array.from({ length: x }, (t, r) => Go(e, 4 + 4 * r)),
          }
        );
      })(e, t);
    }
    setDoubleColorLightingCapsProtocol(e) {
      return Oe(
        ((e) => [
          exports.Protocol.DoubleColorLighting,
          exports.DoubleColorLightingCommand.Caps,
          ...Ro(e),
        ])(e),
      );
    }
    doubleColorLightingCapsData(e, t) {
      return ((e, t) => (
        Fo(e, [exports.DoubleColorLightingCommand.Caps], 6, t),
        Go(e, 2)
      ))(e, t);
    }
    getDoubleColorLightingEnabledProtocol() {
      return Oe([
        exports.Protocol.DoubleColorLighting,
        exports.DoubleColorLightingCommand.Enabled,
        exports.DoubleColorLightingOperation.Read,
      ]);
    }
    setDoubleColorLightingEnabledProtocol(e) {
      return Oe(
        ((e) => {
          if ("boolean" != typeof e)
            throw new TypeError("enabled must be boolean");
          return [
            exports.Protocol.DoubleColorLighting,
            exports.DoubleColorLightingCommand.Enabled,
            exports.DoubleColorLightingOperation.Write,
            Number(e),
          ];
        })(e),
      );
    }
    doubleColorLightingEnabledData(e, t) {
      return ((e, t) => {
        const r = t?.[2] === exports.DoubleColorLightingOperation.Read ? 3 : 4;
        if (
          (Fo(e, [exports.DoubleColorLightingCommand.Enabled], 4, t, r),
          e[2] !== exports.DoubleColorLightingOperation.Read &&
            e[2] !== exports.DoubleColorLightingOperation.Write)
        )
          throw new Error("Invalid double color lighting operation");
        if (0 !== e[3] && 1 !== e[3])
          throw new Error("Invalid double color lighting enabled value");
        return 1 === e[3];
      })(e, t);
    }
    getLightingBaseProtocol(e) {
      const t = So("Read", e);
      return Oe(t);
    }
    setLightingBaseProtocol(e) {
      const t = So("Write", e);
      return Oe(t);
    }
    getLightingPaletteProtocol(e) {
      const t = wo("Read", e);
      return Oe(t);
    }
    setLightingPaletteProtocol(e) {
      const t = wo("Write", e);
      return Oe(t);
    }
    getLightingColorCorrectionProtocol(e) {
      const t = bo("Read", e);
      return Oe(t);
    }
    setLightingColorCorrectionProtocol(e) {
      const t = bo("Write", e);
      return Oe(t);
    }
    getLightingCustomProtocol(e, t) {
      const r = ((e, t) => {
        const { area: r, protocol: o } = e;
        return [...go({ protocol: o, area: r }), ...yo(e, t)];
      })(e, t);
      return Oe(r);
    }
    getLightingCustom(e, t) {
      const r = Do(e, t);
      return Oe(r);
    }
    getSaveLightingCustom(e, t) {
      const r = Do(e, t);
      return Oe(r);
    }
    setLightingDirectDrive(e, t, r) {
      const o = ((e, t, r) => [
        ...go({ protocol: "DirectDrive", area: e }),
        ...xo(t, r),
      ])(e, t, r);
      return Oe(o);
    }
    lightingBaseData(e, t = "SingleLighting") {
      return To(e, t);
    }
    lightingPaletteData(e) {
      return ((e) => {
        const t = [];
        for (let r = 0; r < 8; r++) {
          const o = e[4 + 4 * r],
            n = e[5 + 4 * r],
            i = e[6 + 4 * r],
            s = e[7 + 4 * r];
          t.push({ R: i, G: n, B: o, H: s });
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
          const o = t[e],
            n = t[e + 1],
            i = { R: t[e + 2], G: n, B: o, isCustom: 255 === t[e + 3] };
          (r.push(i), (e += 3));
        }
        return r;
      })(e);
    }
    setLightingCapsProtocol(e) {
      const t = ((e) => {
        const { Caps: t } = exports.LightProtocol;
        return [lo, t, ...Co(e)];
      })(e);
      return Oe(t);
    }
  })(),
  Pn = new (class {
    getBlackoutProtocol = () => {
      const e = [ze, exports.BlackoutMode.Mid, exports.BlackoutMode.Close];
      return Oe(e);
    };
    getBlackoutProtocolResult = (e) => ((e) => ({ value: 255 === e[3] }))(e);
    getOpenBlackoutProtocol = () => {
      const e = [
        ze,
        exports.BlackoutMode.Mid,
        exports.BlackoutMode.Mid,
        exports.BlackoutMode.Open,
      ];
      return Oe(e);
    };
    getCloseBlackoutProtocol = () => {
      const e = [
        ze,
        exports.BlackoutMode.Mid,
        exports.BlackoutMode.Mid,
        exports.BlackoutMode.Close,
      ];
      return Oe(e);
    };
    GFSRestore = (e) => {
      const t = ((e) => {
        const t = Number(exports.GlobalFeatureReset[e]);
        return [We, Ze, t];
      })(e);
      return Oe(t);
    };
    GFSRestoreResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: Be(exports.GlobalFeatureReset, t), value: t };
      })(e);
    GFSParamSave = (e) => {
      const t = ((e) => {
        const t = exports.GlobalFeatureSave[e];
        return [We, $e, t];
      })(e);
      return Oe(t);
    };
    GFSParamSaveResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: Be(exports.GlobalFeatureSave, t), value: t };
      })(e);
    GFSSystemSettingList = (e, t) => {
      const r = at(e, t);
      return Oe(r);
    };
    GFSSystemSettingResultList = (e) =>
      ((e) => {
        const t = e[3],
          r = [];
        return (
          e.slice(4, 4 + t).forEach((e) => {
            const t = Be(exports.GlobalFeatureSystem, e);
            r.push(t);
          }),
          { total: t, list: r }
        );
      })(e);
    GFSSystemSetting = (e, t) => {
      const r = at(e, t);
      return Oe(r);
    };
    GFSSystemSettingResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: Be(exports.GlobalFeatureSystem, t), value: t };
      })(e);
    GFSRateOfReturnList = () => {
      const e = (() => {
        const e = exports.CRW.ReadList;
        return [We, qe, e];
      })();
      return Oe(e);
    };
    GFSRateOfReturnListResult = (e) =>
      ((e) => {
        const t = e[3],
          r = [];
        return (
          e.slice(4, 4 + t).forEach((e) => {
            const t = Be(exports.GlobalFeatureRateOfReturn, e);
            r.push(t);
          }),
          { total: t, list: r }
        );
      })(e);
    GFSRateOfReturn = (e, t) => {
      const r = ((e, t) => {
        const r = exports.GlobalFeatureRateOfReturn[t],
          o = exports.CRW[e],
          n = [We, qe, o];
        return "Write" === e ? [...n, r] : n;
      })(e, t);
      return Oe(r);
    };
    GFSRateOfReturnResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: Be(exports.GlobalFeatureRateOfReturn, t), value: t };
      })(e);
    GFSConfigSwitchList = (e) => {
      const t = ct(e);
      return Oe(t);
    };
    GFSConfigNameGet = (e) => {
      const t = ((e) => [We, je, 3, e])(e);
      return Oe(t);
    };
    GFSRtPrecisionGet = () => Oe([We, Je, 0]);
    GFSConfigNameGetResult = (e) =>
      ((e) => {
        const t = e.slice(4, 36).filter((e) => 0 !== e);
        return new TextDecoder("utf-8").decode(new Uint8Array(t));
      })(e);
    GFSConfigNameSet = (e, t) => {
      const r = ((e, t) => {
        const r = new TextEncoder();
        let o = r.encode(t);
        if (o.length > 32) {
          let e = t;
          for (; r.encode(e).length > 32;) e = e.slice(0, -1);
          o = r.encode(e);
        }
        return [We, je, 4, e, ...o];
      })(e, t);
      return Oe(r);
    };
    GFSConfigNameSetResult = (e) => e;
    GFSConfigSwitchListResult = (e) =>
      ((e) => {
        const t = e[3],
          r = [];
        return (
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].slice(0, t).forEach((e) => {
            const t = Be(exports.GlobalFeatureSwitchConfig, e);
            r.push(t);
          }),
          { total: t, list: r }
        );
      })(e);
    GFSRtPrecisionGetResult = (e) =>
      ((e) => ({ min: Zr("divide", e[3], 1e3) }))(e);
    GFSMacroSpaceInfoGet = () => Oe([We, Xe, 0]);
    GFSMacroSpaceInfoGetResult = (e) =>
      ((e) => ({ macroCount: e[3], macroNumber: Ke(e[4], e[5]) }))(e);
    GFSConfigSwitch = (e, t) => {
      const r = ct(e, t);
      return Oe(r);
    };
    GFSConfigSwitchResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: Be(exports.GlobalFeatureSwitchConfig, t), value: t };
      })(e);
    customCommand = (e) => ((e) => ({ mode: e[3] }))(e);
    GFSCalibration = (e = "Open") => {
      const t = ((e) => {
        const t = exports.GlobalFeatureCalibration[e];
        return [We, Ye, t];
      })(e);
      return Oe(t);
    };
    GFSCalibrationResult = (e) =>
      ((e) => {
        const t = e[3];
        return { key: Be(exports.GlobalFeatureCalibration, t), value: t };
      })(e);
    GFSOpenWebDriver = (e = 1, t = 2, r = 0) => {
      const o = ((e = 1, t = 2, r = 0) => [10, 1, e, t, r])(e, t, r);
      return Oe(o);
    };
    GFSAxisLibQuery = (e) => {
      const t = ((e) => {
        const t = exports.GlobalFeatureAxisLibrary[e];
        return [We, et, t];
      })(e);
      return Oe(t);
    };
    GFSAxisLibQueryAllResult = (e) =>
      ((e) => {
        const t = e[3],
          r = Array.from(e.slice(4, 4 + 2 * t)),
          o = [];
        for (let e = 0; e < r.length; e += 2) {
          const t = Ke(r[e], r[e + 1]);
          o.push(t);
        }
        return { total: t, list: o };
      })(e);
    GFSAxisLibQueryCurrentResult = (e) => ((e) => ({ id: e[3] }))(e);
    GFSLightingAreaQuery = () => Oe([We, tt, 0]);
    GFSLightingAreaQueryResult = (e) =>
      ((e) => {
        const t = e[3],
          r = [];
        for (let o = 0; o < t; o++) {
          const t = 4 + 4 * o,
            n = e[t],
            i = e[t + 1],
            s = e[t + 2],
            a = e[t + 3];
          r.push({ index: n, count: i, rows: s, cols: a });
        }
        return { total: t, areas: r };
      })(e);
    GFSAxisLibQueryDefaultRecDataResult = (e) => ((e) => e[3])(e);
    GFSDefaultAxisSet = (e) => Oe([We, rt, 0, e]);
    GFSDefaultAxisGet = () => Oe([We, rt, 1]);
    GFSDoubleLightingQuery = () => Oe([We, ot, 0]);
    GFSDoubleLightingResult = (e) => ((e) => ({ doubleLighting: e[3] }))(e);
    GFSDoubleColorLightingQuery = () =>
      Oe([We, exports.GlobalFeature.DoubleColorLightingQuery, 0]);
    GFSDoubleColorLightingResult = (e) =>
      ((e) => {
        if (
          e.length < 4 ||
          e[0] !== exports.Protocol.Global ||
          e[1] !== exports.GlobalFeature.DoubleColorLightingQuery ||
          0 !== e[2] ||
          (0 !== e[3] && 1 !== e[3])
        )
          throw new Error("Invalid double color lighting support response");
        return 1 === e[3];
      })(e);
    GFSSpecialLightingQuery = () => Oe([We, nt, 0]);
    GFSSpecialLightingResult = (e) =>
      ((e) => ({ specialLighting: [1, 3, 5][e[3]] || 1 }))(e);
    GFSLightingSleepTimeGet = () => Oe([We, it, 1]);
    GFSLightingSleepTimeSet = (e) => {
      const t = ((e) => {
        const t = Ae(e);
        return [We, it, 0, ...t];
      })(e);
      return Oe(t);
    };
    GFSLightingSleepTimeResult = (e) => ((e) => Ke(e[3], e[4]))(e);
    getDeviceShellColor = (e) => {
      const t = ut(e);
      return Oe(t);
    };
    getDeviceShellColorData = (e) => $r(e);
    setDeviceShellColor = (e, t) => {
      const r = ut(e, t);
      return Oe(r);
    };
    setDeviceShellColorData = (e) => $r(e);
    GFSShakeOptimizationSwitchSet = (e) => {
      const t = ((e) => [We, st, 0, e])(e);
      return Oe(t);
    };
    GFSShakeOptimizationSwitchSetResult = (e) => Qr(e);
    GFSShakeOptimizationSwitchGet = () => Oe([We, st, 1]);
    GFSShakeOptimizationSwitchGetResult = (e) => Qr(e);
    GFSUSBModeGetStatus = () => {
      const e = (() => {
        const { USBModeSetting: e } = exports.GlobalFeature,
          { GetStatus: t } = exports.USBModeSubCommand;
        return [e, t];
      })();
      return Oe(e);
    };
    GFSUSBModeGetStatusResult = (e) =>
      ((e) => ({
        mode: e[2],
        driverStatus: e[3],
        vid: Ke(e[4], e[5]),
        pid: Ke(e[6], e[7]),
        bootVid: Ke(e[8], e[9]),
        bootPid: Ke(e[10], e[11]),
        needInstallDriver: e[12],
      }))(e);
    GFSUSBModeGetStored = () => {
      const e = (() => {
        const { USBModeSetting: e } = exports.GlobalFeature,
          { GetStoredMode: t } = exports.USBModeSubCommand;
        return [e, t];
      })();
      return Oe(e);
    };
    GFSUSBModeGetStoredResult = (e) =>
      ((e) => {
        const t = e[2],
          r = e[3];
        return {
          mode: t,
          pollingRate: Be(exports.GlobalFeatureRateOfReturn, r),
        };
      })(e);
    GFSUSBModeSet = (e, t) => {
      const r = ((e, t) => {
        const { USBModeSetting: r } = exports.GlobalFeature,
          { SetMode: o } = exports.USBModeSubCommand;
        return [
          r,
          o,
          exports.USBRunMode[e],
          void 0 !== t ? exports.GlobalFeatureRateOfReturn[t] : 0,
        ];
      })(e, t);
      return Oe(r);
    };
    GFSUSBModeSetResult = (e) => ((e) => ({ success: 3 === e[1] }))(e);
    GFSKeyboardColorGet = () => {
      const e = [ze, 1, exports.KeyboardColorSubCommand.Read];
      return Oe(e);
    };
    GFSKeyboardColorGetResult = (e) => qr(e);
    GFSKeyboardColorSet = (e) => {
      const t = ((e) => {
        const { r: t, g: r, b: o } = e;
        return [ze, 1, exports.KeyboardColorSubCommand.Write, he, o, r, t];
      })(e);
      return Oe(t);
    };
    GFSKeyboardColorSetResult = (e) => qr(e);
    GFSHighPollingRateReset = () => {
      const e = (() => {
        const { SaveParam: e } = exports.GlobalFeature,
          { HighPollingRateReset: t } = exports.GlobalFeatureSave;
        return [e, t, 1];
      })();
      return Oe(e);
    };
    GFSHighPollingRateResetResult = (e) =>
      ((e) => ({ success: 15 === e[1] }))(e);
  })(),
  Tn = new (class {
    getHigherKeyData(e) {
      const t = eo("Read", e);
      return Oe(t);
    }
    setHigherKeyData(e) {
      const t = eo("Write", e);
      if ("SOCD" === e.mode || "RS" === e.mode) {
        return [Oe(t[0]), Oe(t[1])];
      }
      if ("SOCDV2" === e.mode) {
        return [Oe(t[0]), Oe(t[1]), Oe(t[2])];
      }
      if ("SOCD4" === e.mode) return t.map((e) => Oe(e));
      return Oe(t);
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
        case 8:
          return this.higherKeyMDSData(e);
        case 9:
          return this.higherKeyTURBOData(e);
        case 10:
          return this.higherKeySOCDV2Data(e);
        case 15:
          return this.higherKeySOCD4Data(e);
        default:
          return null;
      }
    };
    higherKeyNoneData = (e) =>
      ((e) => ({ row: e[2], col: e[3], mode: e[4] }))(e);
    higherKeyDKSData = (e) =>
      ((e) => {
        const t = e[2],
          r = e[3],
          o = e[4],
          n = Ke(e[5], e[6]),
          i = Ke(e[7], e[8]),
          s = Ke(e[9], e[10]),
          a = Ke(e[11], e[12]),
          c = e[13],
          u = e[14],
          l = e[15],
          d = e[16],
          p = Ke(e[17], e[18]),
          g = Ke(e[19], e[20]);
        return {
          row: t,
          col: r,
          mode: o,
          data: {
            kcs: [n, i, s, a],
            trps: [c, u, l, d],
            dbs: [Zr("divide", p, 1e3), Zr("divide", g, 1e3)],
          },
        };
      })(e);
    higherKeyMPTData = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        mode: e[4],
        data: {
          kcs: [Ke(e[5], e[6]), Ke(e[7], e[8]), Ke(e[9], e[10])],
          dbs: [Ke(e[11], e[12]), Ke(e[13], e[14]), Ke(e[15], e[16])],
        },
      }))(e);
    higherKeyMTData = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        mode: e[4],
        data: { kcs: [Ke(e[5], e[6]), Ke(e[7], e[8])], time: Ke(e[9], e[10]) },
      }))(e);
    higherKeyTGLData = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        mode: e[4],
        data: { kcs: Ke(e[5], e[6]), time: Ke(e[7], e[8]) },
      }))(e);
    higherKeyENDData = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        mode: e[4],
        data: { kcs: [Ke(e[5], e[6]), Ke(e[7], e[8])], delay: Ke(e[9], e[10]) },
      }))(e);
    higherKeySOCDData = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        mode: e[4],
        data: {
          row2: e[5],
          col2: e[6],
          kcs: [Ke(e[7], e[8]), Ke(e[9], e[10])],
          delay: Ke(e[11], e[12]),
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
          kcs: [Ke(e[7], e[8]), Ke(e[9], e[10])],
          delay: Ke(e[11], e[12]),
        },
      }))(e);
    higherKeyMDSData = (e) =>
      ((e) => {
        const t = e[2],
          r = e[3],
          o = e[4],
          n = e[5],
          i = Ke(e[6], e[7]),
          s = e[8],
          a = e[9],
          c = Ke(e[10], e[11]),
          u = e[12],
          l = e[13],
          d = Ke(e[14], e[15]),
          p = e[16],
          g = e[17],
          h = Ke(e[18], e[19]),
          f = e[20],
          m = e[21],
          y = Ke(e[22], e[23]),
          x = e[24],
          S = e[25],
          w = Ke(e[26], e[27]),
          b = e[28],
          D = e[29],
          C = Ke(e[30], e[31]),
          R = e[32],
          L = e[33],
          v = Ke(e[34], e[35]),
          M = e[36],
          P = e[37],
          T = Ke(e[38], e[39]),
          F = e[40],
          G = e[41],
          A = Ke(e[42], e[43]);
        return {
          row: t,
          col: r,
          mode: o,
          len: n,
          data: {
            row2: [s, u, p, f, x, b, R, M, F, e[44]],
            col2: [a, l, g, m, S, D, L, P, G, e[45]],
            kcs: [c, d, h, y, w, C, v, T, A, Ke(e[46], e[47])],
            delay: i,
          },
        };
      })(e);
    higherKeyTURBOData = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        mode: e[4],
        data: {
          row2: e[5],
          col2: e[6],
          kcs: Ke(e[7], e[8]),
          delay: Ke(e[9], e[10]),
        },
      }))(e);
    higherKeySOCDV2Data = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        mode: e[4],
        data: {
          row2: e[5],
          col2: e[6],
          row3: e[7],
          col3: e[8],
          kcs: [Ke(e[9], e[10]), Ke(e[11], e[12]), Ke(e[13], e[14])],
          delay: Ke(e[15], e[16]),
          socdMode: e[17],
        },
      }))(e);
    higherKeySOCD4Data = (e) =>
      ((e) => {
        if (e.length < 23) throw new Error("Incomplete SOCD4 response");
        if (0 !== e[4] && 15 !== e[4])
          throw new Error("Invalid SOCD4 response mode");
        const t = 0 === e[6] ? 4 : e[6];
        if (t < 2 || t > 4) throw new Error("Invalid SOCD4 response count");
        return {
          row: e[2],
          col: e[3],
          mode: e[4],
          data: {
            count: t,
            socdMode: e[5],
            row: e[7],
            col: e[8],
            row2: e[11],
            col2: e[12],
            ...(t >= 3 ? { row3: e[15], col3: e[16] } : {}),
            ...(4 === t ? { row4: e[19], col4: e[20] } : {}),
            kcs: Array.from({ length: t }, (t, r) =>
              Ke(e[9 + 4 * r], e[10 + 4 * r]),
            ),
          },
        };
      })(e);
  })(),
  Fn = new (class {
    macroData(e) {
      const t = ko("Read", e);
      return Oe(t);
    }
    setMacroData(e) {
      const t = ko("Write", e);
      return Oe(t);
    }
    getMacroData(e) {
      return Vo(e);
    }
    macroMode(e) {
      const t = Bo("Read", e);
      return Oe(t);
    }
    setMacroMode(e) {
      const t = Bo("Write", e);
      return Oe(t);
    }
    macroRecData(e) {
      return Vo(e);
    }
    macroModeRecData(e) {
      return ((e) => {
        const t = e[2],
          r = e[3],
          o = Ke(e[4], e[5]),
          n = Ke(e[6], e[7]);
        return { macroId: t, mode: e[8], valid: 1 === r, actNum: o, repNum: n };
      })(e);
    }
  })(),
  Gn = new (class {
    getAppToBoot() {
      return Oe([qo, jo]);
    }
    getBootToApp() {
      return Oe([qo, Yo]);
    }
    getValiDatePack() {
      return Oe([qo, Xo]);
    }
    getFlash(e) {
      const t = ((e) => {
        const { address: t, data: r } = e,
          o = Ve(t),
          n = Ae(r.length);
        return [qo, Jo, ...o, ...n, ...r];
      })(e);
      return Oe(t);
    }
  })(),
  An = new (class {
    getBasicInfo() {
      return Oe([rn, on]);
    }
    getBasicInfoData(e) {
      return ((e) => {
        if (!e || e.length < 5) throw new Error("数据长度不足");
        return { mode: e[2], charge: e[3], battery: e[4] };
      })(new Uint8Array(e));
    }
    setSleepTime(e) {
      const t = ((e) => {
        const { shallowSleepTime: t, deepSleepTime: r } = e,
          o = Ve(t),
          n = Ve(r);
        return [rn, nn, ...o, ...n];
      })(e);
      return Oe(t);
    }
    getSetSleepTimeData(e) {
      return ((e) => ({
        shallowSleepTime: e[2] | (e[3] << 8) | (e[4] << 16) | (e[5] << 24),
        deepSleepTime: e[6] | (e[7] << 8) | (e[8] << 16) | (e[9] << 24),
      }))(new Uint8Array(e));
    }
    getSleepTime() {
      return Oe([rn, sn]);
    }
    getSleepTimeData(e) {
      return ((e) => {
        if (!e || e.length < 10) throw new Error("数据长度不足");
        return {
          shallowSleepTime: e[2] | (e[3] << 8) | (e[4] << 16) | (e[5] << 24),
          deepSleepTime: e[6] | (e[7] << 8) | (e[8] << 16) | (e[9] << 24),
        };
      })(new Uint8Array(e));
    }
    getModeName(e) {
      return ((e) =>
        ({
          [exports.ThreeModeType.USB]: "USB",
          [exports.ThreeModeType.Mode2_4G]: "2.4G",
          [exports.ThreeModeType.Bluetooth1]: "蓝牙1",
          [exports.ThreeModeType.Bluetooth2]: "蓝牙2",
          [exports.ThreeModeType.Bluetooth3]: "蓝牙3",
        })[e] || "未知模式")(e);
    }
  })(),
  Kn = new (class {
    getThreeDPerformanceData = (e) => {
      const t = ((e) => {
        const { row: t, col: r } = e;
        return [en, exports.ThreeDProtocol.GetPerformance, t, r];
      })(e);
      return Oe(t);
    };
    setThreeDPerformanceData = (e) => {
      const t = ((e) => {
        const {
          row: t,
          col: r,
          angle1Start: o,
          angle1End: n,
          angle2Start: i,
          angle2End: s,
          angle3Start: a,
          angle3End: c,
          angle4Start: u,
          angle4End: l,
          angle1ZTrigger: d,
          angle2ZTrigger: p,
          angle3ZTrigger: g,
          angle4ZTrigger: h,
          angle1ZRelease: f,
          angle2ZRelease: m,
          angle3ZRelease: y,
          angle4ZRelease: x,
        } = e;
        return [
          en,
          exports.ThreeDProtocol.SetPerformance,
          t,
          r,
          ...Ae(o),
          ...Ae(n),
          ...Ae(i),
          ...Ae(s),
          ...Ae(a),
          ...Ae(c),
          ...Ae(u),
          ...Ae(l),
          ...Ae(d),
          ...Ae(f),
          ...Ae(p),
          ...Ae(m),
          ...Ae(g),
          ...Ae(y),
          ...Ae(h),
          ...Ae(x),
        ];
      })(e);
      return Oe(t);
    };
    threeDCalibrate = (e) => {
      const t = ((e) => {
        const { setting: t } = e;
        return [en, exports.ThreeDProtocol.CalibrateSetting, t];
      })(e);
      return Oe(t);
    };
    getThreeDData = (e) => {
      const t = ((e) => {
        const { row: t, col: r } = e;
        return [en, exports.ThreeDProtocol.GetThreeDData, t, r];
      })(e);
      return Oe(t);
    };
    threeDKeycodesSetting = (e) => {
      const t = ((e) => {
        const { row: t, col: r, operation: o, keycodes: n } = e,
          i = [en, exports.ThreeDProtocol.KeycodesSetting, t, r, o];
        return o === exports.KeycodesOperation.SetKeycode && n
          ? [
              ...i,
              ...Ae(n.keycode1_1),
              ...Ae(n.keycode1_2),
              ...Ae(n.keycode1_3),
              ...Ae(n.keycode1_4),
              ...Ae(n.keycode2_1),
              ...Ae(n.keycode2_2),
              ...Ae(n.keycode2_3),
              ...Ae(n.keycode2_4),
              ...Ae(n.keycode3_1),
              ...Ae(n.keycode3_2),
              ...Ae(n.keycode3_3),
              ...Ae(n.keycode3_4),
              ...Ae(n.keycode4_1),
              ...Ae(n.keycode4_2),
              ...Ae(n.keycode4_3),
              ...Ae(n.keycode4_4),
            ]
          : i;
      })(e);
      return Oe(t);
    };
    getThreeDPerformanceRecData = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        angle1Start: tn(e[4], e[5]),
        angle1End: tn(e[6], e[7]),
        angle2Start: tn(e[8], e[9]),
        angle2End: tn(e[10], e[11]),
        angle3Start: tn(e[12], e[13]),
        angle3End: tn(e[14], e[15]),
        angle4Start: tn(e[16], e[17]),
        angle4End: tn(e[18], e[19]),
        angle1ZTrigger: tn(e[20], e[21]),
        angle1ZRelease: tn(e[22], e[23]),
        angle2ZTrigger: tn(e[24], e[25]),
        angle2ZRelease: tn(e[26], e[27]),
        angle3ZTrigger: tn(e[28], e[29]),
        angle3ZRelease: tn(e[30], e[31]),
        angle4ZTrigger: tn(e[32], e[33]),
        angle4ZRelease: tn(e[34], e[35]),
        calibrateFlag: e[36],
      }))(e);
    getThreeDAxisDataRecData = (e) =>
      ((e) => {
        const t = e[18],
          r = {
            key1: !!(1 & t),
            key2: !!(2 & t),
            key3: !!(4 & t),
            key4: !!(8 & t),
            rawValue: t,
          };
        return {
          row: e[2],
          col: e[3],
          zAngle: tn(e[5], e[6]),
          yAngle: tn(e[7], e[8]),
          zTravel: tn(e[9], e[10]),
          zADC: tn(e[11], e[12]),
          yADC: tn(e[13], e[14]),
          lzADC: tn(e[15], e[16]),
          isCalibrate: e[17],
          threeDStatus: r,
        };
      })(e);
    getThreeDKeycodesRecData = (e) =>
      ((e) => ({
        row: e[2],
        col: e[3],
        operation: e[4],
        keycodes: {
          keycode1_1: tn(e[5], e[6]),
          keycode1_2: tn(e[7], e[8]),
          keycode1_3: tn(e[9], e[10]),
          keycode1_4: tn(e[11], e[12]),
          keycode2_1: tn(e[13], e[14]),
          keycode2_2: tn(e[15], e[16]),
          keycode2_3: tn(e[17], e[18]),
          keycode2_4: tn(e[19], e[20]),
          keycode3_1: tn(e[21], e[22]),
          keycode3_2: tn(e[23], e[24]),
          keycode3_3: tn(e[25], e[26]),
          keycode3_4: tn(e[27], e[28]),
          keycode4_1: tn(e[29], e[30]),
          keycode4_2: tn(e[31], e[32]),
          keycode4_3: tn(e[33], e[34]),
          keycode4_4: tn(e[35], e[36]),
        },
      }))(e);
    getThreeDAxisCount = (e) => {
      const t = ((e) => {
        const { row: t } = e;
        return [en, exports.ThreeDProtocol.GetAxisCount, 1, t];
      })(e);
      return Oe(t);
    };
    getThreeDAxisPosition = (e) => {
      const t = ((e) => {
        const { row: t } = e;
        return [en, exports.ThreeDProtocol.GetAxisCount, 2, t];
      })(e);
      return Oe(t);
    };
    getThreeDAxisCountRecData = (e) => ((e) => ({ row: e[3], count: e[4] }))(e);
    getThreeDAxisPositionRecData = (e) =>
      ((e) => ({ row: (e = Array.from(e))[3], cols: e.slice(4) }))(e);
  })(),
  Nn = {
    deviceProtocol: Rn,
    keyProtocol: Ln,
    performanceProtocol: vn,
    lightingProtocol: Mn,
    globalSettingProtocol: Pn,
    higherKeyProtocol: Tn,
    macroProtocol: Fn,
    systemProtocol: Gn,
    threeModeProtocol: An,
    threeDProtocol: Kn,
    touchProtocol: new (class {
      touchFlow(e) {
        return ((e) => 13 === e[0] && 6 === e[1] && 4 === e[2])(e);
      }
      getHapticParams() {
        return Oe([an, 1]);
      }
      getHapticParamsData(e) {
        return ((e) => ({
          drvType: e[2],
          total: e[3],
          samplingRate: Ke(e[4], e[5]),
          f0Pre: Ke(e[6], e[7]),
          version: Ke(e[8], e[9]),
        }))(e);
      }
      getHapticListAndPosition() {
        return Oe([an, 2]);
      }
      getHapticListAndPositionData(e) {
        return ((e) => {
          const t = [];
          for (let r = 2; r < e.length - 1; r += 4) {
            const o = Ke(e[r], e[r + 1]),
              n = Ke(e[r + 2], e[r + 3]);
            t.push({ row: o, col: n });
          }
          return { positions: t };
        })(e);
      }
      startHapticUpdate(e) {
        const t = ((e) => {
          const { size: t } = e;
          return [an, 3, ...Ae(t)];
        })(e);
        return Oe(t);
      }
      getStartHapticUpdateData(e) {
        return ((e) => {
          const t = e[2];
          e[3];
          const r = Ke(e[4], e[5]),
            o = cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: o, size: r };
        })(e);
      }
      sendHapticData(e) {
        const t = ((e) => {
          const { offset: t, data: r } = e;
          return [an, 4, ...Ae(t), ...r.slice(0, 60)];
        })(e);
        return Oe(t);
      }
      getSendHapticDataData(e) {
        return ((e) => {
          const t = e[2];
          e[3];
          const r = Ke(e[4], e[5]),
            o = cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: o, offset: r };
        })(e);
      }
      stopHapticUpdate(e) {
        const t = ((e) => {
          const { size: t } = e;
          return [an, 5, ...Ae(t)];
        })(e);
        return Oe(t);
      }
      getStopHapticUpdateData(e) {
        return ((e) => {
          const t = e[2];
          e[3];
          const r = Ke(e[4], e[5]),
            o = cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: o, size: r };
        })(e);
      }
      hapticRealTime(e) {
        const t = ((e) => {
          const { ctl: t, index: r, data: o = new Uint8Array(60) } = e;
          return [an, 6, t, r, ...o.slice(0, 60)];
        })(e);
        return Oe(t);
      }
      getHapticRealTimeData(e) {
        return ((e) => {
          const t = e[2],
            r = e[3],
            o = cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: o, index: r };
        })(e);
      }
      hapticFunction(e) {
        const t = ((e) => {
          const {
              play: t,
              index: r,
              time: o,
              loop: n,
              wave: i,
              gain: s,
              data: a,
            } = e,
            c = [an, 7, t, r];
          return (
            2 === t
              ? (c.push(...Ae(o || 0)), c.push(...Ae(n || 0)))
              : 4 === t
                ? (c.push(i || 0),
                  c.push(s || 0),
                  c.push(...Ae(o || 0)),
                  c.push(...Ae(n || 0)))
                : 5 === t
                  ? c.push(...(a || new Uint8Array(20)).slice(0, 20))
                  : 6 === t &&
                    c.push(...(a || new Uint8Array(40)).slice(0, 40)),
            c
          );
        })(e);
        return Oe(t);
      }
      getHapticFunctionData(e) {
        return ((e) => {
          const t = e[2],
            r = cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: r };
        })(e);
      }
      getHapticRuntimeStatus() {
        return Oe([an, 8, 0]);
      }
      getHapticRuntimeStatusData(e) {
        return ((e) => ({ status: Array.from(e.slice(3, 7)) }))(e);
      }
      setLocalHapticSwitch() {
        return Oe([an, 8, 2]);
      }
      getLocalHapticSwitchData(e) {
        return ((e) => ({ status: e[3] }))(e);
      }
    })(),
    displayerProtocol: new (class {
      getDisplayerInfoProtocol = () => {
        const e = [_e, exports.DisplayerMode.Info];
        return Oe(e);
      };
      getDisplayerImageResourcesProtocol = (e = 0, t = 0) => {
        const r = ((e = 0, t = 0) => [
          _e,
          exports.DisplayerMode.ImageResources,
          e,
          t,
        ])(e, t);
        return Oe(r);
      };
      getDisplayerFlashProtocol = (e) => {
        const t = ((e) => {
          const { address: t, data: r, size: o } = e,
            n = Ve(t);
          let i = [];
          return (
            (i = Ae(o || r.length)),
            [_e, exports.DisplayerMode.UpgradeFlash, ...n, ...i, ...r]
          );
        })(e);
        return Oe(t);
      };
      getDisplayerGIFProtocol = (e, t, r) => {
        const o = ((e, t, r) => {
          const o = Ve(r);
          return [_e, exports.DisplayerMode.GIF, e, t, ...o];
        })(e, t, r);
        return Oe(o);
      };
      getDisplayerBootProtocol = (e) => {
        const t = ((e) => [_e, exports.DisplayerMode.bootAnimation, e])(e);
        return Oe(t);
      };
      getDeviceProtocolData = (e) =>
        ((e) => ({
          displayerType: e[2],
          gifNum: e[3],
          hasDisplay: 255 !== e[1],
        }))(e);
      getDisplayerGIFData = (e) =>
        ((e) => (255 === e[3] ? { error: !0 } : { error: !1 }))(e);
    })(),
    voiceProtocol: new (class {
      voiceFlow(e) {
        return ((e) => 14 === e[0] && 10 === e[1] && 4 === e[2])(e);
      }
      getVoiceParams() {
        return Oe([un, 1]);
      }
      getVoiceParamsData(e) {
        return ((e) => ({
          trumpetCount: e[2],
          samplingDepth: e[3],
          samplingRate: Ke(e[4], e[5]),
          maxKeyCount: Ke(e[6], e[7]),
          currentKeyVoiceCount: Ke(e[8], e[9]),
          maxVoiceIndex: e[10],
          playDepth: e[11],
        }))(e);
      }
      getTrumpetListAndPosition() {
        return Oe([un, 2]);
      }
      getTrumpetListAndPositionData(e) {
        return ((e) => {
          const t = Ke(e[2], e[3]),
            r = Ke(e[4], e[5]);
          return {
            row1: t,
            row2: Ke(e[6], e[7]),
            col1: r,
            col2: Ke(e[8], e[9]),
          };
        })(e);
      }
      startVoiceUpdate(e) {
        const t = ((e) => {
          const { number: t, size: r, wavHead: o } = e;
          return [un, ln, t, he, ...Ve(r), ...o.slice(0, 44)];
        })(e);
        return Oe(t);
      }
      getStartVoiceUpdateData(e) {
        return ((e) => {
          const t = e[2],
            r = e[3],
            o = Ie(e[4], e[5], e[6], e[7]),
            n = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: n, number: r, size: o };
        })(e);
      }
      sendVoiceFile(e) {
        const t = ((e) => {
          const { offset: t, data: r } = e;
          return [un, dn, ...Ve(t), ...r];
        })(e);
        return Oe(t);
      }
      getSendVoiceFileData(e) {
        return ((e) => {
          const t = e[2],
            r = Ie(e[3], e[4], e[5], e[6]),
            o = Ie(e[7], e[8], e[9], e[10]),
            n = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: n, offset: r, receivedSize: o };
        })(e);
      }
      stopVoiceUpdate(e) {
        const t = ((e) => {
          const { number: t, size: r, fileName: o } = e,
            n = new Uint8Array(36),
            i = new TextEncoder().encode(o);
          return (n.set(i.slice(0, 36)), [un, pn, t, he, ...Ve(r), ...n]);
        })(e);
        return Oe(t);
      }
      getStopVoiceUpdateData(e) {
        return ((e) => {
          const t = e[2],
            r = e[3],
            o = Ie(e[4], e[5], e[6], e[7]),
            n = new Uint8Array(e.slice(8, 44)),
            i = new TextDecoder("utf-8").decode(n).replace(/\0+$/, ""),
            s = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: s, number: r, size: o, fileName: i };
        })(e);
      }
      readVoiceInfo(e) {
        const t = ((e) => {
          const { number: t } = e;
          return [un, gn, t];
        })(e);
        return Oe(t);
      }
      getReadVoiceInfoData(e) {
        return ((e) => {
          const t = e[2],
            r = e[3],
            o = Ie(e[4], e[5], e[6], e[7]),
            n = new Uint8Array(e.slice(8, 44)),
            i = n.every((e) => 255 === e)
              ? ""
              : new TextDecoder("utf-8").decode(n).replace(/\0+$/, ""),
            s = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: s, number: r, size: o, fileName: i };
        })(e);
      }
      startReadVoiceFile(e) {
        const t = ((e) => {
          const { number: t } = e;
          return [un, hn, t];
        })(e);
        return Oe(t);
      }
      readVoiceFile(e) {
        const t = ((e) => {
          const { offset: t } = e;
          return [un, fn, ...Ve(t)];
        })(e);
        return Oe(t);
      }
      stopReadVoiceFile() {
        return Oe([un, mn]);
      }
      getStartReadVoiceFileData(e) {
        return ((e) => {
          const t = e[2],
            r = e[3],
            o = Ie(e[4], e[5], e[6], e[7]),
            n = new Uint8Array(e.slice(8, 44)),
            i = new TextDecoder("utf-8").decode(n).replace(/\0+$/, ""),
            s = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: s, number: r, size: o, fileName: i };
        })(e);
      }
      getReadVoiceFileData(e) {
        return ((e) => {
          const t = e[2],
            r = e[3],
            o = Ie(e[4], e[5], e[6], e[7]),
            n = new Uint8Array(e.slice(8)),
            i = n.length > 0 && t === exports.VoiceUpdateStatus.Success,
            s = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return {
            status: t,
            statusText: s,
            number: r,
            offset: o,
            data: n,
            isComplete: i,
          };
        })(e);
      }
      getStopReadVoiceFileData(e) {
        return ((e) => {
          const t = e[2],
            r = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: r };
        })(e);
      }
      playVoiceRealTime(e) {
        const t = ((e) => {
          const { ctl: t, index: r, data: o = new Uint8Array(60) } = e;
          return [un, yn, t, r, ...o.slice(0, 60)];
        })(e);
        return Oe(t);
      }
      playVoice(e) {
        const t = ((e) => {
          const { ctl: t, number: r, volume: o } = e;
          return 2 === t ? [un, xn, t, o ?? 0] : [un, xn, t, r ?? 0];
        })(e);
        return Oe(t);
      }
      voiceSpaceManagement(e) {
        const t = ((e) => {
          const { ctl: t, number: r, key: o } = e;
          let n, i;
          return (
            t === exports.VoiceSpaceControl.DeleteVoiceByNumber
              ? ((n = r), (i = 65535))
              : t === exports.VoiceSpaceControl.DeleteKeyMapping
                ? ((n = 255), (i = o))
                : ((n = 255), (i = 65535)),
            [un, Sn, t, n, ...Ve(i).slice(0, 2)]
          );
        })(e);
        return Oe(t);
      }
      writeKeyVoice(e) {
        const t = ((e) => {
          const { keyCode: t, volume: r, voiceNumber: o } = e;
          return [un, wn, ...Ae(t), r, o];
        })(e);
        return Oe(t);
      }
      getWriteKeyVoiceData(e) {
        return ((e) => {
          const t = e[2],
            r = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: r };
        })(e);
      }
      readKeyVoice(e) {
        const t = ((e) => {
          const { keyCode: t } = e;
          return [un, bn, ...Ae(t)];
        })(e);
        return Oe(t);
      }
      readKeyVoiceByPosition(e) {
        const t = ((e) => {
          const { index: t } = e;
          return [un, Dn, ...Ae(t)];
        })(e);
        return Oe(t);
      }
      getPlayVoiceRealTimeData(e) {
        return ((e) => {
          const t = e[2],
            r = e[3],
            o = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: o, index: r };
        })(e);
      }
      getPlayVoiceData(e) {
        return ((e) => {
          const t = e[2],
            r = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: r };
        })(e);
      }
      getVoiceSpaceManagementData(e) {
        return ((e) => {
          const t = e[2],
            r = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: r };
        })(e);
      }
      getKeyVoiceData(e) {
        return ((e) => {
          const t = e[2],
            r = Ie(e[3], e[4], e[5], e[6]),
            o = e[7],
            n = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return { status: t, statusText: n, keyCode: r, voiceNumber: o };
        })(e);
      }
      getKeyVoiceByPositionData(e) {
        return ((e) => {
          const t = e[2],
            r = Ke(e[4], e[5]),
            o = e[6],
            n = e[7],
            i = Cn[t] || `未知状态 (0x${t.toString(16).padStart(2, "0")})`;
          return {
            status: t,
            statusText: i,
            keyCode: r,
            voiceNumber: n,
            volume: o,
          };
        })(e);
      }
    })(),
    handleProtocol: new (class {
      getKeyboardModeProticol = () => {
        const e = [jr, exports.HandleProtocol.Read];
        return Oe(e);
      };
      getKeyboardTypeProtocolData = (e) =>
        ((e) => {
          const t = e[2];
          return {
            xboxSupported: !!(1 & t),
            normalSupported: !!(2 & t),
            handleEnabled: !!(128 & t),
            mode: e[3],
            xVid: Ke(e[4], e[5]),
            xPid: Ke(e[6], e[7]),
            nVid: Ke(e[8], e[9]),
            nPid: Ke(e[10], e[11]),
            compatibilityMode: 0 !== e[16],
          };
        })(e);
      openHandleModeProtocol = (e) => {
        const t = ((e) => {
          let t;
          return (
            1 === e ? (t = 1) : 2 === e && (t = 2),
            [jr, exports.HandleProtocol.Setting, t]
          );
        })(e);
        return Oe(t);
      };
      closeHandleModeProtocol = () => {
        const e = [
          jr,
          exports.HandleProtocol.Setting,
          exports.HandleSetting.Close,
        ];
        return Oe(e);
      };
      openCompatibilityProtocol = () => {
        const e = [
          jr,
          exports.HandleProtocol.Setting,
          exports.CompatibilityProtocol.Compatibility,
          exports.HandleSetting.Open,
        ];
        return Oe(e);
      };
      closeCompatibilityProtocol = () => {
        const e = [
          jr,
          exports.HandleProtocol.Setting,
          exports.CompatibilityProtocol.Compatibility,
          exports.HandleSetting.Close,
        ];
        return Oe(e);
      };
    })(),
    customProtocol: new (class {
      setAnimation = (e) => {
        const t = ((e) => {
          const {
            animationIdx: t,
            totalFrame: r,
            targetFrame: o,
            packIdx: n,
            data: i,
          } = e;
          (xe(t, "animationIdx"),
            xe(r, "totalFrame"),
            xe(o, "targetFrame"),
            xe(n, "packIdx"));
          const s = Se(i, 56, "data"),
            a = Math.ceil(i.length / 4);
          return [ye, 1, t, r, o, n, a, 0, ...s];
        })(e);
        return Oe(t);
      };
      setAnimationResult = (e) =>
        ((e) => {
          const t = Le(e);
          return {
            animationIdx: t[2],
            totalFrame: t[3],
            targetFrame: t[4],
            packIdx: t[5],
            dataLen: t[6],
            reserved: t[7],
            data: t.slice(8, 8 + 4 * t[6]),
            success: 255 !== t[2],
          };
        })(e);
      setAnimationIndex = (e) => {
        const t = ((e) => (xe(e, "animationIdx"), [ye, 3, e]))(e);
        return Oe(t);
      };
      setAnimationIndexResult = (e) =>
        ((e) => {
          const t = Le(e);
          return { animationIdx: t[2], success: 255 !== t[2] };
        })(e);
      getCurrentAnimationInfo = () => Oe([ye, 4]);
      getCurrentAnimationInfoResult = (e) =>
        ((e) => {
          const t = Le(e);
          return {
            animationIdx: t[2],
            totalFrame: t[3],
            nameSetFlag: t[4],
            reserved: t[5],
            success: 255 !== t[2],
          };
        })(e);
      setAnimationName = (e) => {
        const t = ((e) => {
          const { animationIdx: t, name: r } = e;
          return (xe(t, "animationIdx"), [ye, 5, t, ...we(r)]);
        })(e);
        return Oe(t);
      };
      setAnimationNameResult = (e) =>
        ((e) => {
          const t = Le(e);
          return { animationIdx: t[2], success: 255 !== t[2] };
        })(e);
      getAnimationName = (e) => {
        const t = ((e) => (xe(e, "animationIdx"), [ye, 6, e]))(e);
        return Oe(t);
      };
      getAnimationNameResult = (e) =>
        ((e) => {
          const t = Le(e),
            r = t.slice(3, 59);
          return (
            console.log("customAnimationNameGetRecData", t, r),
            {
              animationIdx: t[2],
              name: ve(r) ? "" : Re(r),
              rawName: r,
              success: 255 !== t[2],
            }
          );
        })(e);
      getAnimationData = (e) => {
        const t = ((e) => {
          const { animationIdx: t, frameIdx: r, packIdx: o } = e;
          return (
            xe(t, "animationIdx"),
            xe(r, "frameIdx"),
            xe(o, "packIdx"),
            [ye, 7, t, r, o]
          );
        })(e);
        return Oe(t);
      };
      getAnimationDataResult = (e) =>
        ((e) => {
          const t = Le(e),
            r = t[5];
          return {
            animationIdx: t[2],
            frameIdx: t[3],
            packIdx: t[4],
            dataLen: r,
            totalFrame: t[6],
            reserved: t[7],
            data: t.slice(8, 8 + 4 * r),
            rawData: t.slice(8, 64),
            success: 255 !== t[2] && 255 !== t[3] && 255 !== t[4],
          };
        })(e);
      getEightPlaceSW6 = () => {
        const e = De({ functionId: 0 });
        return Oe(e);
      };
      getEightPlaceSW6Result = (e) => Me(e);
      setEightPlaceSW6 = (e) => {
        const t = De(e);
        return Oe(t);
      };
      setEightPlaceSW6Result = (e) => Me(e);
      getEightPlaceTournamentLockDisabledKeys = () => {
        const e = [ye, 4, 0, 0, ...new Array(32).fill(0)];
        return Oe(e);
      };
      getEightPlaceTournamentLockDisabledKeysResult = (e) => Pe(e);
      setEightPlaceTournamentLockDisabledKeys = (e) => {
        const t = ((e) => {
          const { disabledKeys: t } = e,
            r = be(t);
          return [ye, 4, 1, t.length, ...r];
        })(e);
        return Oe(t);
      };
      setEightPlaceTournamentLockDisabledKeysResult = (e) => Pe(e);
      getEightPlaceKnobVolumeStep = () => {
        const e = Ce({ step: 0 });
        return Oe(e);
      };
      getEightPlaceKnobVolumeStepResult = (e) => Te(e);
      setEightPlaceKnobVolumeStep = (e) => {
        const t = Ce(e);
        return Oe(t);
      };
      setEightPlaceKnobVolumeStepResult = (e) => Te(e);
      customCommandResult = (e) =>
        ((e) => {
          const t = Le(e),
            [r, o, ...n] = t;
          return { protocol: r, subCommand: o, payload: n };
        })(e);
    })(),
  };
((exports.DOUBLE_COLOR_LIGHTING_COLOR_BYTES = 4),
  (exports.DOUBLE_COLOR_LIGHTING_PACKET_SIZE = x),
  (exports.DOUBLE_COLOR_LIGHTING_PALETTE_SIZE = 8),
  (exports.DOUBLE_COLOR_LIGHTING_VALUE_MAX = S),
  (exports.DisplayerScreenSize = te),
  (exports.KeyboardColor = 1),
  (exports.RESERVE_VALUE = he),
  (exports.constantsByte = me),
  (exports.default = Nn));
