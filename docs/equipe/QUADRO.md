# Quadro da equipe

Atualizado pelo coordenador ao fim de cada ciclo. Item feito sai daqui e vira uma linha no registro do fim do `index.html`.

## Ciclo 1 (29/12/2026)

**Lote 1, perda de dados (P0).** Conta que não salva listas aninhadas; edição sem internet perdida; dois aparelhos se apagando; Desfazer que apaga o que chegou de outro; histórico cortado em 120; limite de tamanho; cópia de antes do login; categoria própria sem `esc()`.

**Lote 2, contas e segurança (P1).** Trava da meta de calorias, proteína, água e peso; sugestão de carga; compra no cartão contada duas vezes; valor novo de conta fixa que reescreve o passado; "por dia" que esquece o guardado e os atrasos; duas contas iguais pagas juntas; projeção que repete mês incompleto; treino pronto sem costas, ombros ou posteriores e com equipamento que a pessoa não tem; "Começar com meus dados" que apaga registros reais.

**Lote 3, uso e aparência (P2 e P3).** Contraste da cruz; cortes em 320 px; rótulos dos blocos do projeto; marcar treino no futuro; exercício com mais de 8 séries; botão nas prévias de widget; cardápio automático sem IA de volta à tela.

## Próximos ciclos, em ordem

| Item | O que tira da cabeça da pessoa | Regra em | Esforço |
|---|---|---|---|
| Regra única de sugestão: valor, porquê, aceitar, mudar, travar; três recusas calam por 30 dias | Saber por que o app mudou algo | concorrentes | M |
| "Para fazer hoje" vira plano do dia, com até 5 ações em ordem | Por onde começar | concorrentes | M |
| "Pode gastar hoje", um número só no lugar de dois | Quanto dá para gastar | financas | M |
| Contas de uma vez por ano (IPVA, IPTU, matrícula) | Quanto separar por mês | financas | M |
| Treino perdido: fazer hoje ou remanejar | O que fazer depois de faltar | saude 4 | M |
| Carga por dupla progressão, com toque de esforço | Quando subir o peso | saude 3 | M |
| Gasto calórico aprendido com o peso e a comida | Se a meta está certa | saude 2 | M |
| Limites por categoria e valor a guardar pelo histórico | Montar orçamento | financas | P |
| Para onde vai o próximo real (atraso, colchão, dívida, reserva, metas) | Prioridade do dinheiro | financas | M |
| Primeira configuração mais curta, com passo guardado e sem dados de outra pessoa | Responder 21 campos | auditoria | M |
| Revisão semanal com uma decisão por área | Rever a vida toda | concorrentes | M |

## Suspeitas a verificar

- Idade é número fixo e não aumenta com os anos (guardar o ano de nascimento).
- `pAmt()` lê "R$ 1.000" como 1 em arquivos sem centavos.
- Fator de atividade e "Outras atividades" podem contar o exercício duas vezes.
- Conta fixa atrasada do mês anterior some para quem começou há pouco.
- Em 31/12, "A receber" não mostra o salário de 01/01.

## Decisões do dono

1. **Publicar** cada lote (levar para a `main`). Recomendação: o lote 1 o quanto antes.
2. **Perguntar sobre gravidez, rim, diabetes ou transtorno alimentar** para ajustar a meta. É dado sensível, que iria para a conta. Recomendação: por enquanto só um aviso fixo, sem guardar nada.

## Pendências da pesquisa

A rede bloqueou a abertura de páginas no ciclo 1: as fontes foram lidas pelo resumo da busca. Conferir os originais antes de programar gasto aprendido, dupla progressão e regras de juros. O piso de 1.200 e 1.500 kcal foi conferido em separado (diretriz AHA/ACC/TOS 2013, PMC5819889).

## Cobertura

| Área | Última auditoria | Tema de pesquisa | Última pesquisa |
|---|---|---|---|
| Dados, sincronização e segurança | ciclo 1 | Concorrentes e "pensar pela pessoa" | ciclo 1 |
| Dinheiro | ciclo 1 | Finanças pessoais no Brasil | ciclo 1 |
| Alimentação, água, sono e peso | ciclo 1 | Nutrição e dietas | ciclo 1 |
| Treino e exercícios | ciclo 1 | Treino, esporte e recuperação | ciclo 1 |
| Início, projetos, hábitos e widgets | ciclo 1 | Hábitos e produtividade | nunca |
| IA (conversas e ações) | nunca | Custo zero e privacidade da IA | nunca |
| Importar extratos e Open Finance | nunca | Desenvolvimento de apps e desempenho | nunca |
| Receitas de vídeos | nunca | Acessibilidade e inclusão | nunca |
