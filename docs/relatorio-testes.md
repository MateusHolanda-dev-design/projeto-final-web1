# CineMaranguape — Relatório de validação e testes

**Última atualização e data de todos os testes:** 13/12/2026

**Versão testada:** [0620742](https://github.com/MateusHolanda-dev-design/projeto-final-web1/commit/062074260371ad7e6350f66e4dbf03ca268ca229).

A página foi servida por HTTP local e aberta no Chromium 156.0.8078.79.

## Registro dos testes

| ID | RF | Procedimento | Esperado | Obtido nas duas janelas | Situação |
| --- | --- | --- | --- | --- | --- |
| T01 | RF01 | Abrir a página e ler todos os códigos na ordem das fileiras. | Cinco fileiras de oito códigos únicos. | A1 a E8 em ordem, com C5 e D3 ocupados. | Aprovado |
| T02 | RF06, RF07 | Tentar limpar e confirmar a seleção inicialmente vazia. | Ações desabilitadas, sem reserva. | Ambos os botões ficaram desabilitados. Resumo com “Nenhum”, 0 e R$ 0,00, sem mensagem de confirmação. | Aprovado |
| T03 | RF03 | Tentar clicar em C5 e D3. | Bloquear a seleção dos dois lugares. | Ambos continuaram desabilitados e a quantidade permaneceu em 0. | Aprovado |
| T04 | RF02, RF05 | Clicar em A1 e conferir o mapa e o total. | Selecionar um ingresso de R$ 20,00. | A1 selecionado, quantidade 1 e total de R$ 20,00. | Aprovado |
| T05 | RF02, RF04 | Clicar novamente em A1. | Desmarcar o lugar e esvaziar o resumo. | A1 saiu da seleção. Lista “Nenhum”, quantidade 0 e total de R$ 0,00. | Aprovado |
| T06 | RF04, RF05 | Selecionar E8, B4 e A1, nessa ordem. Depois retirar B4. | Mostrar os códigos em ordem e descontar um ingresso ao retirar B4. | A1, B4, E8: 3 ingressos, R$ 60,00. Depois, A1, E8: 2 ingressos, R$ 40,00. | Aprovado |
| T07 | RF06 | Com A1 e E8 marcados, clicar em “Limpar seleção”. | Liberar a seleção e zerar a cobrança. | O mapa voltou a ter 38 lugares disponíveis. Resumo zerado e ações desabilitadas. | Aprovado |
| T08 | RF02, RF04 | Dar um clique duplo em B2 inicialmente livre. | A segunda ativação desfaz a primeira. | Nenhuma seleção residual no mapa ou na lista. Quantidade 0 e total de R$ 0,00. | Aprovado |
| T09 | RF07 | Selecionar E8 e A1 e confirmar. | Ocupar ambos, informar os códigos e o valor e zerar o resumo. | “Reserva confirmada! Assentos: A1, E8. Total: R$ 40,00.” Os dois botões de assento ficaram desabilitados e o resumo foi zerado. | Aprovado |
| T10 | RF03, RF06, RF07 | Tentar selecionar A1 e E8 após T09. Selecionar A2 e limpar. | Bloquear os reservados e permitir uma nova escolha independente. | Os cliques nos reservados mantiveram o resumo vazio. A2 entrou sozinho, a mensagem anterior sumiu e, após a limpeza, havia quatro lugares ocupados. | Aprovado |
| T11 | RF04, RF05, RF07 | Recarregar a página, selecionar todos os lugares livres e confirmar. | Cobrar 38 × R$ 20,00 e encerrar com a sala lotada. | O resumo listou os 38 códigos e R$ 760,00. A confirmação informou R$ 760,00. Os 40 assentos ficaram ocupados e desabilitados, com a seleção zerada. | Aprovado |

## Problemas, correções e reexecução

Os 11 cenários passaram nas duas dimensões de janela, sem erros de execução JavaScript capturados. Nenhum cenário exigiu correção ou reteste após reparo.

## Conclusão

O ponto que exigiu mais atenção foi conferir a transição entre selecionar e reservar. Após a confirmação, a quantidade selecionada volta a zero, mas os lugares confirmados precisam continuar bloqueados. O teste seguinte tentou reutilizá-los e verificou essa diferença antes de iniciar outra seleção.
