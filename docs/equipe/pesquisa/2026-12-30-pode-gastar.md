# "Pode gastar hoje": como outros fazem, dados do cartão e regra final

30/12/2026 · Detalha e corrige a proposta 1 de `2026-12-29-financas.md`.

**Como ler.** **[O]** li o original (código oficial da Pluggy no npm e especificação do Open Finance Brasil no GitHub). **[R]** só o resumo da busca: a rede bloqueia docs.pluggy.ai e a ajuda dos concorrentes. **[A]** visto no código do app. **[P]** decisão nossa, sem fonte. O app sugere; não garante que o dinheiro vai dar.

## Conclusão

1. A regra de ontem tem um erro: "fatura anotada ou saldo do cartão, **o maior**". No Open Finance, o saldo do cartão é o **limite usado** e pode trazer parcelas de meses à frente. Usá-lo derruba o número sem motivo. Vale só a **fatura**.
2. A fatura do banco vem com o **valor total mesmo depois de paga**; os pagamentos vêm numa lista à parte, que o app hoje ignora. Sem descontar isso, a fatura paga sai duas vezes.
3. Sem salário fixo, dividir "até o fim do mês" incentiva a gastar tudo no dia 30. Trocar por **30 dias corridos, contando só o dinheiro que já entrou**.
4. As queixas dos concorrentes são três: gasto contado duas vezes, saldo atrasado e número sem explicação. Por isso a conta inteira fica a um toque.

## Como os outros tratam

| Tema | O que fazem |
|---|---|
| Fórmula | PocketGuard: renda − gastos (contas, limites, dívidas) − metas; avisa que não é o saldo do banco [R]. Simplifi: renda − contas − poupança − gasto planejado e outros [R]. Monzo: saldo − pagamentos agendados − orçamentos [R] |
| Renda variável | YNAB: planejar com o dinheiro que já existe (dito por terceiro) e criar reserva para os meses fracos [R]. Simplifi: a pessoa ajusta a renda esperada do mês [R]. PocketGuard: usuário relata projeção negativa até lançar a segunda renda à mão [R] |
| Salário incerto | Não achei regra oficial de atraso em nenhum |
| Cartão | YNAB: conta **no dia da compra** e separa o valor para a fatura [R]. Simplifi: conta a compra; o pagamento da fatura fica fora, para não duplicar [R]. Mobills: compra depois do fechamento vai para a próxima fatura (análise de terceiro) [R] |
| Metas | Fora do disponível em PocketGuard e Simplifi; no Monzo, dinheiro em "Pots" fica fora [R] |
| Zero ou negativo | PocketGuard mostra negativo e explica: gastos planejados maiores que a renda [R]. YNAB pede para cobrir com outra categoria [R] |
| Mudar à mão | Renda do mês, o que conta ou não, limites por categoria [R] |

**Queixas que tornam o número "errado"** [R]: compra pendente descontada duas vezes ou com sinal trocado (Simplifi); salário contado duas vezes; saldo atualiza e os lançamentos não; projeção que repete o ritmo do começo do mês até o fim (Monzo); pagamento extra do cartão bagunça a conta (Monzo); a mesma conta ligada e digitada (PocketGuard); saldo diferente entre celular e web e cartão que não sincroniza (Mobills, Reclame Aqui, julho de 2026).

## Pluggy: qual campo é a fatura a pagar

| Campo | O que é | Usar? |
|---|---|---|
| `balance` do cartão | Tipo oficial diz só "saldo atual" [O]. Documentação: no Open Finance é o **limite usado**; em outros conectores, a fatura aberta não paga [R]. As fontes discordam sobre incluir parcelas futuras; no Nubank, a compra parcelada ocupa o limite inteiro [R] | **Não** |
| `creditLimit`, `availableCreditLimit` | Limite total e livre; podem vir vazios [O] | Nunca é dinheiro disponível |
| `balanceCloseDate` | Fechamento; pode vir vazio [O]; no Open Finance é **sempre vazio** [R] | Não contar com ele |
| `balanceDueDate`, `minimumPayment` | Vencimento e mínimo; podem vir vazios [O]; em geral só com fatura em aberto [R] | Vencimento só de apoio; mínimo, nunca como "a pagar" |
| `/bills`: `totalAmount`, `dueDate`, `billClosingDate`, `payments[]` | A fatura. `billClosingDate` pode vir vazio [O]. O Open Finance só informa **fatura já fechada**, e todo pagamento conta para a última fechada [O] | **Sim: `totalAmount` − soma de `payments[].amount`** |
| Lançamento: `billId`, `billForecastDate` | Fatura e mês previsto da compra; a previsão vem também para pendentes e futuras, só no Open Finance; ambos são opcionais [O] | Sim, para montar a fatura **aberta** |

`/bills` fica sem a próxima fatura entre um vencimento e o fechamento seguinte, e em bancos que não oferecem o recurso [R].

## O que está errado ou falta no app [A]

- `ofItem()` guarda em `b.fa` o `totalAmount` sem descontar `payments`, e só com vencimento de hoje em diante: fatura paga continua cheia; fatura vencida e não paga some.
- `ofItem()` descarta lançamento `PENDING` e não guarda `billForecastDate`.
- `pending()` traz só **uma** data por conta que repete: com aluguel atrasado, o deste mês não aparece. Para esta conta, percorrer todas as datas até o fim do período.
- `pending()` só tira a compra **parcelada** no cartão. Assinatura mensal no cartão entraria como conta e na fatura.
- `separa().me` inclui o que já foi guardado no mês. Aqui vale só o que **falta**: `metaSep(g)` − guardado no mês (`g.h`). Em meta ligada a uma conta não há como saber: se houve depósito nela no mês, considerar guardado.
- A sequência da faixa de Dinheiro usa `finLim()` igual para todos os dias. Guardar o valor de cada dia (parte `reg`) e julgar cada dia pelo seu; dia sem valor não conta.

## Decisão da equipe: é esta que se programa

Onde contrariar o passo a passo seguinte, vale esta parte. Ela junta a pesquisa com 15 situações testadas pelo revisor (a regra anterior mandava gastar R$ 800 na véspera do salário).

**A ideia:** o número de hoje não pode estragar nem este período nem o próximo. Calcula-se quanto dá por dia em cada um e mostra-se **o menor**.

1. **Entradas que contam:** só as fixas com data depois de hoje e ainda não marcadas. Atrasada ou incerta conta quando cair; o app pergunta "O salário do dia 30 caiu?" e leva ao "Recebi".
2. **Entrada grande:** 30% ou mais da soma das entradas **fixas** do mês (13º e bônus não entram nessa conta).
3. **Fim:** véspera da **2ª** entrada grande. Sem entrada grande: 30 dias corridos, nunca "até o fim do mês".
4. **Pontos de conferência:** a véspera de cada entrada fixa até o fim, e o próprio fim.
5. **Em cada ponto:** livre = dinheiro do dia a dia + entradas até lá − contas até lá, com **todas** as atrasadas − cartão que vence até lá − metas (o que falta neste mês; a parte de cada mês seguinte só entra depois da primeira entrada grande daquele mês) − folga. Dividir pelos dias, no mínimo 1.
6. **Pode gastar hoje = o menor desses valores.** Resta hoje = isso − gastos avulsos de hoje. Negativo vira zero, com a causa, a data e quanto falta: o mesmo valor da conta aberta, já com metas e folga.
7. **Cartão:** fatura fechada menos o pago, no vencimento; compras depois do fechamento (parcelada: só a primeira parcela) no vencimento seguinte; sem vencimento conhecido, no fim. Cartão ligado ao banco: **nunca** o limite usado. Cartão à mão: fatura anotada ou dívida, a maior. Não há a opção "conta no dia": olhar dois períodos já resolve.
8. **Recalcula sempre.** Os gastos de hoje são somados de volta, por isso o número não muda a cada compra. Nada de fixar de manhã.
9. **Gasto contado uma vez só:** com conta ligada, o anotado à mão desconta até o banco trazer dados mais novos que ele. Conta marcada paga sem dizer de onde saiu desconta até o saldo ser atualizado. "Guardei" sem conta ligada não pode fazer o número subir.
10. **Fora do dinheiro do dia a dia:** poupança (também pelo nome), investimento, moeda estrangeira, "fora do total", conta ligada a meta e vale. A pessoa muda conta por conta.
11. **Um número só** no Início, na faixa de Dinheiro, em Planejar, na resposta da IA, no resumo do dia, na sequência e no calendário. O valor de cada dia fica guardado, e o passado é julgado pelo valor daquele dia.
12. **À mão:** quais contas entram, folga, valor fixo por dia e voltar ao automático.

Resultados esperados nas situações do revisor: autônomo com 3.000 em conta e 1.800 de contas em 30 dias, folga de 50: R$ 38 por dia. Véspera do salário com 900 em conta, salário de 2.000 amanhã e conta de 2.500 no dia 5: perto de R$ 9, não R$ 800. Fatura de 1.900 que vence depois do salário e não cabe: R$ 0 e "faltam R$ 225".

## Passo a passo da pesquisa

**1. Até quando (dias)**
- Entrada fixa principal = valor ≥ 30% da renda típica (`mesTipico().inn`), ainda não recebida. O período vai de hoje até a **véspera** da mais próxima. Dividir por **no mínimo 3 dias**.
- Passou do dia e não caiu: por 5 dias, usar 5 dias e avisar "O salário ainda não apareceu". Depois disso, tratar como sem entrada fixa.
- Sem entrada fixa, ou mais de 35 dias à frente: **30 dias corridos**, contados de novo a cada dia. Entrada incerta ou menor só conta quando cair.

**2. Dinheiro do dia a dia**
- Somar contas tipo conta. Ficam fora: poupança, investimento, moeda estrangeira, "fora do total", conta ligada a meta e vale-refeição ou alimentação. Gasto pago com conta de fora não desconta. Cheque especial nunca é dinheiro; saldo negativo entra negativo.
- **Banco atrasado:** do valor que o banco mandou, tirar o gasto anotado à mão nessa conta, da data dos dados (`b.ou`) em diante, que o banco ainda não trouxe. Se o app já o tirou do saldo, não tirar de novo. Quando os dois casarem, vale só o do banco.
- Gasto pago sem dizer a conta: tirar até o saldo ser atualizado.
- Meta guardada sem conta ligada: perguntar uma vez "Onde está esse dinheiro?". Sem resposta, só tirar se não houver poupança nem investimento.

**3. Contas:** tudo que vence até o fim do período e não foi pago, com as atrasadas. Conta paga pelo cartão fica no passo 4.

**4. Cartão** (somar as três partes; cada compra entra em uma só)
- a) Fatura fechada que vence no período, ou vencida há até 30 dias: total − pago. "Pago" é o **maior** entre o que o banco mostra e o que foi marcado no app. Fatura que a pessoa parcelou no banco: resto zero; contam as novas parcelas.
- b) Fatura ainda aberta que vence no período: o **maior** entre a prevista (anotada) e a soma das compras dela.
- c) Compras feitas desde a última entrada principal (sem ela, 30 dias) que não estão em a nem b: à vista, o valor todo; parcelada, só a **primeira parcela**.

**5. Metas:** o que falta guardar no mês. **6. Folga:** 5% da renda típica, entre R$ 50 e R$ 300. Contas do ano entram aqui quando existirem.

**7. Conta.** Livre = 2 − 3 − 4 − 5 − 6, **sem os gastos avulsos de hoje**, para o valor não mudar a cada compra. Por dia = Livre ÷ dias, arredondado para baixo. **Resta hoje = por dia − gastos avulsos de hoje**, por qualquer meio. Gastou demais: amanhã a conta se refaz sozinha.

**8. Zero, nunca negativo.** Dizer a causa, na primeira que servir:
- falta mesmo sem contar metas, folga e parte 4c: "Faltam R$ X para as contas até DD/MM";
- fecha sem a folga: "Sobram R$ X. É a sua folga para imprevistos";
- fecha sem a parte 4c: "As contas estão cobertas. O cartão já usa R$ X da próxima entrada";
- fecha guardando menos, ou só tirando mais de um: "As contas estão cobertas. Falta R$ X para metas e folga".

**9. Não dá para calcular.** Sem conta cadastrada: fórmula atual, com "estimativa". Saldo sem atualizar há 7 dias: mostrar o número e "Confira seu saldo". Há 30 dias: só pedir o saldo. Cartão ligado sem fatura do banco nem anotada: "Falta o valor da fatura".

**À mão:** contas que entram; dia e valor da entrada; período de 7, 15 ou 30 dias sem renda fixa; folga; cartão "conta no dia" (padrão) ou "só na fatura" (4c = 0); valor fixo por dia; voltar ao automático.

**Por que contar o cartão no dia [P].** Sem isso, comprar no cartão não reduz os próximos dias. O custo: quem sempre paga o mês passado com o salário deste verá um número baixo no primeiro período. Por isso existem a mensagem própria e a opção "só na fatura".

## Seis exemplos (valores inventados)

| # | Situação | Conta | Resultado |
|---|---|---|---|
| 1 | Hoje 12/01, salário de R$ 4.000 em 05/02: 24 dias | 2.400 − contas 950 − fatura 550 − metas 100 − folga 200 = 600; ÷ 24 | **R$ 25** |
| 2 | Banco atrasado. Hoje 12/01, salário de R$ 3.000 em 22/01: 10 dias. Banco diz 1.850; farmácia de 60 (ontem) e almoço de 40 (hoje) só anotados | 1.850 − 60 = 1.790; − contas 900 − folga 150 = 740; ÷ 10 = 74; − 40 de hoje | **R$ 34** (de 74) |
| 3 | Cartão. Hoje 20/01, salário de R$ 3.200 em 05/02: 16 dias. Limite usado 3.200 (ignorado); fatura 800, com 300 pagos; compras novas: 240 à vista e 600 em 6 vezes | cartão = 500 + 240 + 100 = 840; 2.500 − contas 700 − 840 − folga 160 = 800; ÷ 16 | **R$ 50** |
| 4 | Autônomo, renda típica R$ 3.000; espera receber 900 no dia 20 (não conta): 30 dias | 3.600 − contas 1.900 − fatura 500 − folga 150 = 1.050; ÷ 30 | **R$ 35** |
| 5 | Não dá. Hoje 24/01, salário de R$ 2.200 em 05/02: 12 dias | 700 − contas 900 − metas 150 − folga 110 = −460. Sem metas e folga: 700 − 900 = −200 | **R$ 0**; faltam R$ 460 |
| 6 | Passou do dia. Hoje 26/01, salário de R$ 3.000 em 05/02: 10 dias; já gastou 120 | saldo antes dos gastos de hoje 1.500 − contas 600 − fatura 250 − folga 150 = 500; ÷ 10 = 50; − 120. Amanhã: 380 ÷ 9 | **R$ 0**; amanhã R$ 42 |

## Textos da tela (até 2 linhas)

1. Pode gastar **R$ 25 hoje**. / Até o salário de 05/02. [Ver a conta]
2. Ainda pode gastar **R$ 34 hoje**. / Eram R$ 74 e você já gastou R$ 40.
3. Pode gastar **R$ 50 hoje**. / Já separei R$ 840 para o cartão.
4. Pode gastar **R$ 35 hoje**. / O que você vai receber conta quando cair.
5. **Hoje, melhor não gastar.** / Faltam R$ 460 para as contas, as metas e a folga até 04/02.
6. **Passou R$ 70 do valor de hoje.** / Amanhã dá para gastar R$ 42.
- **Ver a conta** (exemplo 1): R$ 2.400 em conta − R$ 950 de contas − R$ 550 do cartão − R$ 100 de metas − R$ 200 de folga = R$ 600 para 24 dias. Cada parcela abre a lista e o ajuste à mão.

## Não fazer

Somar limite do cartão ou cheque especial; usar o pagamento mínimo; mostrar valor negativo por dia; contar salário antes de cair; mover dinheiro ou mudar meta sem a pessoa confirmar; sugerir crédito para cobrir a falta.

## Não confirmado

Se `balance` traz parcelas futuras em todos os bancos; quais bancos mandam `/bills` e `billForecastDate`; a regra oficial de Mobills e Organizze para cartão e saldo. Os 30%, 3, 5 e 30 dias e a folga são escolhas nossas: testar com dados reais.

## Fontes (30/12/2026)

- [O] Pluggy, tipos de conta, fatura e lançamento: https://registry.npmjs.org/pluggy-sdk/-/pluggy-sdk-0.99.0.tgz · Open Finance Brasil, API de cartões 2.3.1 (pode haver versão mais nova): https://raw.githubusercontent.com/OpenBanking-Brasil/openapi/main/swagger-apis/credit-cards/2.3.1.yml
- [R] Pluggy: https://docs.pluggy.ai/docs/accounts · https://docs.pluggy.ai/docs/credit-card-bills · https://docs.pluggy.ai/docs/considerations-faq
- [R] PocketGuard: https://pocketguard.com/help/leftover/ · https://pocketguard.com/help/i-found-duplicate-transactions/ · https://justuseapp.com/en/app/949414211/pocketguard-bills-budgeting/reviews · Simplifi: https://support.simplifi.quicken.com/en/articles/4212702-understanding-your-spending-plan · https://community.simplifimoney.com/discussion/3568/pending-transactions-being-double-counted-in-balance-edited
- [R] YNAB: https://support.ynab.com/en_us/handling-credit-cards-overview-ry7cNub1s.md · https://support.ynab.com/en_us/using-ynab-with-variable-income-an-overview-BynJaHZ09.md · https://fincomparelab.com/guides/budgeting-irregular-income/ · Monzo: https://monzo.com/help/budgeting-overdrafts-savings/what-is-left-to-spend/ · https://community.monzo.com/t/left-over-amount-skewed-by-committed-spending/130793 · Mobills: https://www.showmetech.com.br/?smt=1lc7 · https://www.reclameaqui.com.br/mobills-educacao-financeira/divergencia-de-saldo-no-aplicativo-mobills-e-falhas-no-suporte_8ec0Z9Jb38txg9Me/ · Nubank, parcelas e limite: https://blog.nubank.com.br/antecipar-compras-parceladas-no-cartao/
