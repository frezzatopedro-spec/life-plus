# Concorrentes: quem decide pela pessoa, e como deixa mudar

29/12/2026 · ciclo 1 · Pergunta: o que faria o Life+ tomar conta do pensar sem perder o controle manual?

**Como ler as fontes.** A rede desta sessão bloqueou a abertura de páginas. Tudo que vem de fora foi lido só no **resumo da busca**, sem abrir o original. Marcas: **[R]** visto no resumo da busca; **[C]** o resumo vem de blog de concorrente, com interesse comercial; **[N]** não confirmado; **[O]** opinião ou decisão de produto nossa.

## Conclusão

1. Os melhores apps decidem **uma coisa** muito bem: MacroFactor (calorias da semana), Fitbod (treino de hoje), Motion (agenda), YNAB (para onde vai o dinheiro). Nenhum dos pesquisados decide **o dia inteiro**.
2. As queixas mais fortes não são contra a automação em si. São contra decisão **sem explicação**, que **muda sozinha** ou **erra e insiste**; contra função básica que virou paga; e contra sincronização quebrada.
3. O que funciona: decidir em hora marcada, mostrar antes e depois, e tratar a mudança manual como **trava**. Um estudo mostra que poder mudar mesmo um pouco já faz as pessoas aceitarem mais um algoritmo imperfeito.
4. O Life+ tem na mesma base comida, treino, sono, dinheiro e tarefas, mas mostra números separados e deixa a ligação para a pessoa. Aí está a vantagem.
5. Prioridade: um motor simples de decisões (por quê, trocar, travar, desfazer), aplicado à lista "Para fazer hoje" e a uma revisão semanal.

## O que cada um decide, explica e deixa mudar

| App | Decide sozinho | Como explica e deixa mudar | Queixa mais citada |
|---|---|---|---|
| MacroFactor | Gasto real pelo peso e pela comida; calorias novas em revisão semanal [R] | Três modos: guiado, colaborativo, manual; dá para recusar a revisão [R] | Só pago [N] |
| MyFitnessPal | Meta fixa por fórmula; cardápio no plano mais caro [R][C] | Meta editável [N] | Leitor de código de barras virou pago, anúncios, preço [R][C] |
| Yazio | Meta por fórmula, jejum [R][C] | Editável [N] | Anúncios e assinatura [R][C] |
| Cronometer | Meta pelo objetivo de peso, sem ajuste adaptativo [R][C] | Alvos por nutriente [N] | Interface [R][C] |
| Fitbod | Exercícios, séries e cargas, pela recuperação de cada músculo [R] | Recomendar mais, menos ou excluir; recuperação pode ser corrigida à mão [R] | Carga sugerida muito errada (12 lb virou 20 lb), repetição, divisão que não segue o escolhido [R] |
| Hevy | Modo pago monta o programa e diz quando e quanto subir, por regras e não por IA [R] | Base é diário manual [R] | Não encontrei dados |
| Strong | Diário; não achei sugestão automática [N] | Tudo manual [N] | Não encontrei dados |
| JuggernautAI | Ajusta o treino do dia por um questionário de prontidão [R] | Baseado no esforço informado [R] | Faltam funções básicas; ter de escolher exercícios [R] |
| Organizze | Categoria automática, aviso de vencimento [R] | Limites definidos à mão por categoria [R] | Poucos dados; nota 8,6 no Reclame Aqui [R] |
| Mobills | Conexão bancária [R] | Manual | Saldo divergente, sincronização e suporte [R] |
| YNAB | Distribui o dinheiro pelas metas e prazos, começando pelo que estourou [R] | **Prévia editável** antes de aplicar [R] | Curva de aprendizado e preço [R] |
| Copilot, Monarch | Categoria e cobranças recorrentes [R] | Regras da pessoa | Copilot sem Android [R] |
| PocketGuard | Um número: quanto sobra depois de contas, metas e limites [R] | Fórmula própria, fechada [R] | Fórmula fechada (observação nossa) |
| Todoist | Sugere nova data para atrasadas (dado de 2016) [R] | Aceitar, editar ou recusar [R] | Sugestão pouco precisa, admitida pelo dono [R] |
| Sunsama | Avisa quando o dia passa da capacidade; atrasada vai para o dia seguinte [R] | Ritual guiado; a pessoa decide [R] | Preço [R][C] |
| Motion | Agenda inteira, refeita a cada mudança [R] | Pouca explicação | "Não sei por que ele escolheu isso"; remexe tudo [R][C] |
| Reclaim | Encaixa hábitos e tarefas por prioridade [R] | **Mover à mão trava**; dá para destravar [R] | Poucos dados |
| Notion | Quase nada; a pessoa monta [N] | Tudo | Montagem trabalhosa [N] |

## O que o app já faz (não propor de novo)

- `todoCard` (hábitos e tarefas de hoje), `daySum` (quatro cartões e avisos), `agendaHTML` (7 dias), `weekRev` (números da semana), `planAuto`/`planSwap` (cardápio com troca), `ideas` (o que comer agora), `buildWeekLocal`, `loadTip`, `learnCat`, IA com prévia e Confirmar/Descartar, `act()` com Desfazer.
- **Fraco:** `daySum` mostra o estado ("0 de 9 séries"), não a próxima ação. `weekRev` compara números e pinta de verde ou vermelho, mas não decide nada para a semana seguinte. Os motivos quase nunca aparecem. Não há como travar um valor nem calar uma sugestão recusada. As calorias não podem ser digitadas à mão.

## Propostas (da melhor para a pior)

### 1. "Para fazer hoje" vira o plano do dia, em ordem · M
- **Tira da cabeça:** "o que eu faço agora?"
- **Regra:** juntar no `todoCard` até **5 ações** abertas e recolher o resto em "Depois". Ordem por pontos: vencido hoje ou atrasado com custo (conta) 100; ação com horário nas próximas 2 h 80; treino planejado 60; tarefa importante 55; tarefa com data de hoje 50; refeição planejada na janela dela (café 5–10 h, almoço 11–14 h 30, jantar 18–22 h) 45; hábito 40; pesar-se no dia marcado 30. Empate: a mais curta primeiro. Ação de saúde nunca é "atrasada": some à meia-noite.
- **Exceções:** dados de exemplo e dia livre não geram ações. Nada de repetir o que `daySum` já mostra: o aviso sai de lá quando entra aqui.
- **Tela:** "Agora: treino de peito, 45 min. *Por quê: é o de terça e você dormiu 7 h.*" [Começar] [Trocar] [Hoje não]
- **À mão:** segurar e arrastar muda a ordem do dia; "Hoje não" tira só hoje; cada área pode sair da lista.
- **Dados:** `S.week`, `S.mp`, `S.hab`, `S.ht`, `pending()`, `allTasks()`. **Fonte:** padrão de Sunsama e Fitbod [R]; pesos [O].

### 2. Uma regra só para toda decisão automática · M (base das outras)
- **Regra:** cada decisão tem `valor sugerido`, `por quê` (uma frase, com os números usados), `valor da pessoa` e `trava`. Vale o valor da pessoa, se houver. Mudar à mão **trava**: a regra continua calculando, mas só avisa quando a diferença passar de 10%, no máximo 1 vez a cada 14 dias.
- Recusou **3 vezes seguidas** a mesma sugestão: ela cala por 30 dias. Exceto avisos de segurança (piso de calorias, dor, conta vencida).
- **Três níveis por área** (Alimentação, Treino, Dinheiro, Projetos): "Decidir por mim" (aplica e mostra Desfazer), "Me sugerir" (**padrão**), "Só eu". Mesmo no primeiro nível, nada que mexa em dinheiro, apague dado ou reduza calorias é aplicado sem confirmação.
- **Tela:** "Meta: 2.150 kcal · *calculada* [Mudar]"; depois de mudar: "2.300 kcal · *escolhida por você* [Voltar à sugerida: 2.150]".
- **Dados novos:** `S.dec` (lembrar dos quatro lugares: `blank`, `normalize`, `bodies`, `apply`). **Fonte:** modos do MacroFactor, trava do Reclaim, prévia do YNAB [R]; Dietvorst e outros, 2018 [R]; prazos [O].

### 3. Revisão da semana em 2 minutos, com uma decisão por área · M
- **Tira da cabeça:** planejar a semana.
- **Quando:** domingo a partir das 17 h; dia e hora mudáveis; fica disponível até quarta; se for ignorada, o plano antigo continua.
- **Passos (máx. 5):** calorias novas; treino da semana e cargas; cardápio e lista de compras; dinheiro livre até o próximo salário; 3 tarefas principais. Cada passo: "Era X, sugiro Y, porque Z" [Aceitar] [Mudar] [Manter]. No topo: "Aceitar tudo".
- **Limites:** no máximo **1 mudança por área por semana**; sem dados mínimos, diz "ainda não dá para sugerir" e o que falta.
- **Tela:** "Você treinou 3 de 4 e gastou R$ 90 a menos. Para esta semana, sugiro 3 mudanças."
- **Fonte:** revisão semanal do MacroFactor e ritual do Sunsama [R]. Mostrar em `weekRev`, sem tela nova.

### 4. Ligar as áreas (o que nenhum dos pesquisados faz junto) · P cada
| Regra | Condição exata | Sugestão na tela |
|---|---|---|
| Sono e treino | dormiu < 5 h, ou média < 6 h em 3 noites | "Noite curta. Faça o treino com 1 série a menos por exercício e sem ir ao limite." |
| Dia cheio e treino | ≥ 5 tarefas com data hoje ou prazo de projeto hoje | "Dia cheio: treino curto de 25 min, só os 3 primeiros exercícios." |
| Dinheiro e cardápio | mercado ≥ 80% do limite antes do dia 20 | "O mercado está em 80%. Troquei 3 jantares por receitas mais simples?" (precisa de custo 1–3 por receita) |
| Custo do que não se usa | mensalidade de academia e < 4 treinos feitos em 30 dias | "A academia saiu a R$ 60 por treino. Quer marcar 2 dias fixos ou rever o plano?" |
| Cardápio e agenda | jantar planejado e tarefa ou treino depois das 19 h | "Hoje termina tarde: receita de até 20 min no lugar da de 50." |
- **À mão:** cada regra liga e desliga; é sempre sugestão. **Limite:** só 1 cruzamento por dia. Não atribuir causa ("você gastou porque dormiu mal"). **Fonte:** [O]; não achei app que cruze essas cinco áreas, mas a busca não cobriu todos [N].

### 5. Capacidade do dia · P
- **Regra:** cada tarefa vale 30 min se não tiver tempo; soma com treino e foco. Capacidade padrão: 3 h de tarefas em dia útil. Passou: propor mover as de menor importância e sem prazo hoje para o primeiro dia livre, no máximo 3 por vez.
- **Tela:** "Hoje tem 5 h de tarefas para 3 h livres. Passar 2 para quinta?" [Passar] [Escolher] [Deixar]
- Tarefa adiada **3 vezes**: "Dividir, marcar um dia ou apagar?". **Fonte:** Sunsama [R]; valores [O].

### 6. Começar sem configurar · P
- Depois das 3 telas atuais, o Início já abre com o dia montado: metas, treino, cardápio de amanhã, limite do dia. Tudo com "por quê" e "Mudar". Perguntar o resto só quando o dado for necessário (uma pergunta por dia, no máximo). **Fonte:** queixas de curva de aprendizado do YNAB [R].

## Não fazer

- **Refazer o dia inteiro sozinho** a cada mudança: é a queixa central do Motion. Mudar só o item atingido.
- **Nota única de saúde ou de vida**: esconde o motivo e não diz o que fazer.
- **Punir falha** (sequência zerada em destaque, vermelho em comida): risco para quem tem relação difícil com comida.
- **Prometer aviso com o app fechado sem servidor.** Web Push precisa de um servidor [R]; o caminho grátis já existe: alarmes na agenda (.ics).
- **IA obrigatória para o plano do dia.** O programa do Hevy também usa regras, não IA [R].

## O que não consegui confirmar

Reclamações atuais de Hevy, Strong, Todoist e Notion; notas na Play Store em português; regra de piso de calorias do MacroFactor; preços exatos. As contagens de queixas vêm de blogs com interesse no assunto.

## Fontes (busca em 29/12/2026; páginas não abertas)

- MacroFactor: https://macrofactor.com/expenditure-v3/ · https://help.macrofactorapp.com/en/articles/247-introduction-to-check-ins-and-coaching-modules
- MyFitnessPal: https://unstar.app/blog/is-myfitnesspal-premium-worth-it-paywall-app-reviews-2026
- Yazio e Cronometer: https://nutrola.app/pt/blog/we-analyzed-50000-calorie-tracker-reviews-what-users-actually-complain-about-2026 (concorrente)
- Fitbod: https://help.fitbod.me/hc/en-us/articles/360004429814-How-Fitbod-Creates-Your-Workout · https://justuseapp.com/en/app/1041517543/fitbod-workout-fitness-plans/reviews
- Hevy: https://help.hevyapp.com/hc/en-us/articles/38385724273047-Hevy-Trainer-Explained-How-It-Builds-Your-Workout-Program · JuggernautAI: https://justuseapp.com/en/app/1515756471/juggernautai/reviews
- Mobills: https://www.reclameaqui.com.br/mobills-educacao-financeira/divergencia-de-saldo-no-aplicativo-mobills-e-falhas-no-suporte_8ec0Z9Jb38txg9Me/ · Organizze: https://www.reclameaqui.com.br/empresa/organizze/
- YNAB: https://support.ynab.com/en_us/auto-assign-a-guide-r1gBNbBJo · PocketGuard: https://www.thepennyhoarder.com/budgeting/pocketguard-review/ · Copilot e Monarch: https://www.fincomparelab.com/comparisons/monarch-vs-copilot/
- Motion: https://www.morgen.so/blog-posts/12-motion-app-alternatives (concorrente) · Reclaim: https://help.reclaim.ai/en/articles/6207587-how-reclaim-manages-your-schedule-automatically
- Sunsama: https://help.sunsama.com/docs/faq · Todoist: https://techcrunch.com/2016/11/16/todoist-uses-machine-learning-to-predict-your-task-due-dates/
- Aceitar algoritmo que se pode mudar (Management Science, 2018): https://repository.upenn.edu/marketing_papers/389 · Web Push no iPhone: https://webkit.org/?p=13878
