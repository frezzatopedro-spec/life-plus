# Quadro da equipe

Atualizado pelo coordenador ao fim de cada ciclo. Item feito sai daqui e vira uma linha no registro do fim do `index.html`.

## Ciclo 6 (começou em 31/12/2026): alimentação e o que falta na conta

| Lote | Item | Situação |
|---|---|---|
| 1 | **Prioridade do dono, vem do 0c:** reforços na troca de conta; voltar às anotações guardadas em `@local` sem entrar na conta; Open Finance desligado que volta por aparelho desatualizado; cotas do Firestore; entrar na conta com internet lenta sem perder anotação; Desfazer com dois aparelhos | feito, 2027.01.01-2 |
| 2 | Abrir com a rede muda e "Atualizar o app" sem perder a cópia (V2 do ciclo 5); versão só dela | feito, 2026.12.31-3 |
| 3 | Velocidade (V1 e V3 do ciclo 5) e dois reforços contra cópia adulterada | feito, 2027.01.01-2 |
| Auditoria | Alimentação, água, sono e peso (última: ciclo 1) | feita: 2 P1, 6 P2, 3 P3 |
| 4 | Alimentação: Desfazer só desfaz o que a pessoa desfez; chegou na meta de peso oferece manter; médias sem o dia de hoje; elogio só perto da meta; refeição pronta e alimento criado não se perdem; ritmo de peso com 3 semanas; "Comi" volta ao apagar; peso digitado errado pergunta; madrugada; um limite só para "dentro da meta" | feito, 2027.01.01-2 |
| Pesquisa | Gasto calórico aprendido com o peso e a comida (`pesquisa/2026-12-31-gasto-aprendido.md`) | regra pronta; não programar antes de ler no original Hall e Chow 2011 e Sanghvi 2015 (a rede bloqueou), e só depois do lote 4 |
| 5 | **Pedido do dono (31/12):** visual mais bonito, com pesquisa de design; rever o lugar dos calendários (a regra "logo abaixo da IA" deixou de valer); refazer o visual dos blocos e dividi-los melhor; menos texto, com balões e outros meios; contraste bom em tudo; gradiente da cor da área onde for interessante | rumo B, "Destaque vivo" (`pesquisa/2026-12-31-visual.md`). Calendários: Alimentação no alto (data e faixa da semana); Treino em "Sua semana", no lugar da lista; Overview depois das contas; Planejar em "Contas a pagar" (faixa de 7 dias); Projetos só na aba Agenda; o mês abre numa folha ao tocar na data. Todas as páginas prontas; notas do avaliador subiram em quase todas e os 12 acertos dele entraram. Em revisão das funções; depois, bateria e publicação de tudo junto |
| 6 | Voltar em celular lento sobe uma página por toque | feito, 2027.01.01-2 |
| 7 | Saldo certo quando dois aparelhos anotam na mesma conta ao mesmo tempo | em programação |
| 8 | Dado salvo estranho não quebra a abertura; cópia conferida antes de trocar; código sem uso | em programação |
| Fila | "Não enviar meus valores" também esconde a meta de calorias e vale em "Copiar resumo"; sem transação (só em claude.ai), "Apagar tudo" junto com edição em outro aparelho pode falhar: ler de novo depois de gravar; água anotada em dois aparelhos sem internet: somar as diferenças | |
| Fila, atualização do app | "Atualizar agora" não recarrega por cima do que a pessoa digita: mostrar "Versão nova pronta" com "Abrir"; avisos certos com memória cheia e cópia apagada; esconder "Atualizando…" se o dono mudou; `ehApp` com `trimEnd()` e `versao.js` recusando fim errado; no `activate`, apagar só caches mais antigos que o próprio | |
| Fila, banco | Compra feita depois das 21h (Brasília) pode vir do banco com a data do dia seguinte: conferir se o app espera até o outro dia e se o dia mostrado fica certo | |

## Ciclo 5 (começou em 30/12/2026): treino

| Lote | Item | Situação |
|---|---|---|
| A | IA pede confirmação para conta fixa, parcelas, valor alto e tudo que vier de arquivo; restos do dinheiro do ciclo 4 | feito, 2026.12.30-4 |
| B | Treino perdido: fazer hoje, outro dia ou pular; volta depois de parada | feito e aprovado; publicado na 2026.12.31-2 |
| C | Carga por dupla progressão, com toque de esforço | feito e aprovado; publicado na 2026.12.31-2 |
| 0c | Depois desta versão: reforços na troca de conta; botão para voltar às anotações guardadas em `@local` sem entrar na conta; Open Finance desligado que volta por aparelho desatualizado; cotas do Firestore | fila, primeiro |
| 0b | **Pedido do dono:** a ligação do Open Finance fica só no aparelho, nunca na conta; "Esqueci a senha" por e-mail. Não cifrar a conta inteira (impediria recuperar pela senha nova) | feito, 2026.12.30-2 |
| 0a | **Prioridade do dono:** abrir conta nova em outro aparelho pelo "Convidar amigos" | feito, 2026.12.30-2 |
| 0 | **Prioridade do dono:** segurança dos dados, bases que não se misturam, múltiplos usuários | em auditoria; condição para publicar |
| Auditoria | Treino e exercícios (última: ciclo 1) | feita: 4 P1, em correção |
| D | Segurança dos dados de cada usuário, velocidade e qualidade do código (papel novo: `revisor-codigo`) | em andamento |
| E1 | Tutorial de primeiro acesso: funções, conexões (IA e Open Finance) e instalar na tela inicial (pedido do dono) | feito, 2026.12.30-4 |
| E2 | Guias da IA e do Open Finance com um passo por tela, sem perder o que foi colado | feito, 2026.12.31-1 |
| V1 | Velocidade: Extrato com conta cheia abre em 2,9 s (meta 0,1 s); um só formatador de moeda e desenho adiado levam a 0,4 s | depois da publicação da segurança |
| V2 | Velocidade: com a rede muda, `sw.js` deve abrir a cópia guardada em 2,5 s (hoje espera sem limite); criar teste do `sw.js` antes | idem |
| V3 | Velocidade: `evOn` guardado por `render()`; `marcaT`; `dePartes` (sincronização, com cuidado) | idem; comparar 15 falhas de teste da cópia experimental com o original antes |
| V4 | Código sem uso: `recArt`, `bandF`, `spark`, `exLabel`, `pjAI`, `aiCard`, `parseOFX`, `mealTxt`, `aiFocus`; três `hsh` | idem |
| F | Posição dos blocos e botões de cada página (pedido do dono): regra Fazer, Ver, Mais; `pesquisa/2026-12-30-posicao.md` | feito e aprovado; publicado na 2026.12.31-2. Fica: mudar a ordem à mão |
| G | **Pedido do dono:** separar os gastos por categoria sozinho, o melhor possível; categorias próprias; ajudar a pessoa a identificar gastos do extrato que ela não reconhece, e aprender com a resposta | lotes 1 a 6 e 8 aprovados (`pesquisa/2026-12-30-categorias.md`); publicados na 2026.12.31-2. Ficam 7 (dados do banco) e 9 (IA opcional) |
| E3 | Ação principal à vista na Alimentação; sugestão pronta funciona sem IA; menu e Ajustes mais curtos | fila |

## Ciclo 4 (30/12/2026): publicado na versão 2026.12.30-1

Tema: dinheiro.

Registro 213 a 216: gasto anotado e vindo do banco, contas e entradas na virada do mês, "Pode gastar hoje", tofu e cardápio vegano.

### O que ficou para o próximo

| Prioridade | Item |
|---|---|
| P2 | Compra das 21h às 23h59 pelo Open Finance pode cair no dia seguinte (a data vem em UTC): conferir numa resposta real do banco antes de mexer |
| P2 | Conta de valor variável (luz) paga e vinda do banco com outro valor segue como atrasada por um mês: perguntar se é a mesma |
| P2 | "Sobram neste mês" soma o salário previsto e o que caiu antes da data, até a pessoa responder; salário de janeiro recebido em dezembro conta em dezembro |
| P2 | "Pagamento recebido" no cartão até 10 dias antes do vencimento abate sempre a fatura nova (`pgFat`): fatura anterior paga com muito atraso faz o "Pode gastar" subir |
| P3 | Meta sem entrada fixa: o número cai no dia 1º quando entra a parte do mês; "cartão consignado" à mão é lido como empréstimo (há aviso em "Ver a conta") |
| P2 | Parcela lançada na própria dívida deixa de contar quando a dívida é desmarcada em "Ver a conta" (`noCart` em `pending`) |
| P2 | Dois anotados sem id do banco em comum, editados em aparelhos sem internet, ficam repetidos sem aviso |
| P3 | Conta paga não deixa rastro no gráfico de saldo no dia do pagamento; fatura em dólar lida como real; plano do dia ocupa quase duas telas em 320 px; tremoço para vegano sem soja (ver alergia cruzada) |

## Ciclo 3 (29/12/2026): publicado na versão 2026.12.29-4

Registro 207 a 212: modo escuro, botão voltar, importar arquivos, IA, receitas de vídeo e restrições, plano do dia.

### Defeitos conhecidos que ficaram

| Prioridade | Defeito |
|---|---|
| P2 | Medidas caseiras não conferidas no original do IBGE (rede bloqueada); outras fontes divergem na xícara e na colher, ver pesquisa de 30/12 |
| P2 | Adiar num aparelho sem internet e concluir no outro deixa a tarefa duas vezes (já era assim) |
| P3 | Concluir pela IA tarefa que repete não conta no resumo da semana |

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
| P3 | Compra levada a mais de 70 dias sai da dívida do cartão sem explicação |
| P3 | Meta perto de 5.000 kcal não fecha com o cardápio |
| P3 | Tarefa comprida cortada no campo de uma linha em 320 px |
| P3 | Depois de Sair e entrar numa aba, a outra mostra "só neste aparelho" até reabrir |

Nunca testado: Firebase de produção com login real, Safari e iPhone, leitor de tela, resposta real da IA e Open Food Facts de verdade.

## Próximos ciclos, em ordem

| Item | O que tira da cabeça da pessoa | Regra em | Esforço |
|---|---|---|---|
| Regra única de sugestão: valor, porquê, aceitar, mudar, travar; três recusas calam por 30 dias | Saber por que o app mudou algo | concorrentes | M |
| Contas de uma vez por ano (IPVA, IPTU, matrícula) | Quanto separar por mês | financas | M |
| Treino perdido: fazer hoje ou remanejar | O que fazer depois de faltar | saude 4 | M |
| Carga por dupla progressão, com toque de esforço | Quando subir o peso | saude 3 | M |
| Gasto calórico aprendido com o peso e a comida | Se a meta está certa | saude 2 | M |
| Limites por categoria e valor a guardar pelo histórico | Montar orçamento | financas | P |
| Para onde vai o próximo real (atraso, colchão, dívida, reserva, metas) | Prioridade do dinheiro | financas | M |
| Primeira configuração mais curta, com passo guardado e sem dados de outra pessoa | Responder 21 campos | auditoria | M |
| Revisão semanal com uma decisão por área | Rever a vida toda | concorrentes | M |

## Suspeitas verificadas no ciclo 4

- Idade é número fixo e não aumenta com os anos: **confirmado** (P3; 77 kcal a mais em 10 anos). Guardar o ano de nascimento.
- Fator de atividade e "Outras atividades": **não é defeito**; as atividades não entram na meta.

## Decisões do dono

1. **Publicar** cada ciclo (levar para a `main`). Os ciclos 1 a 4 foram publicados. Em 30/12/2026, ao ser perguntado se podia publicar o ciclo 4, o dono respondeu: "Só faça os ciclos um seguido do outro sem me perguntar nada".
2. **Perguntar sobre gravidez, rim, diabetes ou transtorno alimentar** para ajustar a meta. É dado sensível, que iria para a conta. Recomendação: por enquanto só um aviso fixo, sem guardar nada.
3. **IA e confirmação:** sem resposta do dono em três pedidos; depois do "sem me perguntar nada", vale a recomendação, que segue a regra "a IA propõe e a pessoa confirma": conta fixa, parcelas, valor alto e tudo que vier de arquivo pedem confirmação. Entra no ciclo 5.
4. **Plano do dia:** hábitos que não couberem ficam em "Depois". Recomendação: "Depois" aberto por padrão no começo.

## Pendências da pesquisa

A rede bloqueou a abertura de páginas no ciclo 1: as fontes foram lidas pelo resumo da busca. Conferir os originais antes de programar gasto aprendido, dupla progressão e regras de juros. O piso de 1.200 e 1.500 kcal foi conferido em separado (diretriz AHA/ACC/TOS 2013, PMC5819889).

## Cobertura

| Área | Última auditoria | Tema de pesquisa | Última pesquisa |
|---|---|---|---|
| Dados, sincronização e segurança | ciclo 1 | Concorrentes e "pensar pela pessoa" | ciclo 1 |
| Dinheiro | ciclo 4 | Finanças pessoais no Brasil | ciclo 4 |
| Alimentação, água, sono e peso | ciclo 1 (cardápio vegano: 4) | Nutrição e dietas | ciclo 1 (tofu: 4) |
| Treino e exercícios | ciclo 1 | Treino, esporte e recuperação | ciclo 1 |
| Início, projetos, hábitos e widgets | ciclo 1 | Hábitos e produtividade | ciclo 2 |
| IA (conversas e ações) | ciclo 2 | Custo zero e privacidade da IA | nunca |
| Importar extratos e Open Finance | ciclo 2 | Desenvolvimento de apps e desempenho | nunca |
| Receitas de vídeos | ciclo 2 | Acessibilidade e inclusão | nunca |
| Segurança entre usuários, velocidade e qualidade do código | ciclo 5 | | |
| Pessoa nova: primeira abertura, ensino e conexões | ciclo 5 | | |
