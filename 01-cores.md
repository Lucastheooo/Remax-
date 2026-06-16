# 01 · Cores

> Fonte única: [`tokens/tokens.json`](../tokens/tokens.json). Nunca use HEX solto — referencie sempre o token (`--rmx-color-*` no CSS ou `rmx-*` no Tailwind).

O tricolor **vermelho, branco e azul** é o que identifica a marca RE/MAX OPERATION à primeira vista. As cores secundárias são **apoio** e **nunca** substituem as primárias em logotipo, tipografia ou globo.

---

## 1.1 Cores primárias

| Token | HEX | RGB | CMYK | Pantone |
|---|---|---|---|---|
| `color.primary.red` | `#DC1C2E` | 220/28/46 | 4/100/90/3 | 1795 |
| `color.primary.blue` | `#004E9B` | 0/78/155 | 100/75/0/8 | 293 |
| `color.primary.white` | `#FFFFFF` | 255/255/255 | 0/0/0/0 | — |

- **Vermelho** — letras do logotipo, títulos e destaques.
- **Azul** — barra `/` do logotipo e cor permitida para o nome **OPERATION**.
- **Branco** — terceira cor do tricolor e fundo neutro.

---

## 1.2 Cores secundárias

> Apoio para **títulos, gráficos e fundos**. Variantes mais claras dão vivacidade; mais escuras dão tom sério para destacar mensagens. **Nunca** substituem as primárias em logo/tipografia/globo.

| Token | HEX | RGB | CMYK | Pantone |
|---|---|---|---|---|
| `color.secondary.red-dark` | `#B2292E` | 178/41/46 | 21/96/90/12 | 1805 |
| `color.secondary.blue-navy` | `#002F6D` | 0/47/109 | 100/86/29/23 | 294 |
| `color.secondary.blue-mid` | `#007DC3` | 0/125/195 | 89/43/0/0 | 285 |
| `color.secondary.blue-light` | `#A4D7F4` | 164/215/244 | 33/3/0/0 | 291 |
| `color.secondary.gray-700` | `#5F6062` | 95/96/98 | 0/0/0/77 | 425 |
| `color.secondary.gray-500` | `#7E8083` | 126/128/131 | 0/0/0/61 | 424 |
| `color.secondary.gray-400` | `#949CA1` | 148/156/161 | 5/0/0/45 | 430 |
| `color.secondary.gray-200` | `#C4C6C8` | 196/198/200 | 0/0/0/26 | 421 |

---

## 1.3 Cores do globo / balão

> **Uso restrito ao globo.** O globo só existe em **2 cores Pantone** (as primárias); as demais são apenas **decomposições** de tom para a arte do balão. Não use estes tokens fora do globo. Para aplicações que exijam Pantone, use o **logotipo RE/MAX OPERATION** no lugar do globo.

| Token | HEX | RGB | Observação |
|---|---|---|---|
| `globe.red.base` | `#DC1C2E` | 220/28/46 | vermelho primário (A) |
| `globe.blue.base` | `#004E9B` | 0/61/165 ¹ | azul primário (B) |
| `globe.red.12k` | `#C61828` | 198/24/40 | vermelho + 12% preto |
| `globe.blue.17k` | `#004185` | 0/55/140 | azul + 17% preto |
| `globe.red.27k` | `#A51220` | 165/18/32 | vermelho + 4% cyan e 27% preto |
| `globe.blue.32k` | `#003471` | 0/45/111 | azul + 32% preto |
| `globe.gray.90` | `#414042` | 65/64/66 | cesta/sombra |
| `globe.gray.75` | `#636466` | 98/99/102 | sombra |
| `globe.gradient.from` | `#EBEFF8` | 235/239/248 | gradiente central |
| `globe.gradient.to` | `#FFFFFF` | 255/255/255 | gradiente central |

¹ O manual anota **RGB 0/61/165** para o azul do globo, mas o HEX oficial `#004E9B` equivale a 0/78/155. Mantemos o **HEX como valor canônico de tela** e registramos o RGB do manual por transparência.

---

## 1.4 Acessibilidade — pares de contraste (WCAG 2.1)

Razões calculadas pela fórmula de luminância relativa WCAG. AA exige **4.5:1** (texto normal) / **3:1** (texto grande ≥ 24px ou 18.66px bold); AAA exige **7:1**.

| Primeiro plano | Fundo | Razão | Veredito | Uso recomendado |
|---|---|---|---|---|
| Branco `#FFFFFF` | Azul `#004E9B` | **8.2:1** | AAA ✅ | Botão primário, áreas sólidas azuis |
| Branco `#FFFFFF` | Vermelho `#DC1C2E` | **4.9:1** | AA ✅ (texto normal) | Botão primário, badges sólidas vermelhas |
| Branco `#FFFFFF` | Azul-navy `#002F6D` | **12.9:1** | AAA ✅ | Fundos escuros, headers |
| Cinza-700 `#5F6062` | Branco `#FFFFFF` | **6.3:1** | AA ✅ | **Texto de corpo** sobre branco |
| Azul-navy `#002F6D` | Branco `#FFFFFF` | **12.9:1** | AAA ✅ | Texto sobre branco |
| Vermelho `#DC1C2E` | Branco `#FFFFFF` | **4.9:1** | AA ✅ | **Apenas destaques/títulos**, não para texto corrido pequeno |
| Preto `#000000` | Branco `#FFFFFF` | **21:1** | AAA ✅ | Logo "Todo Negro", texto máximo |

> ⚠️ **Vermelho sobre branco** passa AA mas é cansativo em corpo pequeno — reserve para títulos e destaques, conforme o manual ("texto vermelho em fundo branco apenas para destaques/títulos"). Para corpo, use `gray-700` ou `blue-navy`.
> ⚠️ Evite **vermelho sobre azul** e **azul sobre vermelho** (contraste insuficiente e fora do uso de marca).
