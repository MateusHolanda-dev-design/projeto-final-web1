# Documento de Requisitos Iniciais (DRI)

## 1. Identificação

* **Nome da aplicação:** CineMaranguape
* **Contexto escolhido:** Simulação de seleção e reserva de assentos em uma sala de cinema
* **Data de criação:** 04/12/2026
* **Data da última atualização:** 13/12/2026

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
| :--- | :--- | :--- |
| Mateus Holanda Matos | [MateusHolanda-dev-design](https://github.com/MateusHolanda-dev-design) | Planejamento e integração, Estilização CSS com Flexbox (`style.css`) e documentação (`DRI.md`, `planejamento-js.md`) |
| Sócrates Costa Marques dos Santos | [socratesmarques](https://github.com/socratesmarques) | estrutura HTML (`index.html`), lógica em JavaScript (`script.js`) e relatório de testes (`relatorio-testes.md`) |

## 2. Descrição da aplicação

A aplicação tem como finalidade simular o processo de visualização, escolha e reserva de poltronas em uma sala de cinema diretamente pelo navegador. O sistema é voltado para espectadores que desejam consultar a disponibilidade de lugares de uma sessão cinematográfica e selecionar os assentos desejados antes de confirmar a reserva.

Na interface, o usuário poderá visualizar a disposição das fileiras em relação à tela de exibição, identificar quais poltronas estão disponíveis, selecionadas ou já ocupadas, clicar nos lugares livres para marcá-los ou desmarcá-los, acompanhar em tempo real a quantidade de ingressos e o valor total da seleção, além de limpar a escolha atual ou confirmar a reserva.

## 3. Requisitos funcionais

| ID | Descrição |
| :--- | :--- |
| RF01 | Apresentar um mapa de lugares da sala de cinema identificados individualmente por fileira e número. |
| RF02 | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. |
| RF03 | Impedir a seleção de lugares que já estejam previamente ocupados. |
| RF04 | Exibir e atualizar dinamicamente a quantidade de assentos selecionados e a lista de seus códigos (ex: A1, B4). |
| RF05 | Calcular e exibir automaticamente o valor total da reserva com base na quantidade de assentos selecionados e no valor unitário do ingresso. |
| RF06 | Permitir desmarcar todos os assentos selecionados de uma só vez por meio de um botão "Limpar Seleção". |
| RF07 | Permitir concluir a reserva por meio de um botão "Confirmar Reserva", alterando os assentos selecionados para o estado ocupado e exibindo uma mensagem de confirmação. |

## 4. Requisitos técnicos

| ID | Tecnologia | Requisito |
| :--- | :--- | :--- |
| RT01 | HTML | Utilizar tags semânticas (`header`, `main`, `section`, `footer`) para estruturar e organizar a página. |
| RT02 | CSS | Utilizar Flexbox (`display: flex`) na construção e organização do mapa de lugares e fileiras. |
| RT03 | JavaScript | Implementar toda a lógica de funcionamento e interatividade em JavaScript puro, sem uso de frameworks ou bibliotecas externas. |

## 5. Decisões iniciais da equipe

| Questão | Decisão |
| :--- | :--- |
| Quantos lugares haverá no mapa? | 40 lugares no total, divididos em 5 fileiras (A a E) com 8 assentos em cada fileira. |
| Como serão identificados? | Por código alfanumérico exibido em cada assento, combinando a letra da fileira e o número da coluna (de A1 até E8). |
| Como serão organizados? | Em fileiras horizontais alinhadas e centralizadas abaixo da representação da tela do cinema, estruturadas com Flexbox. |
| Como o usuário identificará os estados dos lugares? | Por meio de cores distintas aplicadas a cada estado (disponível, selecionado e ocupado) acompanhadas de uma legenda visual explicativa na tela. |
| Quais informações serão apresentadas na página? | Nome do cinema, dados da sessão, representação da tela, mapa de poltronas, legenda de status, resumo da seleção (assentos escolhidos, quantidade e valor total), botões de ação e mensagens de retorno ao usuário. |
| Qual será o valor do ingresso na simulação? | Valor fixo unitário de R$ 20,00 por assento selecionado. |
| Como será o layout geral da página? | Layout em duas colunas (definido no wireframe): mapa de assentos e legenda à esquerda, e painel lateral com resumo da reserva, botões e mensagens à direita. |

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
| :--- | :--- | :--- |
| 04/12/2026 | Criação da versão inicial do DRI | Definição do escopo do cinema, requisitos iniciais e decisões de projeto da equipe. |
| 07/12/2026 | Definição do layout em duas colunas após elaboração do wireframe (`docs/wireframe.png`) | Alinhar o DRI à organização visual definida para a interface da aplicação. |
| 08/12/2026 | Implementação da estrutura semântica em HTML (`index.html`) e estilização responsiva com Flexbox (`style.css`) | Construir a interface da sala com 40 assentos (incluindo `C5` e `D3` ocupados) e o painel de resumo antes da etapa de JavaScript. |
| 09/12/2026 | Elaboração do planejamento lógico da aplicação (`docs/planejamento-js.md`) | Mapear elementos do DOM, eventos e funções antes da implementação do `script.js`. |
| 10/12/2026 | Implementação da lógica JavaScript (`script.js`) | Permitir a seleção e desmarcação de assentos, atualização do resumo, cálculo do valor total, limpeza da seleção e confirmação da reserva. |
| 13/12/2026 | Validação de RF01 a RF07 no Chromium e registro dos resultados no [relatório de testes](relatorio-testes.md). | Conferir o mapa, o resumo e a reserva em duas larguras de tela, inclusive com seleção vazia e lotação máxima. |
