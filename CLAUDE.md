# MadCat Sparklink Webdriver — notas para o Claude

Webdriver próprio (WebHID) para teclados magnéticos Sparklink/星闪悦动. Teclado de teste: **MorkBlade MK60**
(VID 0x1CA6 / PID 0x1504, firmware 2.0.5.0, LED duplo em cima/embaixo da tecla).
Usuário fala português; respostas curtas e em português.

## Onde está o quê
- Site publicado: https://madcataudiolab.github.io/MadCat-Sparklink-Webdriver/ (maiúsculas importam).
  Deploy automático: push em `main` → `.github/workflows/pages.yml` (build de `app/`, publica `app/dist`).
- `app/` — Vite + JS puro. SDK `@sparklinkplayjoy/sdk-keyboard-v2@1.0.30` (MIT), ícones `lucide`.
  - `src/main.js` conexão, shell, rotas por hash, log (`→` enviado, `←` resposta, `⇠ teclado:` aviso espontâneo).
  - `src/store.js` estado + leitura de layout/camadas/perfis. `src/keyboard.js` desenha o teclado.
  - `src/pages/*.js` uma tela por arquivo; `mount()` pode devolver função de desmontagem.
  - `?demo` na URL usa teclado simulado (`src/mock.js`) — bom para screenshots sem hardware.
- `referencia/` — código do SDK (vendor, vendor-pretty) e docs upstream. Consultar, não editar.
- `tools/capturar-hid.js` — cola no console (F12) antes de conectar; `hidCapture.save()` baixa o .json.
- `docs/protocolo-hid.md` — comandos HID observados no site oficial. Ler só quando mexer em protocolo.
- `docs/epkl-inspiracao.md` — brainstorm de customização de digitação inspirado no EPKL (DreymaR, GPL-3:
  só ideias, créditos obrigatórios). Foco do projeto = digitação; Performance fica como está.

## Regras
- Não publicar/copiar o código do site oficial (v2-dev.xsyd.top): só replicar comportamento e comandos.
- Não implementar atualização de firmware (risco de brickar).
- Só uma aba de webdriver aberta por vez: duas abas disputam o teclado e as escritas "somem".
- Após push, o navegador pode segurar a versão antiga até ~10 min: pedir Ctrl+Shift+R e conferir o
  nome `index-XXXX.js` no log.

## Situação (2026-12-03)
Funciona no MK60: trocar teclas, luzes, avisos do teclado (Fn+1/2 troca perfil; Fn de luz manda
OpenDown → OpenUp → Open → Close). Na conexão é obrigatório chamar `getDoubleLighting()`, senão o SDK
decodifica os avisos de luz como liga/desliga simples.

Próximo (quando o usuário pedir): sub-abas vazias — Performance (Axis, Calibration, Travel Test),
Advanced Key (SOCD, DKS, MPT, MT, TGL, END, RS), Teclas (Combine), Config (importar/exportar).
Telas oficiais por rota: connect, config, performance, lighting, customKey, advancedKey, macro, settings.
