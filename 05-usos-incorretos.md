# 05 · Usos incorretos — ❌ NÃO FAZER

> Reprodução dos vetos do manual aplicada ao **RE/MAX OPERATION**. Quando possível, o design system **valida e impede** estes erros no próprio componente (ver coluna "Validação").

---

## 5.1 Logo de operação + nome

| ❌ NÃO FAZER | Por quê | Validação no componente |
|---|---|---|
| Usar **®** no nome da operação | O `®` só pertence ao logotipo institucional puro RE/MAX | `LogoLockup` **nunca** renderiza `®` no lockup de operação |
| **Substituir** o logotipo RE/MAX pelo **globo** dentro do nome da operação | O nome deve travar no **logotipo**, não no balão | `LogoLockup` sempre usa o logotipo textual; globo é elemento separado e opcional |
| **Aproximar** o nome do logo sem respeitar as proporções | Quebra o travamento de marca | gap fixo = haste do "M" (`--rmx-logo-gap-m-stem`) |
| **Sobrepor** elementos gráficos sobre o logo e/ou o nome | Compromete legibilidade e integridade | clear space; nada renderizado por cima |
| Nome da operação **menor que 50%** do tamanho | Proporção mínima do manual | `placement="below"` trava em exatamente 50%; valores menores são rejeitados |
| Nome da operação **maior que 100%** do tamanho | Proporção máxima do manual | `placement="beside"` trava em exatamente 100%; valores maiores são rejeitados |
| Nome em **cor fora** de cinza `#414042` ou azul `#004E9B` | Apenas 2 cores são válidas | prop `color` aceita só `gray` \| `blue`; qualquer outro valor faz o componente avisar e usar o default |

---

## 5.2 Globo

| ❌ NÃO FAZER | Por quê |
|---|---|
| Alterar proporções, recolorir ou deformar o globo | O globo **não pode ser alterado** |
| Aplicar o globo em **P&B** ou versão **fotográfica** | Só existe como imagem gráfica **colorida** |
| Colocar o globo sobre fundo "sujo"/imagem | Deve ficar sobre **fundo neutro** |
| Sobrepor texto/imagens à frente, ao fundo ou ao redor | Não pode ser intervindo |
| Trocar por outra imagem de balão/foto | Não customizar nem substituir |

---

## 5.3 Cores e tipografia

| ❌ NÃO FAZER | Por quê |
|---|---|
| Usar cores **secundárias** no logo, na tipografia do logo ou no globo | Secundárias são só apoio (títulos/gráficos/fundos) |
| Usar tons de **decomposição do globo** como paleta de UI | Uso restrito ao globo |
| Trocar **Gotham** por outra fonte sem ser o fallback definido | Fallback oficial: `"Gotham", "Montserrat", Arial` |
| Texto vermelho `#DC1C2E` em **corpo pequeno** | Vermelho/branco passa AA mas só para **destaques/títulos** |

---

> Estes vetos estão reproduzidos visualmente na **galeria de usos incorretos** do [style guide](../styleguide/index.html).
