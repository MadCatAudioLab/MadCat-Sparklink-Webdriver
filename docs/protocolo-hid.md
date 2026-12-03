# Protocolo HID observado (site oficial, MK60)

Fonte: captura do site oficial (2026-12-03), conexão + troca da tecla A→Q em /customKey.
Relatório: usagePage 0xFFB0, usage 1, reportId 0, 64 bytes. Cada OUT recebe um IN com o mesmo
prefixo (2 bytes). Bytes em hex. "?" = função deduzida, não confirmada.

## Sequência de conexão do oficial (em ordem)
| OUT | Função |
|---|---|
| `01 01`, `01 02`, `01 03` | informações do dispositivo (getDevicesInfo) |
| `02 04 01` | ? |
| `02 0c` | ? |
| `10 01`, `0e 01` | resposta `ff` = não suportado no MK60 |
| `03 05` + `03 05 R` | estilo do layout, linhas R=1..5 |
| `03 01` + `03 01 L R` | camada L, linhas R=1..5 |
| `03 03 L R C` (504×) | lê keycode de uma tecla |
| `04 01 a b` | ? leitura por blocos (performance?) — feito 2 vezes |
| `05 03 00 n` / `06 01 a b` intercalados | ? iluminação |
| `07 01 n` (n=1..0f) | ? macros (16) |
| `02 08`, `02 0a`, `02 0b` | `02 0a` = LED duplo (getDoubleLighting), resposta byte[3]=1 |
| `05 01 00 n` | ? |
| `02 0d 01`, `02 03 …`, `02 07` | ? configurações globais |
| `03 06 L R` (L=0..3, 10..13) | ? (lido ao entrar em /customKey) |

O oficial **não faz polling**: depois de conectar só envia comandos quando o usuário age.

## Escritas confirmadas
| OUT | Efeito |
|---|---|
| `03 04 L R C K` | grava keycode K na camada L, linha R, coluna C (ex.: `03 04 00 03 01 14` = Q) |
| `02 05` / `02 05 n` | lista de perfis / troca para o perfil n |

## Avisos espontâneos do teclado (IN sem OUT)
Tratados pelo SDK (`hidService.on('inputReport')` → `getSdkEventKey`) e emitidos como eventos:
- `switchConfig` — Fn+1/2/3/4 troca de perfil.
- `lightingBase` — Fn de luz. Campo `open`: Close / OpenDown / OpenUp / Open
  (só decodifica certo depois de `getDoubleLighting()`; o SDK guarda isso em `this.lamp`).
- `lightingPalette`, `lightingCustom` — previstos no SDK, ainda não vistos no MK60.

## Mapa de keycodes (16 bits) — estrutura tipo VIA/QMK
Lista oficial = `keyboard-map` do site oficial = `app/src/keymap.js` (mesmos códigos). Estrutura deduzida:

| Faixa | Tipo | Formato | Confirmação |
|---|---|---|---|
| `0x0000` / `0x0001` | vazio / transparente (△) | — | lista oficial |
| `0x0004–0x00E7` | tecla HID padrão (usage page 0x07) | código HID | lista oficial (4–115, 224–231) |
| `0x1000–0x1FFF` | **Combine**: tecla + modificadores | `0x1000 \| mods<<8 \| tecla`, mods: Ctrl=1 Shift=2 Alt=4 Win=8 | código da aba Combine do oficial; ex. Win+D = `0x1807` |
| `0x2000–0x2FFF` | Consumer (mídia) | `0x2000 \| usage consumer` | ex. `0x2192` calculadora, `0x20E2` mute |
| `0x4000–0x4FFF` | Mouse | botão/movimento no byte alto | lista oficial |
| `0x5000–0x5FFF`, `0xC000–0xD7FF` | Gamepad Xbox / genérico | — | lista oficial |
| `0xF100–0xF103` | camadas Fn0–Fn3 | — | lista oficial |
| `0xF200–0xF208` | controle (reset, Win/Mac, perfis 1–4) | — | lista oficial (F203/F204 ausentes) |
| `0xF300–0xF33x` | luz (modo, cor, brilho, velocidade, decorativas) | — | lista oficial |
| `0xF402–0xF407` | 2.4G / BT / bateria | — | lista oficial |
| `0xF500–0xF50F` | macros M0–M15 | — | lista oficial |

Códigos fora da lista que **provavelmente** funcionam (testar no MK60):
- HID padrão não listados: `0x87` (International1 = tecla `/?` do **ABNT2**), `0x88–0x8B`, LANG `0x90–0x91`.
- Qualquer usage consumer em `0x2000|x` (ex. `0x2221` busca).
- Combine com mais de um modificador (`0x13xx` = Ctrl+Shift), com qualquer tecla base.
- Combine não pode ir numa tecla que já tem tecla avançada (erro `isExistAdanceKey` no oficial).
