# 02 · Tipografia

> Fonte única: [`tokens/tokens.json`](../tokens/tokens.json) → `font.*`. No CSS use `--rmx-font-*`; no Tailwind, `font-primary`, `font-medium`, `text-display`, etc.

A tipografia correta reflete e protege a integridade da marca, ao mesmo tempo que é flexível para diferentes canais.

---

## 2.1 Famílias

| Papel | Família | Token | Uso |
|---|---|---|---|
| **Principal** | **Gotham** | `font.family.primary` | Título, baixa e copy |
| **Secundária** | **Arial** | `font.family.secondary` | Tipografia de sistema/apoio |

### Gotham é fonte comercial (licenciada)

Para web, inclua os `@font-face` apontando para os **arquivos licenciados do cliente** (veja [`tokens/tokens.css`](../tokens/tokens.css), bloco comentado). Configure o **fallback nesta ordem**:

```css
font-family: "Gotham", "Montserrat", Arial, sans-serif;
```

- **Gotham** — a fonte oficial (quando a licença está presente).
- **Montserrat** — substituto **livre mais próximo** do Gotham, assume quando a licença não está disponível no ambiente.
- **Arial** — última rede de segurança / tipografia secundária da marca.

---

## 2.2 Pesos (Gotham)

| Token | Peso CSS | Nome Gotham | Uso típico |
|---|---|---|---|
| `font.weight.light` | 300 | Gotham Light | Textos leves, legendas |
| `font.weight.book` | 400 | Gotham Book | **Corpo** e copy |
| `font.weight.medium` | 500 | Gotham Medium | Subtítulos, **nome OPERATION** |
| `font.weight.bold` | 700 | Gotham Bold | Títulos fortes |
| `font.weight.ultra` | 900 | Gotham Ultra | Display / títulos máximos |

> *Gotham Medium Italic* existe como variante itálica do peso 500 (`font-style: italic`).
> Exemplo do manual: **títulos em Gotham forte (Bold/Ultra)**, **copy em Book/Medium**.

---

## 2.3 Escala tipográfica

| Token | Tamanho | px | Peso sugerido | Papel |
|---|---|---|---|---|
| `font.size.display` | 3.5rem | 56 | Ultra/Bold | Display |
| `font.size.title` | 2.5rem | 40 | Bold | Título (H1) |
| `font.size.subtitle` | 1.75rem | 28 | Medium | Subtítulo (H2) |
| `font.size.heading` | 1.375rem | 22 | Medium | H3 |
| `font.size.body-lg` | 1.125rem | 18 | Book | Corpo grande |
| `font.size.body` | 1rem | 16 | Book | Corpo |
| `font.size.caption` | 0.875rem | 14 | Book/Medium | Legenda |
| `font.size.small` | 0.75rem | 12 | Medium | Micro/labels |

### Altura de linha e tracking

| Token | Valor | Uso |
|---|---|---|
| `font.lineHeight.tight` | 1.1 | Display e títulos |
| `font.lineHeight.snug` | 1.25 | Subtítulos |
| `font.lineHeight.normal` | 1.5 | Corpo |
| `font.lineHeight.relaxed` | 1.625 | Blocos longos |
| `font.letterSpacing.tight` | -0.01em | Títulos grandes |
| `font.letterSpacing.wide` | 0.08em | Labels em caixa alta (eyebrow) |

---

## 2.4 Exemplo de uso (CSS via tokens)

```css
.title {
  font-family: var(--rmx-font-family-primary);
  font-weight: var(--rmx-font-weight-bold);   /* Gotham Bold */
  font-size: var(--rmx-font-size-title);
  line-height: var(--rmx-line-height-tight);
  letter-spacing: var(--rmx-letter-spacing-tight);
  color: var(--rmx-color-primary-red);        /* destaque/título em vermelho */
}

.copy {
  font-family: var(--rmx-font-family-primary);
  font-weight: var(--rmx-font-weight-book);    /* Gotham Book */
  font-size: var(--rmx-font-size-body);
  line-height: var(--rmx-line-height-normal);
  color: var(--rmx-color-secondary-gray-700);  /* corpo: gray-700 (6.3:1) */
}
```
