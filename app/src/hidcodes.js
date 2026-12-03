// KeyboardEvent.code -> keycode HID (usado na gravação de macros)
const map = { Escape: 41, Backquote: 53, Minus: 45, Equal: 46, Backspace: 42, Tab: 43, BracketLeft: 47, BracketRight: 48, Backslash: 49,
  CapsLock: 57, Semicolon: 51, Quote: 52, Enter: 40, ShiftLeft: 225, Comma: 54, Period: 55, Slash: 56, ShiftRight: 229,
  ControlLeft: 224, MetaLeft: 227, AltLeft: 226, Space: 44, AltRight: 230, MetaRight: 231, ContextMenu: 101, ControlRight: 228,
  PrintScreen: 70, ScrollLock: 71, Pause: 72, Insert: 73, Home: 74, PageUp: 75, Delete: 76, End: 77, PageDown: 78,
  ArrowRight: 79, ArrowLeft: 80, ArrowDown: 81, ArrowUp: 82, NumLock: 83, NumpadDivide: 84, NumpadMultiply: 85, NumpadSubtract: 86,
  NumpadAdd: 87, NumpadEnter: 88, NumpadDecimal: 99 };
for (let i = 0; i < 26; i++) map['Key' + String.fromCharCode(65 + i)] = 4 + i;
for (let i = 1; i <= 9; i++) map['Digit' + i] = 29 + i;
map.Digit0 = 39;
for (let i = 1; i <= 12; i++) map['F' + i] = 57 + i;
for (let i = 1; i <= 9; i++) map['Numpad' + i] = 88 + i;
map.Numpad0 = 98;
export const codeToHid = (code) => map[code];
