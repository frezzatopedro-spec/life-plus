# Quadro da equipe

Atualizado pelo coordenador ao fim de cada ciclo. Item feito sai daqui e vira uma linha no registro do fim do `index.html`.

## Ciclo 2 (começou em 29/12/2026)

- **Programador, primeiro:** valores que voltaram ao antigo (saldo, meta, limite) à vista, com um toque para usar o da cópia; troca de pessoa com duas abas; texto do cartão de recuperar.
- **Revisor:** áreas nunca auditadas: IA, importar extratos e Open Finance, receitas de vídeos.
- **Pesquisador:** hábitos e produtividade, para o plano do dia (a novidade do ciclo).

**Mudança de plano (relato do dono):** Open Finance e saldo errados passam à frente do plano do dia. Causas provadas: conta sem movimento recente não atualiza o saldo; duas contas do mesmo banco viram uma; resgate conta duas vezes; ausência de mais de 10 dias perde lançamentos; lançamento editado volta duplicado; dois aparelhos duplicam conta renomeada; um banco com erro derruba todos.

**Achados da auditoria de IA, importação e receitas (fila):**

| Prioridade | Defeito |
|---|---|
| P1 | CSV: coluna D/C ignorada (gasto vira entrada); "R$ 1.000" vira 1; linhas somem sem aviso ("Totalpass", IOF, data mês/dia, acima de 3.000); extrato antigo troca o saldo novo |
| P1 | IA diz "registrei" quando a ação falhou ou veio cortada |
| P1 | Receita de vídeo troca o ingrediente (leite condensado vira leite), erra gramas, porções e preparo; editar pode gravar por cima de outra |
| P1 | Adiar tarefa que repete muda a série para sempre |
| P2 | Alérgeno sem aviso na revisão da receita e na resposta da IA |
| P2 | A pessoa não sabe que saldos, renda, peso e idade vão junto na pergunta à IA |
| P2 | IA mexe em item de nome parecido; proposta antiga vale para o dia errado; datas impossíveis aceitas; gasto à mão e importado conta duas vezes; fatura CSV com sinal trocado |
| P3 | Link `javascript:` em receita restaurada; vídeos presos "na fila"; X da resposta apaga a conversa; rótulo da senha do PDF |

## Ciclo 1 (29/12/2026): publicado na versão 2026.12.29-2

Registro 201 a 204 do `index.html`: conta e perda de dados; saúde e dinheiro; aparência e restrições alimentares.

### Defeitos conhecidos que ficaram

| Prioridade | Defeito |
|---|---|
| P2, primeiro da fila | Quem reabriu a versão antiga recupera registros, mas saldo, valor guardado em meta, água do dia, limite e peso do perfil ficam no valor velho. Mostrar "aqui R$ X, na cópia R$ Y" com botão para usar o da cópia, em Ajustes. A cópia continua no aparelho |
| P2 | `troca()`: duas abas trocando de pessoa ao mesmo tempo, com sessão vencida, podem misturar o que não subiu. Travar com `navigator.locks` e reconferir `velha()` |
| P2 | Sair na versão nova com aba da versão antiga aberta, e outra pessoa entrando: a aba antiga envia dados da primeira |
| P2 | Dois aparelhos sem internet: renomear a conta num e gastar no outro duplica a conta; "Guardei" nos dois soma só um; pagar num e mudar o valor no outro perde a marca de pago. Caminho: id fixo por conta, meta e lançamento, e somar diferenças de saldo |
| P2 | Mudar a data de uma compra depois de digitar o saldo pode descontar de novo |
| P2 | Cardápio vegano com pouca proteína: faltam receitas |
| P3 | O cartão de recuperar diz "podem ser de outra pessoa" mesmo quando são da própria, se a sessão tinha vencido |
| P3 | Compra levada a mais de 70 dias sai da dívida do cartão sem explicação |
| P3 | Meta perto de 5.000 kcal não fecha com o cardápio |
| P3 | Tarefa comprida cortada no campo de uma linha em 320 px |
| P3 | Depois de Sair e entrar numa aba, a outra mostra "só neste aparelho" até reabrir |

Nunca testado: Firebase de produção com login real, Safari e iPhone, leitor de tela, resposta real da IA, Open Finance e Open Food Facts de verdade.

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

1. **Publicar** cada ciclo (levar para a `main`). O ciclo 1 foi autorizado e publicado em 29/12/2026.
2. **Perguntar sobre gravidez, rim, diabetes ou transtorno alimentar** para ajustar a meta. É dado sensível, que iria para a conta. Recomendação: por enquanto só um aviso fixo, sem guardar nada.
3. **IA grava na hora conta fixa, parcelas e valores muito altos** (a regra atual só pede confirmação para planejamento). Recomendação: pedir confirmação nesses casos e em tudo que vier de arquivo anexado.
4. **Plano do dia:** hábitos que não couberem ficam em "Depois". Recomendação: "Depois" aberto por padrão no começo.

## Pendências da pesquisa

A rede bloqueou a abertura de páginas no ciclo 1: as fontes foram lidas pelo resumo da busca. Conferir os originais antes de programar gasto aprendido, dupla progressão e regras de juros. O piso de 1.200 e 1.500 kcal foi conferido em separado (diretriz AHA/ACC/TOS 2013, PMC5819889).

## Cobertura

| Área | Última auditoria | Tema de pesquisa | Última pesquisa |
|---|---|---|---|
| Dados, sincronização e segurança | ciclo 1 | Concorrentes e "pensar pela pessoa" | ciclo 1 |
| Dinheiro | ciclo 1 | Finanças pessoais no Brasil | ciclo 1 |
| Alimentação, água, sono e peso | ciclo 1 | Nutrição e dietas | ciclo 1 |
| Treino e exercícios | ciclo 1 | Treino, esporte e recuperação | ciclo 1 |
| Início, projetos, hábitos e widgets | ciclo 1 | Hábitos e produtividade | ciclo 2 |
| IA (conversas e ações) | ciclo 2 | Custo zero e privacidade da IA | nunca |
| Importar extratos e Open Finance | ciclo 2 | Desenvolvimento de apps e desempenho | nunca |
| Receitas de vídeos | ciclo 2 | Acessibilidade e inclusão | nunca |
