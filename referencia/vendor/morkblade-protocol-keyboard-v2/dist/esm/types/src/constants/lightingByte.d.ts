export declare enum LightArea {
    Keyboard = 0,
    Decorate1 = 1,
    Decorate2 = 2,
    Decorate3 = 3,
    Decorate4 = 4,
    Decorate5 = 5
}
export interface Area {
    index: number;
    count: number;
    rows: number;
    cols: number;
}
export declare enum LightConfig {
    Base = 0,
    Palette = 1,
    ColorCorrection = 2
}
export declare enum LightSwitch {
    Close = 0,
    OpenDown = 1,
    OpenUp = 2,
    Open = 3
}
export declare enum LightType {
    Static = 0,
    Dynamic = 1,
    Custom = 2
}
export declare enum LightBrightness {
    Brightness1 = 0,
    Brightness2 = 1,
    Brightness3 = 2,
    Brightness4 = 3
}
export declare enum LightSpeed {
    Speed1 = 0,
    Speed2 = 1,
    Speed3 = 2,
    Speed4 = 3,
    Speed5 = 4
}
export declare enum LightDir {
    Forward = 0,
    Backward = 1
}
export declare enum LightSleep {
    Default = 0,
    Min1 = 1,
    Min2 = 2,
    Min3 = 3,
    Min5 = 5,
    Min10 = 10,
    Min15 = 15,
    Min20 = 20,
    Min25 = 25,
    Min30 = 30,
    Min45 = 45,
    Min60 = 60,
    Min120 = 120
}
export declare enum LightDynamicMode {
    Ripple = 1,
    EbbAndFlow = 2,
    RippleGently = 3,
    RotatingStorm = 4,
    LuckyRainbow = 5,
    ShiningRainbow = 6,
    Shining = 7,
    MovingWindow = 8,
    WaveTransformation = 9,
    Jump = 16,
    Shift = 10,
    SineCurve = 11,
    CloudFlow = 12,
    Blooming = 13,
    Rainbow = 14,
    Rainfall = 15
}
