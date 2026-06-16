# 03 · Logotipo + travamento "OPERATION"

> Quando se exibe o logo de uma operação RE/MAX, deve-se **sempre** incluir o nome completo da operação — não apenas "RE/MAX" — e cumprir o formato abaixo. Aqui a operação chama-se **OPERATION**.

---

## 3.1 Versões obrigatórias do logotipo

| Versão | Descrição | Tokens |
|---|---|---|
| **Full Color** | "RE/MAX" com letras **vermelhas** e a barra `/` em **azul primário** | `color.primary.red` + `color.primary.blue` |
| **Todo Negro** | Logotipo 100% **preto** | `color.logo.black` (`#000000`) |
| **Todo Branco** | Logotipo **branco** sobre fundo escuro/preto | `color.primary.white` sobre fundo escuro |

> A barra `/` é **sempre azul** apenas na versão Full Color. Nas versões mono (negro/branco) todo o conjunto assume uma única cor.

---

## 3.2 Travamento do nome "OPERATION" (regra de nome de operação)

`OPERATION` é o **nome da operação** e segue exatamente a norma do manual para nomes de oficina/operação. **Não** se inventa tratamento tipográfico novo.

### Regras invioláveis

1. **Tipografia:** sempre **Gotham Medium** (`font.weight.medium`).
2. **Cor:** **apenas** cinza `#414042` (`color.logo.operation-gray`) **ou** azul primário `#004E9B` (`color.logo.operation-blue`). **Proibida** qualquer outra cor.
3. **Proporção — OPERATION abaixo do RE/MAX:** altura de OPERATION = **50%** da altura do RE/MAX.
4. **Proporção — OPERATION ao lado do RE/MAX:** ambos com **exatamente a mesma altura** (100%).
5. **Espaçamento:** a separação entre RE/MAX e OPERATION = **largura da haste vertical da letra "M"** do logotipo.
6. **Registrado ®:** **NÃO** se aplica quando há nome de operação. O `®` só aparece no **logotipo institucional puro RE/MAX**.
7. **Com globo junto ao logo:** o globo deve ficar separado do logotipo por **50% da altura do RE/MAX**.

### Diagrama de proporções

```
ABAIXO (placement = "below")             AO LADO (placement = "beside")

┌──────────────┐                          ┌──────────────┐ ┌──────────────┐
│   RE/MAX     │  altura = H              │   RE/MAX     │ │  OPERATION   │  ambos = H
└──────────────┘                          └──────────────┘ └──────────────┘
   ↕ gap = haste do "M"                                  ↑
┌──────┐                                          gap = haste do "M"
│OPER. │  altura = 0.5 × H
└──────┘
```

`H` = altura do "RE/MAX" → **base de cálculo** de todas as medidas (ver `logoRule.*` nos tokens).

---

## 3.3 Componente `LogoLockup`

Parâmetros (ver [`components/LogoLockup.jsx`](../components/LogoLockup.jsx)):

| Prop | Valores | Default | Regra |
|---|---|---|---|
| `variant` | `full-color` \| `black` \| `white` | `full-color` | §3.1 |
| `placement` | `below` \| `beside` | `below` | §3.2.3 / §3.2.4 |
| `color` | `gray` \| `blue` | `gray` | §3.2.2 (só estas duas) |
| `withGlobe` | `true` \| `false` | `false` | §3.2.7 — afastamento 50% |
| `size` | número (px) = altura H do RE/MAX | `64` | base de cálculo |

O componente calcula **matematicamente** a partir de `size` (= H):
- OPERATION `below`: `font-size = H × 0.5` → `--rmx-logo-operation-below-ratio`
- OPERATION `beside`: `font-size = H × 1.0` → `--rmx-logo-operation-beside-ratio`
- gap RE/MAX↔OPERATION: `H × 0.12` → `--rmx-logo-gap-m-stem` (largura da haste do "M")
- gap globo↔logo: `H × 0.5` → `--rmx-logo-globe-gap-ratio`
- `®` **nunca** é renderizado no lockup de operação (apenas em logo institucional puro).

---

## 3.4 Resumo de proibições (ver [`05-usos-incorretos.md`](./05-usos-incorretos.md))

- ❌ `®` no nome da operação.
- ❌ Substituir o logotipo RE/MAX pelo globo dentro do nome da operação.
- ❌ Aproximar o nome sem respeitar as proporções.
- ❌ Sobrepor elementos gráficos sobre o logo e/ou o nome.
- ❌ Nome menor que 50% ou maior que 100% do tamanho.
- ❌ Nome em qualquer cor fora de cinza `#414042` ou azul `#004E9B`.
