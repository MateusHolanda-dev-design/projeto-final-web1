# Planejamento do JavaScript — CineMaranguape

**Data:** 09/12/2026  
**Arquivo alvo:** `script.js`  
**Objetivo:** Definir as variáveis de estado, os elementos do DOM, os eventos de interação e as funções responsáveis pela lógica de reserva de assentos sem recarregar a página.

---

## 1. Controle de Estado da Aplicação

Para gerenciar a seleção do usuário em memória durante a sessão, o script utilizará:

* **`VALOR_INGRESSO` (Constante):** `20` (representa o valor unitário de `R$ 20,00`).
* **`assentosSelecionados` (Array):** lista dinâmica que armazena os códigos dos assentos marcados no momento (exemplo: `["A3", "A4"]`). Inicia vazia (`[]`).

---

## 2. Mapeamento de Elementos do DOM

Elementos da interface (`index.html`) que serão manipulados via JavaScript:

| Elemento na Interface | Seletor / Referência | Finalidade no Script |
| :--- | :--- | :--- |
| Botões de assento (40 lugares) | `.assento` | Capturar cliques e alternar as classes `disponivel`, `selecionado` e `ocupado`. |
| Campo de assentos escolhidos | `#assentos-selecionados` *(ou `<dd>` correspondente)* | Exibir os códigos marcados separados por vírgula ou `"Nenhum"`. |
| Campo de quantidade | `#quantidade-assentos` *(ou `<dd>` correspondente)* | Exibir o total de assentos selecionados (`0` inicialmente). |
| Campo de valor total | `#valor-total` *(ou `<dd>` correspondente)* | Exibir o cálculo `quantidade * 20` formatado em reais (`R$ 0,00`). |
| Botão **Limpar seleção** | `.botao-secundario` | Desmarcar todos os assentos selecionados e resetar o resumo. |
| Botão **Confirmar reserva** | `.botao-primario` | Converter assentos selecionados em ocupados e exibir confirmação. |
| Caixa de feedback | `.mensagem-retorno` | Mostrar mensagens de confirmação ou aviso diretamente na página (sem `alert()`). |

---

## 3. Eventos e Fluxo de Interação

| Evento | Gatilho | Comportamento Esperado |
| :--- | :--- | :--- |
| **Carregamento inicial** | `DOMContentLoaded` | Garante o resumo zerado, mantém os botões de ação desabilitados (`disabled`) e registra os ouvintes de clique (`addEventListener`). |
| **Clique em assento** | Clique em `.assento` | 1. Se contiver a classe `ocupado` (como `C5` e `D3`), ignora a ação.<br>2. Se estiver `disponivel`, muda para `selecionado` e adiciona o código no array.<br>3. Se já estiver `selecionado`, volta para `disponivel` e remove o código do array.<br>4. Atualiza o painel de resumo. |
| **Clique em Limpar** | Clique em `.botao-secundario` | Remove a classe `selecionado` dos botões ativos, devolve `disponivel`, esvazia `assentosSelecionados`, limpa mensagens anteriores e zera o resumo. |
| **Clique em Confirmar** | Clique em `.botao-primario` | 1. Valida se existe ao menos 1 assento selecionado.<br>2. Troca a classe dos assentos escolhidos para `ocupado` e define `disabled = true`.<br>3. Exibe mensagem de sucesso em `.mensagem-retorno` com os lugares reservados e o valor total.<br>4. Esvazia `assentosSelecionados` e reinicia o painel de resumo. |

---

## 4. Estrutura das Funções Planejadas

1. **`inicializarSistema()`**: seleciona os elementos do DOM, configura o estado inicial dos botões e vincula os eventos de clique aos 40 assentos e aos botões de ação.
2. **`alternarAssento(assento)`**: verifica se o assento não está ocupado e alterna entre os estados `disponivel` e `selecionado`, atualizando o array `assentosSelecionados`.
3. **`atualizarResumo()`**: ordena os códigos selecionados em ordem alfabética, calcula o valor total, formata para o padrão brasileiro (`R$ XX,XX`), atualiza os textos do painel lateral e habilita/desabilita os botões **Limpar seleção** e **Confirmar reserva** conforme a quantidade for maior que zero.
4. **`limparSelecao()`**: restaura todos os assentos atualmente marcados para `disponivel`, limpa a lista e chama `atualizarResumo()`.
5. **`confirmarReserva()`**: bloqueia definitivamente na sessão os assentos confirmados (classe `ocupado` + atributo `disabled`), escreve o comprovante resumido na área `.mensagem-retorno` e limpa a seleção atual.

---

## 5. Requisitos Funcionais Cobertos

* **RF01 / RF02:** Seleção e desmarcação interativa de múltiplos assentos livres.
* **RF03:** Impedimento de seleção em assentos pré-ocupados (`C5`, `D3`) e recém-confirmados.
* **RF04:** Atualização em tempo real da lista de assentos, quantidade e valor total no resumo.
* **RF05:** Cálculo automático e exibição do valor total da reserva (`quantidade * 20`) formatado em reais.
* **RF06:** Desmarcação de todos os assentos selecionados de uma só vez pelo botão **"Limpar Seleção"** (`limparSelecao`).
* **RF07:** Conclusão da reserva ao clicar em **"Confirmar Reserva"**, convertendo os lugares selecionados para o estado `ocupado` (`disabled = true`) e exibindo a mensagem de confirmação na tela (`confirmarReserva`).
