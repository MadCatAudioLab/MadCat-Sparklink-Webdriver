# 星闪键盘SDK

## 接口文档地址

[接口文档](https://sparklinkplayjoy.github.io/keyboard-docs)

## 双灯异色

协议版本 1.3.1.0 起提供双灯异色接口。先调用 `getDoubleColorLightingSupport()` 查询能力，返回 `boolean`。

```typescript
if (await keyboard.getDoubleColorLightingSupport()) {
  await keyboard.setDoubleColorLightingEnabled(true);
  await keyboard.setDoubleColorLighting({
    area: 1,
    config: 'Brightness',
    data: { luminance: 25 },
  });
  const lower = await keyboard.getDoubleColorLighting({ area: 1, config: 'Brightness' });
}
```

新协议区域索引为 `0` 上灯、`1` 下灯、`2` 装饰灯1、`3` 装饰灯2，后续依次递增。`getDoubleColorLighting` / `setDoubleColorLighting` 的配置数据如下。

| config | data |
| --- | --- |
| `Base` | `{ open, mode, speed, direction }`，开关 `0` 全关、`1` 仅下、`2` 仅上、`3` 全开，速度 `0～100`，方向 `0/1` |
| `Palette` | `{ staticColors }`，恰好8个 `{ R, G, B, A }` 颜色，通道 `0～255` |
| `ColorCorrection` | `{ R, G, B }`，各通道 `0～100` |
| `Brightness` | `{ luminance }`，`0～100` |
| `ColorIndex` | `{ selectStaticColor }`，具体可用索引由型号确定 |

读取与写入返回 `{ area, config, data }`，按 `config` 区分数据类型。模式可用范围由型号确定。

逐灯接口按包操作，每包15个 BGRA 像素，`colors` 传入1～15个 `{ R, G, B, A }`，尾部自动补透明像素。

```typescript
await keyboard.setDoubleColorLightingCustom({
  area: 1,
  pack: 2,
  colors: [{ R: 0, G: 255, B: 0, A: 255 }],
});
await keyboard.setDoubleColorLightingDirectDrive({
  area: 1,
  pack: 2,
  colors: [{ R: 0, G: 0, B: 255, A: 255 }],
});
const frame = await keyboard.getDoubleColorLightingFrame(1, 2);
await keyboard.setDoubleColorLightingCaps({ R: 255, G: 255, B: 0, A: 255 });
const enabled = await keyboard.getDoubleColorLightingEnabled();
```

`A=0` 表示透明，`A` 非零表示有效覆盖，黑色有效覆盖需传 `{ R: 0, G: 0, B: 0, A: 255 }`。画面回读返回当前合成结果，每包15色，保留设备实际返回的 `A`。直驱等待 ACK，约3秒未续发后恢复保存配置。

C048P020 主区地址固定为6行21列，槽位 `row * 21 + col`，包号为槽位除以15向下取整，包内索引为槽位对15取余。该型号模式、速度、方向、色偏上下共享，调色盘、亮度、颜色索引与逐灯覆盖分层独立。关闭异色后下灯跟随上灯，独立配置仍保留。

接口校验参数、回包长度及回显内容，通信或 ACK 错误会拒绝 Promise。型号专属的模式、颜色索引和区域数量由调用方按设备能力选择。
