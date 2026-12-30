# Gastos: separar por categoria sozinho e ajudar a reconhecer

30/12/2026 · pedido do dono. Acompanham este texto: `2026-12-30-categorias.csv` (337 descrições inventadas com a resposta certa) e `2026-12-30-categorias.js` (a regra em código, para copiar aos poucos; `node` nele mede o acerto).

**Como ler.** **[O]** original aberto · **[R]** só resumo da busca, página bloqueada pela rede · **[T]** testado por nós · **[D]** decisão nossa · **[C]** conhecimento geral, não conferido.

## Conclusão

1. **Limpar o nome vem antes de tudo.** "PAG*PADARIA X LTDA 03/12" e "PADARIA X SAO PAULO BR" são o mesmo lugar; hoje são dois, e a resposta da pessoa não passa de um para o outro.
2. **A categoria do banco pode não vir.** Na Pluggy ela é ligada no período de teste e depois é paga [R]. O principal tem de ser nosso: marcas e palavras do ramo, no aparelho.
3. **Só a pessoa ensina.** Hoje o app aprende com os próprios chutes. Separar "a pessoa disse" de "o app achou" é a base do resto.
4. Nas 60 descrições escritas depois de fechar a regra, a primeira medida deu **32 certas sozinhas, 1 errada e 27 perguntas**; o app de hoje erra 5 calado [T]. São textos inventados: o acerto real só aparece com o contador da seção 7.
5. **Corrigir já:** compra no débito some dos gastos (defeito 1).

## 1. O que o app faz hoje

| Parte | O que não resolve |
|---|---|
| `KW` | 11 expressões; procura **pedaço** de palavra. "METROPOLE MODAS" vira Transporte (metro), "LUZIA MODA FESTA" vira Contas (luz), "SHOWROOM MOVEIS" vira Lazer (show), "MERCADO PAGO" e "MERCADOLIVRE" viram Alimentação. Não conhece Drogasil, Enel, Pague Menos |
| `guessCat` | Categoria própria vale se o nome aparecer dentro de outra palavra ("Bar" pega "BARBEARIA"); "Pets" não reconhece Petz nem Cobasi |
| `catHist` | Aprende de **todo** lançamento, inclusive do chute do app: um erro vira regra e ganha do dicionário novo. Vale só a última, sem ver se as respostas concordam |
| `learnCat` | Exige descrição idêntica: parcela, cidade ou número da loja mudam tudo |
| `S.cat` | Até 12, só com nome. Apagar uma categoria joga os gastos de volta no chute |
| Importar arquivo | Usa só a descrição |
| Open Finance (`/v2/transactions`) | Usa `category` só para achar fatura, conta própria e investimento. Joga fora a categoria do gasto, `payeeMCC`, `merchant`, `paymentData` e o horário |
| `S.bud` | O limite herda o erro da categoria |
| Extrato (`xGo`) | Tocar abre o dia no calendário; **não dá para mudar a categoria ali**. "Outros" não diz o que fazer |
| `evEdit` | "Usar também nos outros N com o mesmo nome": bom, mas só nome idêntico, e não vale para os próximos de propósito |

**Defeito 1 (P1) [T].** No app atual, com R$ 200 de compras no cartão, "COMPRA CARTAO DEBITO - DROGASIL" de R$ 50 entra como "Cartão de crédito" (a palavra "cartao"), `fatPg` acha que é pagamento de fatura e o total do mês fica **R$ 200 em vez de R$ 250**. Correção: a categoria `cartao` nunca sai de palavra em lançamento importado; só de `x:'fat'` ou da mão da pessoa. Os já gravados: oferecer a correção com contagem (lote 4).
**Defeito 2 (suspeita, por leitura).** `evKind` trata "Transfer - Internal" como dinheiro entre contas próprias. O nome em português é "Transferência - **Mesma instituição**" [O]: pode ser Pix para outra pessoa do mesmo banco, que some dos gastos. Conferir com uma resposta real antes de mexer. Só "Same person transfer" é certo.

## 2. Como vem o nome e como limpar

- O nome na fatura costuma ser a razão social ou o que a loja cadastrou na maquininha [R: Mobills, Santander, Nubank].
- Formato mais usado: **nome, asterisco, complemento**, com 22 letras no total (25 na Visa). Passou, corta [R: Cielo, Stone, Rede, Getnet]. Por isso existe "DROGARIA SAO PAU".
- Antes do asterisco muitas vezes vem quem processou o pagamento, não a loja: PAG*, MP*, IUG*, SUMUP* [R]; ZP é da Cielo [R]; SP * é Shopify [R]. "MP" nem sempre é Mercado Pago [R]. PG*, IFD*, HTM*, DL*, EBN*, PICPAY* são conhecidos na prática [C]; de **EC*** não achamos fonte: só tiramos o prefixo.
- Conta corrente: PIX ENVIADO, TRANSF, QRS, QR CODE; PAG BOLETO; DEB AUT; COMPRA CARTAO DEB [C; não há padrão oficial entre bancos que tenhamos aberto].

**Regra, nesta ordem [D]** (função `limpa`):
1. Minúsculas, sem acento. CNPJ completo marca **empresa**; CPF mascarado marca **pessoa**; os números saem.
2. Guardar e tirar a parcela do fim: 03/12, "parc 3 de 12". Tirar data e hora.
3. Tirar o começo do meio de pagamento (até 4 vezes): Pix, boleto, débito automático, compra no cartão. Tirar o processador antes do `*`. **iFood e Uber não são processador**: ficam.
4. Pontuação vira espaço. Tirar número da loja, códigos de 5 dígitos ou mais, "BR", UF e cidade do fim, LTDA, ME, EPP, S A.
5. A cidade só sai se sobrar nome: "DROGARIA SAO PAULO" fica inteira. A marca é procurada **antes** de tirar a cidade.
6. Marca conhecida: a **chave** é a marca ("uber" para todas as corridas). Senão, é o que sobrou. Chave vazia, ou só o processador: perguntar.

| Antes (inventado) | Nome na tela | Chave |
|---|---|---|
| PAG*PANIFICADORA TRIGO BOM LTDA 03/12 | Panificadora Trigo Bom · 3 de 12 | panificadora trigo bom |
| PANIFICADORA TRIGO BOM SAO PAULO BR | Panificadora Trigo Bom | a mesma |
| UBER *TRIP HELP.UBER.COM | Uber | uber |
| PIX ENVIADO MARIA EXEMPLO DA SILVA | Pix para Maria Exemplo da Silva | pessoa: perguntar |
| MERCADOPAGO * | Mercado Pago (não diz a loja) | vazia: perguntar |

O texto original **nunca muda** (`e.t`): ele serve para não repetir lançamento na importação. O nome limpo é calculado na hora; o original aparece ao abrir.

## 3. O que a Pluggy manda

Campos no pacote oficial 0.99.0 [O]: `category` (nome em inglês), `categoryId`, `merchant` {name, businessName, cnpj, cnae, category}, `paymentData` {payer, receiver com nome e documento, paymentMethod, reason, boletoMetadata}, `creditCardMetadata` {payeeMCC, installmentNumber, totalInstallments, purchaseDate, transactionDateTime, feeType}, `operationType`, `descriptionRaw`.

**O que chega de verdade** [O: medição publicada pelo autor do projeto aberto `cata-centavo`, carteira de uma pessoa, 3.323 lançamentos, dez/2026]:

| Campo | Conta | Cartão |
|---|---|---|
| `merchant` (CNPJ, CNAE) | 0% (em julho, 22% no geral) | 0% |
| `descriptionRaw` diferente de `description` | nunca | nunca |
| Documento da outra parte | 47% | não vem |
| `payeeMCC` (ramo da loja) | não vem | 89% (medição de julho) |
| Subcategoria | falta em 20 a 50% das linhas do mês | |

Ou seja: usar o que vier, **não depender de nada**. O mais útil é o MCC, código de ramo que vem da bandeira.

**Categorias dela → assunto** (22 grupos; lista completa em `PLG`, lida no `cata-centavo`, licença MIT [O]; o endereço oficial é `GET /categories`):

| Código | Assunto | | Código | Assunto |
|---|---|---|---|---|
| 0201, 0202, 15, 16 | taxas | | 11, 1101 / 1102 | restaurante / delivery |
| 02030001 / 02030002 | aluguel / veículo | | 12 | viagem |
| 0701 / 0702 / 0703 / 0704 | telefone / curso / academia / cinema | | 13 / 14 | doação / aposta |
| 08, 0801, 0805, 0807 | compras | | 17, 1703 / 1701, 1704 | casa / aluguel |
| 0802 / 0803 / 0804 | eletrônico / pet / roupa | | 17020001 / 02 / 03 | água / luz / gás |
| 0806, 0808 | livraria | | 18, 1801, 1804 / 1802 / 1803 | consulta / farmácia / ótica |
| 09, 0902, 0903 / 0901 | assinatura / jogo | | 1901 / 1902 / 1905 | corrida / público / veículo |
| 10 | mercado | | 19050001 / 02, 03 | combustível / estacionamento |
| 04 → `own`; 05100000 → `fat`; 03 → `inv` | como hoje | | 20 / 200300000 | seguro / plano |

**Vagos, passam adiante:** 05 (Pix, TED, boleto dizem o meio, não o gasto), 07 sozinho, 06 e 99999999. O 21 é Lazer. Comparar pelo **código**, não pelo nome: os códigos de seguro têm 9 dígitos.

**Mesma pessoa dos dois lados:** se `payer` e `receiver` têm o mesmo CPF, é entre contas próprias. Comparar na hora e guardar só a marca, nunca o CPF. Tipo CPF ou CNPJ de quem recebeu decide "pessoa ou empresa".

**CNAE e MCC sem consulta externa:** tabelas pequenas no código (`CNAE`: começo do número; `MCC`: só ramos claros). **Não** consultar CNPJ em site nenhum, nem no `/merchants` da Pluggy: a lista de CNPJs é a lista de onde a pessoa compra. CNAE 4711 e 5611 conferidos no resumo da busca; os demais são [C]: conferir no site da CONCLA/IBGE. MCC a evitar por serem mistos na medição do `cata-centavo`: 5499, 5734, 5968, 5999.

## 4. As nossas categorias

- **POF 2017-2018 (IBGE):** alimentação, habitação, vestuário, transporte, higiene e cuidados pessoais, saúde, educação, recreação e cultura, fumo, serviços pessoais, despesas diversas. Habitação 36,6%, transporte 18,1% e alimentação 17,5% do consumo [R].
- **Mobills e Organizze:** categorias, subcategorias e as próprias da pessoa [R]; não conseguimos a lista padrão. **Nubank:** etiqueta com # em guias antigos e renomear a compra [R]. **Pluggy:** 22 grupos [O].
- **A nossa está boa para os grandes grupos**, mas roupa, loja online, beleza, pet e tarifa caem todos em Outros. Faltam **Compras** e **Impostos e taxas**.

**Decisão:**
1. As duas novas nascem como **categoria própria sugerida** (`S.cat`, códigos fixos `u101` e `u102`), com um toque: "14 gastos são compras (roupa, casa, loja). Criar a categoria Compras?" Não criar chave nova em `CO0`: aparelho com a versão antiga não a conhece, `normalize()` a trocaria pelo chute e a sincronização levaria a troca para os outros.
2. **Categoria própria recebe assunto sozinha:** o nome "Pets" puxa Petz, Cobasi, veterinário e ração (lista `PROPRIA`). Ao criar: "Achei 6 gastos de pet. Levar para Pets?"
3. **Subcategoria gravada: não.** Dobra as escolhas. O assunto é calculado do nome e serve só para detalhar: "Alimentação R$ 1.240: mercado 780, restaurante e delivery 460".
4. Apagar categoria própria: perguntar para onde vão os gastos, com a sugestão pronta.

## 5. Dicionário inicial

593 marcas e 470 palavras do ramo (cerca de 12 KB). Montado por nós [D/C], sem lista oficial. `~` = começo de palavra. Compara **palavra inteira**, frase mais longa ganha, marca antes de palavra. A ordem para empates está em `PALAVRA`.

| Assunto | Vai para | Marcas | Palavras do ramo |
|---|---|---|---|
| mercado | Alimentação | carrefour, atacadao, assai, pao de acucar, minuto pao de acucar, extra hiper, hiper extra, extra super, supermercado extra, dia brasil, zaffari, angeloni, supermuffato, super muffato, muffato, savegnago, prezunic, supermercados guanabara, supermercado guanabara, tenda atacado, sonda supermercados, st marche, hirota, oxxo, sams club, makro, fort atacadista, max atacadista, roldao, verdemar, supernosso, super nosso, supermercados mundial, supermercados bh, mateus supermercados, mix mateus, bistek, hortifruti, natural da terra, swift, cobal, sacolao, epa supermercados, mercado extra, comper, nagumo, coop supermercado | supermercado, supermercados, supermerc~, hipermercado, minimercado, mini mercado, mercadinho, mercearia, merceari~, atacadista, atacado, atacarejo, acougue, casa de carnes, carnes, frigorifico, frios, laticinios, quitanda, hortifrut~, horti~, verduras, feira, feira livre, peixaria, emporio, adega, bebidas, distribuidora de bebidas, mercado, mercados, merc, supermarket, market, super center, hiper center, conveniencia, loja de conveniencia, conveniencia do posto, posto conveniencia, armazem, alimentos, produtos naturais |
| restaurante | Alimentação | mcdonald~, mc donald~, arcos dourados, burger king, bk brasil, subway, habib~, bobs, giraffas, outback, spoleto, madero, coco bambu, starbucks, kfc, pizza hut, dominos, domino s, popeyes, china in box, fogo de chao, cacau show, kopenhagen, chiquinho sorvetes, bacio di latte, jeronimo burger, frango assado, rei do mate, casa do pao de queijo, the best acai | restaurante, restaur~, rest, churrascaria, churrasc~, pizzaria, pizza~, lanchonete, lanches, lanche, lanch~, hamburgueria, burger, burguer, hamburguer, sushi, temakeria, temaki, sorveteria, sorvete~, acai, cafeteria, cafe, cafes, bistro, cantina, pastelaria, pastel, esfiha~, espetinho~, espetaria, gastronomia, food, foods, self service, galeteria, cozinha, refeicao, refeicoes, almoco, jantar, comida, gelateria, creperia, tapiocaria, doceria, confeitaria, doces, bolos, docinhos, grill, steakhouse, pub e restaurante, comida japonesa, rodizio, agua de coco, coco gelado, yakissoba, espetos, petiscaria, salgados, salgaderia |
| delivery | Alimentação | ifood, ifd, rappi, 99food, 99 food, ze delivery, aiqfome, uber eats, ubereats, james delivery, keeta | delivery, marmita~, quentinha~ |
| padaria | Alimentação |  | padaria, padarias, panificadora, panific~, paes, pao, pao quente, boulangerie |
| combustivel | Transporte | ipiranga, petrobras, shell, auto posto, abastece ai, shell box, posto br, graal combustiveis | posto, postos, gasolina, etanol, diesel, combustivel, combustiveis, combust~, abastecimento, derivados de petroleo |
| corrida | Transporte | uber, uberrides, 99app, 99 app, 99pop, 99 pop, 99 tecnologia, 99taxi, 99 taxi, cabify, indrive, blablacar, lady driver | taxi, radio taxi, mototaxi, corrida de app |
| publico | Transporte | bilhete unico, sptrans, cptm, metrorio, metro sp, supervia, riocard, jae, cartao bom, bhbus, urbs, vlt, brt, autopass, buser | metro, onibus, bilhete, vale transporte, passagem de onibus, recarga transporte, transporte urbano, trem, bilhetagem, transporte, passagem, viacao, rodoviaria |
| estacionamento | Transporte | estapar, indigo estacion~, sem parar, conectcar, veloe, move mais, taggy, zona azul, zul digital, autopista, ecovias, ccr, autoban, arteris, ecopistas, estaciona~, park shopping estac~, multipark, netpark, sinal park | estacion~, parking, car park, pedagio, pedagios, concessionaria da rodovia, rodovia, rodovias, valet, rotativo, garagem |
| veiculo | Transporte | localiza, movida, unidas, detran, ipva, dpvat, porto seguro auto, dpaschoal, pneustore, webmotors, licenciamento | mecanica, oficina, auto center, autocenter, auto pecas, autopecas, autoeletric~, borracharia, pneus, lava rapido, lava jato, lavajato, funilaria, despachante, multa de transito, motopecas, moto pecas, auto eletrica, estetica automotiva, troca de oleo, aluguel de carro |
| telefone | Contas e serviços | vivo, claro, tim, oi fibra, oi movel, telefonica, net servicos, sky brasil, algar, brisanet, desktop internet, nextel, correios celular | internet, telecom~, fibranet, telefone, celular, fibra, banda larga, recarga, recarga de celular, provedor, plano movel, conta de telefone, telefonia |
| luz | Contas e serviços | enel, cemig, copel, cpfl, light servicos, light sa, equatorial, coelba, celpe, cosern, neoenergia, celesc, energisa, edp, elektro, rge, ceee, eletropaulo, amazonas energia | conta de luz, energia, energia eletrica, eletrica, eletricidade |
| agua | Contas e serviços | sabesp, copasa, sanepar, cedae, embasa, compesa, cagece, caesb, corsan, casan, saneago, aguas do rio, saae, dmae, brk ambiental, semae | conta de agua, agua e esgoto, saneamento, aguas |
| gas | Contas e serviços | comgas, naturgy, ultragaz, liquigas, supergasbras, copagaz, nacional gas, bahiagas, compagas, sulgas | gas de cozinha, botijao, gas natural, conta de gas, gas e agua |
| assinatura | Contas e serviços | netflix, spotify, disney, disney plus, hbo, hbo max, globoplay, prime video, amazon prime, amazonprime~, paramount, crunchyroll, deezer, youtube, youtubepremium, telecine, premiere, apple com bill, apple com, icloud, google one, google storage, microsoft, office 365, adobe, canva, chatgpt, openai, anthropic, claude ai, dropbox, linkedin, kindle unlimited, audible, tinder, bumble, meli mais, nordvpn, notion, zoom us, google play, wellhub assinatura | assinatura, streaming, premium, mensal app |
| seguro | Contas e serviços | porto seguro, azul seguros, tokio marine, mapfre, hdi seguros, allianz seguros, youse, caixa seguradora, bradesco seguros, brasilseg, suhai, zurich, liberty seguros, prudential, metlife | seguro, seguros, seguradora, corretora de seguros |
| aluguel | Moradia | quinto andar, quintoandar, loft imoveis, airbnb aluguel | aluguel, locacao de imovel, imobiliaria, imobiliar~, imoveis, iptu, financiamento imobiliario, prestacao da casa, habitacao |
| condominio | Moradia |  | condominio, condominios, cond, taxa condominial |
| casa | Moradia | leroy merlin, telhanorte, telha norte, c c casa, tok stok, tokstok, mobly, madeira madeira, madeiramadeira, camicado, ferreira costa, etna, havan casa, cassol centerlar, obramax, sodimac, todimo | material de construcao, materiais de construcao, materiais para construcao, construcao, constru~, ferragens, ferragista, moveis, moveis planejados, colchoes, colchao, decoracao, tintas, madeireira, marceneiro, pedreiro, encanador, eletricista, vidracaria, floricultura, utilidades domesticas, diarista, chaveiro, tapetes, cortinas, lavanderia, dedetizacao, gesseiro, faxina, faxineira |
| farmacia | Saúde | drogasil, droga raia, drogaraia, raia drogasil, drogaria sao paulo, drogaria pacheco, drogarias pacheco, pague menos, panvel, araujo drogaria, drogaria araujo, drogaria araujo, venancio drogaria, drogaria venancio, ultrafarma, onofre, farmacias nissei, farmacia nissei, preco popular, extrafarma, drogal, farmacias app, sao joao farmacias, farmacias sao joao | farmacia, farmacias, drogaria, drogarias, droga~, farma~, manipulacao, remedio, remedios |
| consulta | Saúde | fleury, dasa, hermes pardini, delboni, lavoisier, sabin, a mais medicina, hospital einstein, doctoralia, dr consulta, dr cons, oral sin, odontocompany, sorridents, orthopride | dentista, odonto~, clinica, hospital, laboratorio, medic~, fisioter~, psicolog~, exame, exames, consulta, consultorio, ortodont~, dermato~, saude, hospitais, ortoped~, oftalmo~, cardiolog~, pediatr~, nutricionista, terapia, psicoterapia, vacina~ |
| plano | Saúde | unimed, hapvida, amil, sulamerica saude, bradesco saude, notredame, gndi, prevent senior, odontoprev, qualicorp, porto saude, cassi, geap | plano de saude, plano odontologico, convenio medico |
| academia | Saúde | smartfit, smart fit, bluefit, blue fit, bio ritmo, bodytech, selfit, panobianco, skyfit, sky fit, gympass, wellhub, totalpass, just fit, academia gaviota~ | academia, fitness, crossfit, cross fit, pilates, natacao, yoga, box cross~, personal trainer, futebol, society, quadra, artes marciais, jiu jitsu |
| otica | Saúde | oticas carol, oticas diniz, otica diniz, chilli beans, fototica, lenscope | otica, oticas, oculos |
| curso | Educação | alura, udemy, coursera, hotmart, eduzz, kiwify, domestika, descomplica, estacio de sa, anhanguera, unopar, uninter, unip, uninove, puc, fiap, mackenzie, senac, senai, wizard, ccaa, cultura inglesa, kumon, duolingo, cna idiomas, fisk, rocketseat, gran cursos, estrategia concursos, qconcursos | faculdade, universidade, universitario, bercario, colegio, escola, creche, curso, cursos, idiomas, ensino, educacao, educacional, mensalidade escolar, mensalidade, matricula, autoescola, auto escola, vestibular, pos graduacao, concurso, aula, aulas |
| livraria | Educação | saraiva, livraria cultura, livraria leitura, livraria da vila, estante virtual, kalunga, companhia das letras | livraria, livros, livro, papelaria, sebo, banca de jornal, banca de jornais, jornais, revistaria |
| cinema | Lazer | cinemark, cinepolis, kinoplex, uci cinemas, cinesystem, ingresso com, ingresso rapido, sympla, eventim, ticketmaster, ticket360, ticketmaster, shotgun, clube ingresso | cinema, cine, teatro, show, shows, ingresso, ingressos, museu, parque, parque aquatico, clube, boliche, eventos, festival, zoologico, karaoke, balada, casa noturna, escola de samba |
| jogo | Lazer | steam, steamgames, playstation, psn, xbox, nintendo, riot games, blizzard, epic games, roblox, garena, supercell, nuuvem, twitch | jogo, jogos, games, game |
| viagem | Lazer | latam, gol linhas, voegol, gollog, azul linhas, voeazul, smiles, decolar, booking, airbnb, cvc, hurb, 123milhas, maxmilhas, hoteis com, clickbus, accor, ibis, localhost hostel, trivago, expedia, queropassagem | hotel, hoteis, pousada, hostel, resort, camping, turismo, viagem, viagens, passagens aereas, linhas aereas, aereas, aeroporto, duty free |
| bar | Lazer |  | bar, boteco, botequim, chopp, choperia, cervejaria, pub, bar do, bar da |
| aposta | Lazer | betano, bet365, sportingbet, blaze, superbet, kto, esportes da sorte, betnacional, novibet, loterias caixa, loterias online, loteria~, loterica, estrelabet, pixbet, betfair | aposta, apostas, bet, loteria, loterica, mega sena |
| compras | Outros, ou a categoria própria | mercadolivre, mercado livre, mercado livr~, mercadolivr~, shopee, shein, aliexpress, amazon, amazon marketplace, amzn, magalu, magazine luiza, casas bahia, ponto frio, americanas, havan, temu, submarino, enjoei, olx, kabum, fast shop, lojas mel, daiso, miniso, elo7, le biscuit, casa e video, polishop, ri happy, decathlon, centauro, netshoes, correios, imaginarium | presente, presentes, brinquedos, variedades, bazar, importados, utilidades, tabacaria, armarinho, aviamentos, comercio de presentes, embalagens, artigos para festas, artesanato, festa |
| roupa | Outros, ou a categoria própria | renner, riachuelo, cea, c a modas, marisa, zara, hering, pernambucanas, arezzo, havaianas, adidas, nike, puma, reserva, farm rio, youcom, vivara, pandora, melissa, dafiti, insider store, hope lingerie, schutz, usaflex, studio z, besni, torra torra, lupo, calvin klein, levis | roupas, roupa, modas, moda, calcados, relojoaria, sapataria, vestuario, confeccoes, boutique, joalheria, tenis, bijuterias, bolsas, lingerie, brecho, costureira, uniformes |
| eletronico | Outros, ou a categoria própria | dell, samsung, apple store, iplace, xiaomi, motorola, terabyteshop, pichau, lenovo | informatica, eletronicos, celulares, assistencia tecnica, games store |
| beleza | Outros, ou a categoria própria | boticario, o boticario, natura, sephora, quem disse berenice, mac cosmeticos, epoca cosmeticos, beleza na web, avon, eudora, granado, loccitane, ikesaki, espaco laser, espacolaser | barbearia, barbeiro, barber, barber shop, salao, cabeleir~, manicure, estetica, cosmetic~, perfum~, esmalteria, depilacao, studio de beleza, sobrancelha~, unhas, cabelo, corte de cabelo |
| pet | Outros, ou a categoria própria | petz, cobasi, petlove, petland | pet shop, petshop, pet, veterinari~, clinica vet, racao, banho e tosa, casa de racao, agropecuaria |
| taxas | Outros, ou a categoria própria | iof, cef matriz, receita federal, darf, gps inss, tesouro nacional, serasa, juros de mora, juros rotativo, encargos, multa por atraso, anuidade, anuidade diferenciada, tarifa bancaria, tarifa, cesta de servicos, cesta servicos, pacote de servicos, manutencao de conta, seguro cartao protegido, gru, simples nacional, das mei, cheque especial, juros cheque especial | imposto, impostos, multa, juros, taxa, cartorio, tributos, prefeitura, pagamento de tributos |
| doacao | Outros, ou a categoria própria | medicos sem fronteiras, unicef, aacd, greenpeace, vakinha, cruz vermelha, catarse, apoia se | igreja, dizimo, oferta igreja, doacao, paroquia, ong, comunidade evangelica |

Marcas que também são palavra ou nome (Claro, Vivo, Natura, Marisa, Reserva, Movida…) estão em `FRACA`: perdem para qualquer palavra de ramo ("MONTE CLARO MODAS" é roupa). Palavras curtas (luz, água, gás, dia, extra, big) só valem se forem o **texto inteiro** (`EXATO`): "JOSE DA LUZ" não é conta de luz.

**Casos ambíguos [D]**

| Caso | O que fazer |
|---|---|
| Mercado e padaria | Os dois são Alimentação: não perguntar. Só muda o detalhe |
| Posto e conveniência | "Posto" é combustível; "conveniência", ou "conveniência do posto", é mercado. Não adivinhar pelo valor |
| Farmácia | Saúde, mesmo que venda xampu. A pessoa muda aquele |
| Bar e restaurante | Se tem "restaurante", Alimentação; só "bar" segue em Lazer, como hoje |
| Loja que vende de tudo (Mercado Livre, Shopee, Amazon) | Compras, sem perguntar cada pedido. A regra vale para a marca inteira; exceção é "só este". "Prime" é assinatura |
| Só o processador ("MERCADO PAGO") | Perguntar; nunca Alimentação |
| Pix para pessoa | Perguntar. Nunca aprender sozinho: cada Pix pode ser uma coisa |
| Pix para empresa sem ramo | Perguntar uma vez; depois vale para sempre |
| Entre contas próprias, investimento | `x:'own'` ou `'inv'`; não é gasto |
| Fatura do cartão | `x:'fat'`; nunca pela palavra "cartão" |
| Saque | Perguntar: "Tirou dinheiro. Para quê?" com "Não lembro" |
| Estorno | Mesma categoria da compra, com sinal contrário |

## 6. Ordem da decisão e confiança

| # | Quem decide | Confiança | Pergunta? |
|---|---|---|---|
| 1 | Regra da pessoa ("sempre assim") | 3 | não |
| 2 | Respostas **da pessoa** para a mesma chave: 80% ou mais das 5 últimas iguais | 3 | não |
| | respostas divididas | 1 | sim, já com a última marcada |
| 3 | Categoria própria com o nome inteiro na descrição | 2 | não |
| 4 | Marca conhecida | 3 | não |
| 5 | Categoria da Pluggy que não seja vaga | 2 | não |
| 6 | MCC, depois CNAE | 2 | não |
| 7 | Palavra do ramo | 2 | não |
| 8 | Vendido por plataforma de curso (HTM*, EDZ*) | 1 | sim, com Educação marcada |
| 9 | Nada, pessoa ou só o processador | 0 | sim; fica em Outros até lá |

**Diferença do pedido:** a marca vem antes da Pluggy. "Drogasil" não tem dúvida, e o resultado fica igual com e sem banco ligado. 80% é o corte que o sistema Aegro usa para repetir categoria pelo histórico [R]; as 5 últimas são [D]. O `cata-centavo` só aprende de CNPJ, nunca de CPF [O]: seguimos a ideia.

**IA (opcional):** botão "Perguntar à IA sobre 8 lugares", nunca automático. Mostra antes a lista exata e deixa desmarcar. Vão só os **nomes limpos** e os nomes das categorias: sem valor, data, conta, Pix para pessoa ou texto original. Com "Não enviar meus valores" ligado funciona igual, porque nenhum valor vai. A resposta vira proposta; só vira regra se a pessoa confirmar.

## 7. "O que é este gasto?"

**Onde:** um cartão no Dinheiro, abaixo do calendário, só quando há dúvida. No Extrato, tocar no gasto abre a mesma folha, com "Ver o dia" dentro.

> **O que é este gasto?** 1 de 3
> **Estrela Guia** · R$ 39,90
> Ter, 15/12, 19h42 · Cartão A
> *Também foi R$ 39,90 em outubro e novembro: parece assinatura.*
> [Contas] [Lazer] [Saúde] [Outra…]
> ☑ Sempre assim ☐ Mudar também 2 passados
> [Não sei] [Não reconheço]

- **Pistas, na ordem, no máximo duas:** mesmo lugar antes ("você foi 4 vezes"); valor igual em outros meses, no mesmo dia ±3; parcela; horário, se o banco mandou; quem processou ("a maquininha é do Mercado Pago; a loja não aparece"); texto original ao tocar.
- **Botões:** até 3 categorias. Uma é a melhor suspeita; as outras, as que a pessoa mais usa em valor parecido.
- **Quantas:** **3 lugares por vez**, um por chave, do maior total para o menor. Entra o que soma R$ 30 ou mais, ou aparece 2 vezes. "Mais 5" a pedido. Nada de aviso no celular [D].
- **"Não sei":** cala aquele lugar por 60 dias. Fechar o cartão: some por 7 dias. O resto fica em Outros, sem cobrança.
- **"Sempre assim":** marcado para empresa; **desmarcado para pessoa**. Na 3ª resposta igual para a mesma pessoa: "Pix para Maria E. é sempre Moradia?"
- **Aos passados:** com número e prévia; Desfazer volta tudo de uma vez. Não mexe no que a pessoa já escolheu à mão, a não ser que ela marque.
- **Renomear:** "Chamar de…" muda o nome mostrado em todos da chave. O original continua.
- **"Não reconheço":** "Veja se foi alguém de casa, uma assinatura ou uma loja com outro nome na maquininha. Se não foi você, bloqueie o cartão e conteste pelo app ou telefone oficial do banco." Marca o gasto com uma bandeirinha. O app não diz que é golpe.

**Outros apps:** Copilot tem a lista "A revisar" e só sugere depois de 30 revisões; limitou o lote a 25 porque gente revisava 100 sem querer [R]. Monarch aplica a regra aos passados com prévia, mas usuários dizem que nem sempre pega [R]. O Nubank ensina a olhar faturas antigas, horário e razão social [R].
**Reclamações achadas:** "após alguns dias o app mistura tudo novamente" e categoria que não bate, em fórum do Tecnoblog sobre controle de gastos de bancos [R]; Lunch Money trocava a categoria que a pessoa tinha escolhido [R]; em QuickBooks a regra nova não chega aos antigos [R]. Não achamos reclamação específica de categoria no Mobills ou Organizze. **Lição:** o que a pessoa escolheu nunca muda sozinho.

## 8. Medir

`node 2026-12-30-categorias.js` (com `V=1` mostra cada diferença). Colunas do CSV: grupo; descrição; assunto; categoria; perguntar.

| Grupo | Linhas | Hoje: certas / erradas caladas | Regra nova: certas / erradas / pergunta |
|---|---|---|---|
| Marcas | 94 | 14 / 6 | 93 / 0 / 1 |
| Ramo no nome | 96 | 23 / 1 | 96 / 0 / 0 |
| Escrito à mão | 33 | 24 / 0 | 33 / 0 / 0 |
| Difíceis | 54 | 31 / 17 | 18 / 4 / 32 (32 pedidas) |
| Novas, escritas depois | 60 | 18 / 5 | 52 / 0 / 8 (8 pedidas) |
| **Total** | **337** | **110 / 29** | **292 / 4 / 41** |

**Leia com cuidado:** dicionário e teste têm o mesmo autor. As 277 primeiras deram 230 certas, 11 erradas e 36 perguntas antes dos ajustes; as 60 novas, 32, 1 e 27. Os números da tabela são **depois** de acrescentar as palavras que faltaram, então só servem para não piorar. "Hoje: certas" conta Outros como certo quando o certo era perguntar.
**Quatro erros mantidos de propósito:** "CLINICA DO CELULAR", "HOSPITAL DOS BRINQUEDOS", "CAFE COM LIVROS", "PIX ENVIADO MARIA DO MERCADO EXEMPLO".
**Metas:** errada calada até 2% do CSV; pergunta até 15%. Errar calado é pior que perguntar.
**No uso real, só no aparelho:** contar quantas vezes a pessoa troca o que o app decidiu sozinho, por origem. "Este mês: 86 gastos, 79 separados sozinhos, você corrigiu 2." Nada é enviado.
**Velocidade:** cerca de 0,04 ms por texto no computador [T]. Guardar o resultado por texto (`Map` zerado em `zeraV()`).

## 9. Para programar, em lotes pequenos

**Dados novos**
- `e.co`: quem decidiu. `p` pessoa, `r` regra, `b` banco ou ramo, `d` dicionário, `i` IA. **Sem `co` = não se sabe: nunca mudar sozinho.** Assim, se um aparelho antigo apagar o campo, o pior caso é perguntar.
- `S.crg`: lista de regras `{k:chave,s:'+' ou '-',c:categoria,n:nome mostrado}`, até 600, em `core`. Lista, não objeto: a chave vem de texto do banco. Em `junta3`, reconhecer por `s+k`. Cheia: avisar, nunca apagar. Conferir antes que a versão antiga do app devolve à conta um campo de `core` que ela não conhece.
- `S.cqn`: chave → data em que se cala; limpar vencidos.
- `r.co` e `r.a` na linha da importação. Do banco guardar no lançamento só a decisão, nunca CPF, CNPJ ou nome de terceiros além do texto que já vem.

| Lote | O que entra | Tamanho | Teste que falha hoje |
|---|---|---|---|
| **1. Defeito** | `cartao` só por `x:'fat'` ou à mão, em lançamento importado | P | Débito na farmácia soma no mês: R$ 250, não 200 |
| **2. Nome limpo e dicionário** | `limpa`, `dicio`, `guessCat` nova por palavra inteira; nome limpo no Extrato. Vale só para lançamento novo | M | O CSV inteiro dentro de `logica.js` |
| **3. Quem ensinou** | `e.co`, `S.crg`; `catHist` só com `co:'p'`, `e.kd` antigo ou lançamento feito à mão; chave limpa no lugar do nome idêntico | M | Corrigir "PAG*PADARIA X 01/03" vale para "PADARIA X SAO PAULO BR" |
| **4. Passados** | "Achei categoria melhor para 48 gastos antigos" [Ver] [Mudar 48] [Deixar]; só os que não têm marca da pessoa; Desfazer | P | Nada muda sem tocar |
| **5. Folha do gasto** | Tocar no Extrato: categoria, "Sempre assim", passados com contagem, renomear, ver o dia | M | Pix para pessoa vem com "Sempre" desmarcado |
| **6. Perguntas** | Cartão com 3 lugares, pistas, "Não sei", "Não reconheço" | M | Um lugar aparece uma vez só |
| **7. Banco** | `categoryId`, `payeeMCC`, `cnae`, CPF igual dos dois lados; decidir "Mesma instituição" | M | Sem nenhum desses campos o resultado é o do lote 2 |
| **8. Categorias próprias** | Assunto pelo nome, sugerir Compras e Impostos e taxas, detalhe por assunto | P | Criar "Pets" oferece levar a Cobasi |
| **9. IA e contador** | Botão com prévia; acertos do mês | P | O pedido não tem "R$", data nem nome de pessoa |

Ordem: 1 sozinho e já; 2 e 3 juntos (o dicionário novo sem o 3 perde para o chute antigo guardado); depois 4, 5, 6. O 7 só com uma resposta real conferida.

**Antes e depois**

| Texto do banco | Hoje | Depois |
|---|---|---|
| COMPRA CARTAO DEBITO - DROGASIL | Cartão de crédito, some do total | Saúde |
| MERCADOLIVRE*LOJADOZE 02/03 | Alimentação | Compras (ou Outros, se a pessoa não criar) |
| MERCADO PAGO | Alimentação | Pergunta |
| ENEL DISTRIBUICAO SP | Outros | Contas e serviços |
| UBER * EATS PENDING | Transporte | Alimentação |
| METROPOLE MODAS | Transporte | Compras |
| PIX ENVIADO JOSE DA LUZ | Contas e serviços | Pergunta |
| COBASI 031, com a categoria "Pets" | Outros | Pets |

## Não fazer

- Mudar sozinho o que a pessoa escolheu, ou gastos antigos sem contagem e Desfazer.
- Consultar CNPJ ou nome de loja na internet; mandar lista de gastos para a IA sem mostrar antes.
- Aprender categoria de Pix para pessoa; guardar CPF.
- Perguntar tudo de uma vez, avisar no celular ou bloquear a tela até responder.
- Trocar `e.t` pelo nome limpo: quebra a conferência de repetidos.
- Adivinhar pelo valor ou pela hora. Eles só ajudam a pessoa a lembrar.

## Fontes (30/12/2026)

- **Abertas:** pacote `pluggy-sdk` 0.99.0 (tipos) · https://github.com/MarcusXavierr/cata-centavo (MIT: categorias, MCC e medições em `docs/research/`; é a carteira de uma pessoa) · https://github.com/SergioTTF/budget-loader (Pluggy para Organizze). Se copiar tabela do primeiro, manter o crédito da licença.
- **Pluggy, só resumo:** https://docs.pluggy.ai/docs/transaction-categories · https://docs.pluggy.ai/docs/enrich-api · https://docs.pluggy.ai/reference/merchants-get-by-cnpj
- **Nome na fatura, só resumo:** https://docs.cielo.com.br/ecommerce-cielo/v3.0-en/docs/soft-descriptor · https://dev.softwareexpress.com.br/en/docs/e-sitef/soft-descriptor · https://blog.nubank.com.br/fatura-do-cartao-de-credito-como-identificar-compra/ · https://www.mobills.com.br/blog/cartao-de-credito/como-descobrir-o-estabelecimento-pela-fatura-do-cartao/ · https://www.santander.com.br/blog/esfera/descobrir-estabelecimento-fatura-cartao · https://plusdin.com.br/descobrir-estabelecimento-pela-fatura-do-cartao/
- **Categorias, só resumo:** https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/25598-pof-2017-2018 · https://www.moneytimes.com.br/gasto-medio-mensal-das-familias-e-453-menor-na-area-rural/ · https://www.mobills.com.br/blog/mobills/como-utilizar-o-mobills/
- **Outros apps, só resumo:** https://help.copilot.money/en/articles/8182433-copilot-intelligence-for-spending · https://help.monarch.com/hc/en-us/articles/360048393372 · https://tecnoblog.net/comunidade/t/itau-super-app-estreia-controle-de-gastos/147944 · https://feedback.lunchmoney.app/bugs/p/autocategorization-changes-the-manually-selected-category-when-creating-a-transa · https://aegro.com.br/suporte/financeiro/categoria-sugerida-pelo-historico-na-conciliacao-open-finance/
- **Não abriram:** páginas da Pluggy, IBGE/CONCLA, Reclame Aqui, lojas de aplicativos e ajuda de Mobills, Organizze e Nubank.
