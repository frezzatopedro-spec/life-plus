# Gasto calórico aprendido com o peso e a comida

Data de acesso das fontes: 31/12/2026. A rede bloqueia PubMed, PMC e a ajuda dos concorrentes: **nenhuma fonte externa foi lida no original**, só no resumo da busca. **[D]** marca decisão nossa. Simulação e exemplos usam pessoas inventadas.

## Conclusão

1. Dá para fazer sem IA: **média do que comeu − mudança do peso × 7.700**, em 28 dias, misturada com a fórmula de hoje conforme a qualidade dos dados.
2. Mínimo: **8 pesagens e 15 dias completos** em 28 dias, com registro recente. Dia vazio ou pela metade fica fora da conta; nunca vale zero.
3. Só propõe quando **duas contas com 7 dias de diferença** apontam para o mesmo lado. Na simulação, isso cortou as propostas quase pela metade com erro parecido.
4. Passo por semana: **até −100 ou +150 kcal**, nunca abaixo do piso que `meta()` já usa. Nada muda sem a pessoa aceitar.
5. O número é o gasto **"pela comida que você anota"**. Se a pessoa esquece de anotar, ele sai baixo; por isso o app pede conferência antes de cortar.

**Muda em relação a `2026-12-29-saude.md`, item 2:** entra a confirmação de 7 dias; a diferença mínima sobe de 50 para 100; não é preciso ignorar os 7 primeiros dias da dieta (não melhorou na simulação).

## O que o app já faz e onde está fraco

- `gastoDia(g)`: Mifflin–St Jeor × atividade. Nunca aprende com `S.wt` nem com `S.food`.
- `meta(g)`: soma `aj` (−300, 0, +300) e segura no `piso` = maior entre TMB e 1.200 (mulher) ou 1.500 (homem); com IMC < 18,5, o piso é o gasto.
- `wtTrend()`: reta do peso em 56 dias com só 3 pesagens. Serve para a tela de meta de peso, não para calorias.
- `alvoCard()`: já avisa perda acima de 1% ou 1 kg por semana. Reaproveitar o texto.
- Falta: marca de dia completo; pergunta sobre gravidez, doença ou transtorno alimentar.
- **Cuidado ao programar:** o piso sai de `gasto / g.ativ`. Se o gasto aprendido entrar em `gastoDia()`, o piso muda junto e deixa de ser a TMB. Separar `gastoF(g)` (fórmula) de `gastoDia(g)` = fórmula + correção, e calcular o piso **sempre pela fórmula**. Com IMC < 18,5, o piso é o maior dos dois gastos.

## Regra pronta (esforço M)

### 1. Janela e dados
- Janela: de hoje−28 até hoje. A pesagem de hoje entra; a comida de hoje não. São 28 dias de comida.
- Ignorar itens de exemplo (`ex`) e dados de demonstração.
- **Dia completo [D]:** 2 refeições diferentes ou mais **e** calorias entre 50% e 250% do gasto da fórmula. A pessoa pode marcar "Foi só isso" (entra) ou "Não usar este dia" (sai), e a marca dela vale mais que a regra.
- **Dia vazio ou incompleto:** fora da conta, sem estimar.
- **Pesagem estranha [D]:** se houver 3 ou mais pesagens a até 7 dias e ela estiver a mais de 3% da mediana delas, sai da conta. Nunca apagar.

### 2. Mínimo para calcular (todos)
| Item | Mínimo |
|---|---|
| Pesagens válidas na janela | 8 (cerca de 2 por semana) |
| Entre a primeira e a última | 20 dias |
| Maior buraco entre duas pesagens | 10 dias |
| Última pesagem | há 7 dias ou menos |
| Dias completos | 15, com 2 no sábado ou domingo |
| Dias completos nos últimos 7 | 4 |

O MacroFactor pede 4 dias de comida em 7 e 1 pesagem por semana. Pedimos mais pesagens porque com poucas o erro cresce. **[D]**

### 3. Conta
```
comida  = (5 × média dos dias úteis + 2 × média de sábado e domingo) ÷ 7
ritmo   = inclinação da reta do peso (mínimos quadrados), em kg por dia
calc    = comida − ritmo × 7700
erro    = 0,7 ÷ √Σ(dia − média dos dias)² × 7700
w       = 300² ÷ (300² + erro²)
F       = fórmula com o peso médio da janela × g.ativ
usado   = w × calc + (1 − w) × F, limitado entre 0,7 × F e 1,3 × F
cor     = (usado − F), arredondado para 10
dif     = cor − correção que já vale
```
A média separada por fim de semana evita que faltar sábado deixe o gasto baixo. `0,7 kg` (ruído da balança), `300 kcal` (erro da fórmula) e os 30% são **[D]**.

### 4. Quando propor
Na ordem; a primeira que valer encerra:
1. Algum caso de silêncio (tabela abaixo): não propor.
2. Sinal de alerta: mostrar o alerta e nunca propor corte.
3. `|dif| < 100`: nada a mudar.
4. `dif < 0` e `calc < 0,8 × F`: pedir conferência, sem mexer na meta. Se a pessoa tocar em "Anotei tudo", segue para o 5.
5. Refazer a conta com **hoje−7**. Sem dados lá, ou `|dif anterior| < 50`, ou sinal contrário: esperar.
6. Passo = `dif` limitado entre −100 e +150. Meta nova = `meta()` com a correção nova. Se o piso fizer a meta mudar menos de 50 kcal, não propor.
7. No máximo uma proposta a cada 7 dias, contados da última resposta.

Por causa do item 5, a primeira proposta sai com cerca de 28 dias de uso, não 21.

### 5. Quando o app cala
| Situação | O que faz |
|---|---|
| Menor de 18 (`S.goal.mnr` ou idade < 18), demonstração, meta de exemplo (`metaEx()`) | Cala de vez, sem cartão |
| A pessoa disse "Não usar comigo" | Cala até ela religar |
| Meta digitada (`S.goal.mk`) ou travada | Mostra o gasto em Meta; não propõe |
| IMC < 18,5 | Nunca propõe corte; pode propor aumento |
| Meta no piso e a conta pede menos | Cala |
| Faltam dados | Só em Meta: "Faltam 3 pesagens para eu aprender seu gasto." Sem cobrança no Início |
| Tocou em "Manter" | Cala 14 dias. Na 3ª vez seguida, cala 60 **[D]** |
| Mudou o nível de atividade (`ativ`) | Zera a correção e volta a aprender |

**Sinais de alerta [D]:** perda de mais de 1% do peso por semana na janela, ou 5 dos últimos 7 dias completos abaixo de 70% da meta. Texto: "Você está perdendo peso rápido demais. Coma um pouco mais e, se continuar, procure um médico ou nutricionista." A proposta de **aumento** pode aparecer junto. No segundo caso: "Você está comendo bem menos do que a meta. Vale conversar com um médico ou nutricionista."

### 6. Água, sal, ciclo e pesagem irregular
- **Água, sal, começo de dieta:** a confirmação de 7 dias segura o salto. No caso 9, 1,5 kg de água em 4 dias derruba o gasto calculado em 285 kcal e nada é proposto.
- **Ciclo menstrual:** um estudo com 42 mulheres achou +0,45 kg na menstruação; outros acharam outro padrão. **A janela de 28 dias não cancela isso:** pela nossa conta, 0,45 kg por 5 dias desvia o gasto em até 94 kcal. O mínimo de 100 e a confirmação reduzem o efeito. Não perguntar sobre o ciclo nem deduzir nada dele.
- **Fim de semana:** o peso costuma subir no sábado e cair a partir de terça. Sugerir pesar de manhã, em dias variados.
- **Pesagem irregular:** com poucas pesagens, `erro` cresce, `w` cai e o resultado fica mais perto da fórmula, sem regra extra. Não inventar pesagens para preencher buracos.

## O que aparece na tela

Primeira vez (uma só), em Meta:
> Posso ajustar suas calorias pelo seu peso e pelo que você anota.
> Não use na gravidez, na amamentação, com doença renal, diabetes com insulina ou transtorno alimentar.
> [Usar] [Não usar comigo]

Proposta:
> **Meta: 1.650 → 1.550 kcal por dia**
> Em 28 dias você anotou cerca de 1.750 kcal por dia e o peso não mudou.
> [Aceitar] [Manter] [Mudar]

- Peso caindo: "…e perdeu 0,25 kg por semana. Seu corpo gasta mais do que a fórmula previa."
- Conferência: "Pelo que foi anotado, você gastaria bem menos que o esperado. Costuma ser comida que faltou anotar." [Ver os dias] [Anotei tudo]
- Dia duvidoso, no diário: "Foi só isso ontem?" [Foi só isso] [Faltou coisa]. No máximo uma pergunta por dia.
- Em Meta, sempre: "Gasto estimado: 1.780 kcal (fórmula: 1.950)", com "Ver a conta" (comida, ritmo do peso, dias usados e dias fora).

## O que a pessoa muda ou trava à mão

Aceitar, manter ou digitar outra meta; desfazer; ligar e desligar; travar a meta; tirar ou incluir um dia; corrigir pesagem; "Voltar para a fórmula" (zera a correção). Fazer check-in não é obrigatório.

## Dados

- `S.goal.gl = {v: correção em kcal, a: ativ de quando aprendeu, d: dia da última resposta, n: "Manter" seguidos, on: 1 ou 0}`. Em `normalize()`: `v` inteiro de −1500 a 1500, `d` dia válido, senão apagar. Se `gl.a !== g.ativ`, tratar `v` como 0.
- Guardar a **correção**, não o gasto pronto: assim a meta continua acompanhando o peso novo.
- `S.fdc[dia] = 1` (completo) ou `0` (não usar). Cresce por dia: entra em `REG`, nunca em `core`.
- Silêncio: `S.plc.c.gasto = dia`, como as outras sugestões.
- Não gravar o resultado da conta; recalcular ao abrir.

## Casos para teste

Hoje = segunda, 28/12/2026. Dados de 23/11 a 28/12 (comida até 27/12), pesagem e registro diários e completos, salvo indicação. **A:** mulher, 30 anos, 165 cm, 70 kg hoje, `ativ` 1,375, `aj` −300, correção 0, meta 1.653, piso 1.420. **B:** mulher, 45 anos, 155 cm, 60 kg, `ativ` 1,2, `aj` −300, meta 1.200 (piso).

| # | Situação | calc | F | usado | cor | Resposta |
|---|---|---|---|---|---|---|
| 1 | A, 70 kg fixo, come 1.750 | 1.750 | 1.953 | 1.778 | −180 | −100; meta 1.653 → 1.553 |
| 2 | A, de 71,25 em 23/11 caindo 0,25 kg/semana até 70, come 1.950 | 2.225 | 1.960 | 2.188 | +230 | +150; meta → 1.803 |
| 3 | A, 70 kg fixo, come 1.880 | 1.880 | 1.953 | 1.890 | −60 | Nada (menos de 100) |
| 4 | A, pesa só às segundas | – | – | – | – | Cala: "Faltam 3 pesagens" (tem 5) |
| 5 | A, anota só segunda, quarta e domingo | – | – | – | – | Cala: faltam 3 dias completos (tem 12) |
| 6 | A, 70 kg fixo, come 1.300 | 1.300 | 1.953 | 1.390 | −560 | Pede conferência; meta fica |
| 7 | A, de 74 caindo 0,8 kg/semana até 70, come 1.600 | 2.480 | 1.975 | 2.411 | +440 | Alerta de perda rápida e +150; meta → 1.803 |
| 8 | Caso 1 com uma pesagem de 78 kg em 14/12 | 1.750 | 1.953 | 1.778 | −180 | Ignora os 78; igual ao caso 1 |
| 9 | A, 70 kg até 24/12 e 71,5 de 25 a 28/12, come 1.950 | 1.666 | 1.956 | 1.705 | −250 | Nada: 7 dias antes, a correção era 0 |
| 10 | B, 60 kg fixo, come 1.200 | 1.200 | 1.419 | 1.230 | −190 | Nada: a meta já está no piso |

No caso 1, `erro` = 119,6 e `w` = 0,863. Extra: caso 1 com correção −100 já aceita → `dif` −80, nada a mudar. Testar também: menor de 18, `mk`, "Manter" há 3 dias e `ativ` trocado, todos sem proposta. O caso 10 passa pela conferência sem parar nela, pois 1.200 é mais que 80% de 1.419 (1.135).

## Simulação nossa (não é estudo)

1.500 pessoas inventadas por linha, 14 semanas, ruído de 0,7 kg. Erro típico (mediana) da correção depois de 14 semanas; **sem aprender, o erro é de cerca de 165 kcal**.

| Situação | Erro com a regra final | Erro em 1 de cada 10 passa de | Propostas (sem confirmação → com) |
|---|---|---|---|
| Pesa quase todo dia | 69 | 170 | 5,4 → 3,1 |
| Pesa 3 vezes por semana | 88 | 224 | 5,1 → 2,7 |
| Com ciclo menstrual | 79 | 202 | 5,6 → 2,9 |
| Começo de dieta com 1,5 kg de água | 79 | 196 | 5,8 → 3,1 |
| Esquece de anotar os dias de exagero | 92 | 225 | 4,8 → 2,5 |
| Anota 20% a menos do que come | 225 | 434 | 3,4 → 2,1 |

Na última linha, a regra erra **mais** que a fórmula ao medir o gasto real. A meta ainda pode servir, porque é seguida com o mesmo registro incompleto, mas o número não deve ser vendido como o gasto do corpo.

## O que as fontes dizem

- **Estudos:** pelo peso diário, são precisos mais de 28 dias para estimar a ingestão com margem menor que 300 kcal por dia; mudanças rápidas de água atrapalham (Hall e Chow, 2011). Em 140 pessoas por 2 anos, um modelo parecido errou 215 kcal por dia (desvio médio quadrático), com a maioria dentro de 132 (Sanghvi, 2015). Eles usam modelo mais completo que o nosso.
- **Convenção:** 7.700 kcal por kg. Varia com a pessoa e com o tempo.
- **Fornecedor (sem prova independente):** o MacroFactor usa os últimos 21 dias de comida; um dia pela metade atrapalha por cerca de 3 semanas e é melhor deixá-lo em branco; ele pausa sem registro. As páginas dele divergem: 4 ou 6 dias por semana. O Carbon revê uma vez por semana e tem piso de calorias.
- **Queixas:** achamos pouco. Um usuário no fórum do Cronometer chamou o cálculo do MacroFactor de lento e às vezes não confiável; o próprio MacroFactor diz que a meta parece baixa quando falta registro. Não achamos relatos do Carbon cortando demais.

## Não fazer

- Mudar a meta sozinho, ou todo dia: ruído viraria decisão.
- Tratar dia vazio como zero, ou completar com média inventada.
- Somar calorias do treino: a mudança do peso já conta isso.
- Dizer "metabolismo lento", "seu corpo travou" ou prometer peso em data.
- Compensar exagero cortando no dia seguinte.
- Usar a IA para calcular; ela pode só explicar o resultado pronto.
- Pedir pesagem diária: quem tem ou teve transtorno alimentar pode piorar.

## Fontes (todas só pelo resumo da busca, 31/12/2026)

- Hall e Chow, 2011: https://pmc.ncbi.nlm.nih.gov/articles/PMC3127505
- Sanghvi e outros, 2015: https://pmc.ncbi.nlm.nih.gov/articles/PMC4515869
- Peso no ciclo menstrual, 2023: https://pubmed.ncbi.nlm.nih.gov/37395124 · resultado diferente: https://jyx.jyu.fi/handle/123456789/113685
- Peso no fim de semana (80 adultos), 2014: https://pubmed.ncbi.nlm.nih.gov/24504358/
- Glicogênio e água: https://nhsgrampian.org/service-hub/eating-disorder-mcn/patients--carers/anorexia---further-information/weight-fluctuation
- MacroFactor: [dia pela metade](https://help.macrofactorapp.com/en/articles/29-how-do-macrofactor-s-coaching-algorithms-deal-with-partially-logged-days) · [comida](https://help.macrofactorapp.com/en/articles/110-how-frequently-do-i-need-to-log-my-nutrition-for-the-expenditure-algorithm-and-weekly-coaching-updates) · [peso](https://help.macrofactorapp.com/en/articles/109-how-frequently-do-i-need-to-log-my-weight-for-the-expenditure-algorithm-and-weekly-coaching-updates) · [pausa](https://help.macrofactorapp.com/en/articles/251-coaching-module-logging-break) · [meta baixa](https://macrofactor.com/calories-low-high/)
- Queixa no Cronometer: https://forums.cronometer.com/discussion/comment/21763/ · Carbon: https://apps.apple.com/app/id1437820611
- Piso, ritmo máximo e registro a menos: já citados em `2026-12-29-saude.md`.
