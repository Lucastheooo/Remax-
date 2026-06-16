# RE/MAX OPERATION — Design System

Design System completo, implementável e versionável, derivado **fielmente** do manual de identidade visual RE/MAX, com uma única adaptação: a marca chama-se **RE/MAX OPERATION**. O nome `OPERATION` é tratado **exatamente** como o manual trata o "nome da oficina/operação" (Gotham Medium, em cinza ou azul primário, travado ao logotipo RE/MAX).

> **Tokens são a fonte única da verdade.** `tokens/tokens.json` (formato W3C / Style Dictionary) gera `tokens.css` e `tailwind.config.js`. Nenhum componente usa cor/fonte hard-coded.

---

## 📁 Estrutura

```
remax-operation-ds/
├── README.md                  # este arquivo
├── tokens/
│   ├── tokens.json            # ← FONTE ÚNICA (W3C Design Tokens)
│   ├── tokens.css             # CSS custom properties (:root) — derivado
│   └── tailwind.config.js     # mapeamento p/ Tailwind — derivado
├── docs/
│   ├── 01-cores.md            # primárias, secundárias, globo + contraste WCAG
│   ├── 02-tipografia.md       # Gotham/Arial, pesos, escala, fallback
│   ├── 03-logo.md             # 3 versões + travamento "OPERATION"
│   ├── 04-globo.md            # regras invioláveis do balão
│   └── 05-usos-incorretos.md  # ❌ não fazer
├── components/                # React (JSX), 100% via tokens
│   ├── Typography.jsx
│   ├── Button.jsx
│   ├── Badge.jsx
│   └── LogoLockup.jsx         # trava RE/MAX + OPERATION (+ globo opcional)
├── assets/
│   └── globe-remax.svg        # REPRESENTAÇÃO do globo (substituir pelo oficial)
└── styleguide/
    └── index.html             # living style guide navegável
```

---

## 🚀 Como usar

### 1. Ver o style guide
Abra `styleguide/index.html` no navegador (ele carrega `tokens/tokens.css`). Mostra paleta com HEX/RGB/CMYK/Pantone, escala tipográfica, as 3 versões de logo, o lockup RE/MAX OPERATION nas duas disposições, o globo, componentes, contraste e a galeria de usos incorretos.

### 2. Usar os tokens em CSS
```html
<link rel="stylesheet" href="tokens/tokens.css" />
```
```css
.cta {
  background: var(--rmx-color-primary-blue);
  color: var(--rmx-color-primary-white);
  font-family: var(--rmx-font-family-primary);
  font-weight: var(--rmx-font-weight-medium);
}
```

### 3. Usar os tokens no Tailwind
```js
// tailwind.config.js do seu app
const rmx = require("./remax-operation-ds/tokens/tailwind.config.js");
module.exports = { presets: [rmx], content: ["./src/**/*.{js,jsx,ts,tsx}"] };
```
```html
<button class="bg-rmx-primary-blue text-rmx-primary-white font-primary font-medium">Entrar</button>
```

### 4. Usar os componentes React
```jsx
import "./remax-operation-ds/tokens/tokens.css"; // uma vez na raiz do app
import LogoLockup from "./remax-operation-ds/components/LogoLockup";
import Button from "./remax-operation-ds/components/Button";

<LogoLockup variant="full-color" placement="below" color="gray" size={80} />
<LogoLockup variant="full-color" placement="beside" color="blue" withGlobe globeSrc="/assets/globe-remax.svg" size={64} />
<Button variant="primary">Falar com um corretor</Button>
```

---

## 🔧 Build dos tokens (opcional, recomendado)

`tokens.css` e `tailwind.config.js` são **derivados** de `tokens.json`. Para regenerá-los automaticamente com [Style Dictionary](https://amzn.github.io/style-dictionary/):

```bash
npm i -D style-dictionary
npx style-dictionary build   # configure platforms css/js a partir de tokens/tokens.json
```

Enquanto não houver pipeline, mantenha a regra: **alterou cor/fonte? altere primeiro `tokens.json`** e propague para os dois arquivos derivados.

---

## 📐 Regras de uso (resumo)

### Cores
- **Tricolor** vermelho `#DC1C2E` / branco `#FFFFFF` / azul `#004E9B` = identidade imediata.
- **Secundárias** são apoio (títulos, gráficos, fundos) — **nunca** em logo, tipografia ou globo.
- **Tons do globo** são decomposições — uso **restrito ao globo**.

### Tipografia
- **Gotham** (principal) — licenciada. Fallback **`"Gotham", "Montserrat", Arial, sans-serif`** (Montserrat é o substituto livre mais próximo). **Arial** é a secundária.
- Aponte os `@font-face` (comentados em `tokens.css`) para os arquivos licenciados do cliente.

### Logo + OPERATION
- 3 versões: **Full Color** (letras vermelhas, `/` azul) · **Todo Negro** `#000000` · **Todo Branco** (sobre fundo escuro).
- `OPERATION`: **Gotham Medium**, **só** cinza `#414042` **ou** azul `#004E9B`.
- **Abaixo** = 50% da altura do RE/MAX · **Ao lado** = 100% (mesma altura).
- **Espaçamento** = largura da haste vertical do "M".
- **Sem `®`** no logo de operação (o `®` só no logotipo institucional puro).
- **Com globo**: afastamento = 50% da altura do RE/MAX.

### Globo
- **Não pode ser alterado** · só **colorido** (nunca P&B/foto) · sobre **fundo neutro** · **sem** sobreposições · não customizar/trocar.
- Requisito técnico que impeça o globo → usar o **logotipo RE/MAX OPERATION** no lugar.
- Substitua `assets/globe-remax.svg` (representação) pelo **ativo oficial** em produção.

### ❌ Não fazer
`®` no nome · globo no lugar do logotipo · nome colado sem proporção · sobrepor elementos · nome < 50% ou > 100% · cor fora de cinza/azul. Ver [`docs/05-usos-incorretos.md`](docs/05-usos-incorretos.md).

---

## ♿ Acessibilidade (WCAG 2.1)

| Texto / Fundo | Razão | Nível |
|---|---|---|
| Branco / Azul `#004E9B` | 8.2:1 | AAA |
| Branco / Vermelho `#DC1C2E` | 4.9:1 | AA |
| Gray-700 `#5F6062` / Branco | 6.3:1 | AA (corpo) |
| Navy `#002F6D` / Branco | 12.9:1 | AAA |

> Vermelho sobre branco (4.9:1) **só** para destaques/títulos — não para corpo pequeno. Detalhes em [`docs/01-cores.md`](docs/01-cores.md#14-acessibilidade--pares-de-contraste-wcag).
