# Quadro da equipe

Atualizado pelo coordenador ao fim de cada ciclo. Item feito sai daqui e vira uma linha no registro do fim do `index.html`.

## Ciclo 3 (29/12/2026): publicado na versão 2026.12.29-4

Registro 207 a 212: modo escuro, botão voltar, importar arquivos, IA, receitas de vídeo e restrições, plano do dia.

### O que ficou para o próximo

| Prioridade | Item |
|---|---|
| P2 | Gasto avulso anotado à mão e já pago, com nome diferente do que o banco manda, conta duas vezes: levar o "Você já anotou?" para o Open Finance |
| P2 | Lançamento já casado que muda de nome ou dia no banco entra de novo: guardar o id do banco num campo próprio do anotado (não em `ik`), com `normalize()` e `delEv` |
| P2 | Tofu com 13 g de proteína por 100 g sem fonte (a TACO do app diz 6,6 g): com 8 g o cardápio vegano cai para perto de 75% da meta. Achar a fonte ou baixar o valor |
| P2 | Conferir no original as medidas caseiras (IBGE) |
| P2 | Adiar tarefa que repete enquanto o outro aparelho está na versão anterior desloca a série um dia: a gravação da antiga apaga `sd` |
| P2 | Adiar num aparelho sem internet e concluir no outro deixa a tarefa duas vezes (já era assim) |
| P3 | Plano do dia ocupa quase duas telas em 320 px: avaliar "Depois" fechado, dois botões no pé em vez de quatro, e tirar motivos óbvios. O contador não inclui a vaga do momento |
| P3 | Concluir pela IA tarefa que repete não conta no resumo da semana; "carboidrato" quebra no quadro de nutrientes; estorno "-100,00 D" em arquivo de positivos; repetido que a pessoa renomeou não é oferecido |

## Ciclo 2 (29/12/2026): publicado na versão 2026.12.29-3

O dono confirmou em 29/12/2026 que o Open Finance está funcionando com bancos reais.

Registro 205 e 206: Open Finance e saldo; valores que voltaram ao antigo; troca de pessoa com duas abas; gravação sem parar das chaves.

**Limites que ficaram:** com PARTIAL_SUCCESS permanente e lista de investimentos vazia, o valor antigo continua no total (aviso só em Conferir; dá para zerar se `statusDetail.investments.isUpdated`); aparelho na versão anterior buscando no banco cria repetidos; apagado antes desta versão volta uma vez; desfazer junção automática vale só naquele aparelho; saldo à mão mudado em dois aparelhos sem internet vale um dos dois.

## Ciclo 1 (29/12/2026): publicado na versão 2026.12.29-2

Registro 201 a 204 do `index.html`: conta e perda de dados; saúde e dinheiro; aparência e restrições alimentares.

### Defeitos conhecidos que ficaram

| Prioridade | Defeito |
|---|---|
| P2 | Sair na versão nova com aba da versão antiga aberta, e outra pessoa entrando: a aba antiga envia dados da primeira |
| P2 | Dois aparelhos sem internet: renomear a conta num e gastar no outro duplica a conta; "Guardei" nos dois soma só um; pagar num e mudar o valor no outro perde a marca de pago. Caminho: id fixo por conta, meta e lançamento, e somar diferenças de saldo |
| P2 | Mudar a data de uma compra depois de digitar o saldo pode descontar de novo |
| P3 | Compra levada a mais de 70 dias sai da dívida do cartão sem explicação |
| P3 | Meta perto de 5.000 kcal não fecha com o cardápio |
| P3 | Tarefa comprida cortada no campo de uma linha em 320 px |
| P3 | Depois de Sair e entrar numa aba, a outra mostra "só neste aparelho" até reabrir |

Nunca testado: Firebase de produção com login real, Safari e iPhone, leitor de tela, resposta real da IA e Open Food Facts de verdade.

## Próximos ciclos, em ordem

| Item | O que tira da cabeça da pessoa | Regra em | Esforço |
|---|---|---|---|
| Regra única de sugestão: valor, porquê, aceitar, mudar, travar; três recusas calam por 30 dias | Saber por que o app mudou algo | concorrentes | M |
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
- Fator de atividade e "Outras atividades" podem contar o exercício duas vezes.
- Conta fixa atrasada do mês anterior some para quem começou há pouco.
- Em 31/12, "A receber" não mostra o salário de 01/01.

## Decisões do dono

1. **Publicar** cada ciclo (levar para a `main`). Os ciclos 1, 2 e 3 foram autorizados e publicados em 29/12/2026.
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
