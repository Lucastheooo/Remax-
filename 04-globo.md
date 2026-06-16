# 04 · Globo / Balão ("Presente")

> O globo (balão de ar quente RE/MAX) é o símbolo "Presente" da marca. É o elemento **mais protegido** do sistema.

---

## 4.1 Regras invioláveis

| # | Regra | Implicação no design system |
|---|---|---|
| 1 | O globo **não pode ser alterado** (proporções, cores ou substituição). | Usado como **ativo oficial** fechado; o componente não permite recolorir nem deformar. |
| 2 | Aparece **somente como imagem gráfica colorida** — nunca P&B nem versão fotográfica. | Sem filtros, sem grayscale, sem foto de balão real. |
| 3 | Deve ficar sobre **fundo neutro**. | O componente aplica/espera fundo neutro (branco ou cinza claro). |
| 4 | **Não** pode ser intervindo por texto/imagens à frente, ao fundo ou ao redor. | Zona de proteção (clear space) obrigatória; nada se sobrepõe. |
| 5 | Não customizar nem trocar por outras imagens de balão/fotos. | Apenas o arquivo oficial é aceito. |
| 6 | Para requisitos técnicos que **não** permitam a aplicação correta, usar o **logotipo RE/MAX OPERATION** no lugar do globo. | Fallback documentado e previsto no componente. |

---

## 4.2 Cores do globo

O globo só existe em **2 cores Pantone** (as primárias). Os demais tons (`globe.*.12k`, `.17k`, `.27k`, `.32k`, cinzas e gradiente) são **decomposições internas** da arte e **não** devem ser usados como paleta de UI. Ver [`01-cores.md`](./01-cores.md#13-cores-do-globo--balão).

> Para aplicações que exijam Pantone (onde o globo de 8 tons não se aplica), use o **logotipo RE/MAX OPERATION** no lugar do globo.

---

## 4.3 Ativo oficial obrigatório

⚠️ Como o globo **não pode ser recriado nem alterado**, o design system **não desenha** o balão: ele referencia um **arquivo oficial** fornecido pela marca.

1. Coloque o arquivo oficial em `assets/globe-remax.svg` (ou `.png` de alta resolução).
2. O componente [`LogoLockup`](../components/LogoLockup.jsx) (`withGlobe`) e o style guide carregam esse `src`.
3. Enquanto o ativo oficial não estiver presente, é exibido um **placeholder de moldura** que reforça as regras (fundo neutro + clear space) e **não** tenta imitar o balão — evitando qualquer "customização" proibida.

```jsx
// Correto: aponta para o ativo oficial, intocado
<Globe src="/assets/globe-remax.svg" alt="RE/MAX OPERATION" />

// Proibido: recriar, recolorir, deformar ou usar foto de balão
```

---

## 4.4 Afastamento do globo no lockup

Quando o globo é aplicado **junto ao logo**, deve ficar separado do logotipo por **50% da altura do RE/MAX** (`logoRule.globe-gap-ratio = 0.5`). Ver [`03-logo.md §3.2`](./03-logo.md#32-travamento-do-nome-operation-regra-de-nome-de-operação).
