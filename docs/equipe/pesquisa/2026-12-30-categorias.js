// Protótipo de referência da pesquisa 2026-12-30-categorias.md. Não vai para o app como está: é a regra em código, para copiar aos poucos.
// Uso: node 2026-12-30-categorias.js            mede os acertos com 2026-12-30-categorias.csv
//      node 2026-12-30-categorias.js "TEXTO"    mostra como um lançamento é lido
'use strict';
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

// assunto → categoria do app. Os que apontam para 'outros' usam a categoria própria da pessoa, se houver (ver PROPRIA)
const ASS={mercado:'mercado',restaurante:'mercado',delivery:'mercado',padaria:'mercado',
 combustivel:'transporte',corrida:'transporte',publico:'transporte',estacionamento:'transporte',veiculo:'transporte',
 telefone:'contas',luz:'contas',agua:'contas',gas:'contas',assinatura:'contas',seguro:'contas',
 aluguel:'moradia',condominio:'moradia',casa:'moradia',
 farmacia:'saude',consulta:'saude',plano:'saude',academia:'saude',otica:'saude',
 curso:'educacao',livraria:'educacao',
 cinema:'lazer',jogo:'lazer',viagem:'lazer',bar:'lazer',aposta:'lazer',
 compras:'outros',roupa:'outros',eletronico:'outros',beleza:'outros',pet:'outros',taxas:'outros',doacao:'outros'};
// nomes que a pessoa costuma dar a uma categoria própria → assuntos que ela recebe
const PROPRIA={compras:['compras','shopping','roupa','eletronico'],roupa:['roupa','roupas','vestuario','moda'],eletronico:['eletronicos','tecnologia'],beleza:['beleza','cuidados pessoais','cabelo','estetica'],pet:['pet','pets','cachorro','gato','animais'],taxas:['taxas','impostos','tarifas','juros','impostos e taxas'],doacao:['doacao','doacoes','igreja','dizimo'],assinatura:['assinatura','assinaturas','streaming'],viagem:['viagem','viagens'],academia:['academia','esporte','treino'],delivery:['delivery'],restaurante:['restaurante','restaurantes','comer fora'],corrida:['uber','aplicativo'],combustivel:['combustivel','gasolina'],veiculo:['carro','moto'],aposta:['apostas'],jogo:['jogos'],seguro:['seguro','seguros'],casa:['casa','moveis']};

// MARCA: nome conhecido, confiança 3. Frase inteira, por palavra. ~ no fim = começo da palavra (nome cortado)
const MARCA={
 mercado:'carrefour|atacadao|assai|pao de acucar|minuto pao de acucar|extra hiper|hiper extra|extra super|supermercado extra|dia brasil|zaffari|angeloni|supermuffato|super muffato|muffato|savegnago|prezunic|supermercados guanabara|supermercado guanabara|tenda atacado|sonda supermercados|st marche|hirota|oxxo|sams club|makro|fort atacadista|max atacadista|roldao|verdemar|supernosso|super nosso|supermercados mundial|supermercados bh|mateus supermercados|mix mateus|bistek|hortifruti|natural da terra|swift|cobal|sacolao|epa supermercados|mercado extra|comper|nagumo|coop supermercado',
 restaurante:'mcdonald~|mc donald~|arcos dourados|burger king|bk brasil|subway|habib~|bobs|giraffas|outback|spoleto|madero|coco bambu|starbucks|kfc|pizza hut|dominos|domino s|popeyes|china in box|fogo de chao|cacau show|kopenhagen|chiquinho sorvetes|bacio di latte|jeronimo burger|frango assado|rei do mate|casa do pao de queijo|the best acai',
 delivery:'ifood|ifd|rappi|99food|99 food|ze delivery|aiqfome|uber eats|ubereats|james delivery|keeta',
 combustivel:'ipiranga|petrobras|shell|auto posto|abastece ai|shell box|posto br|graal combustiveis',
 corrida:'uber|uberrides|99app|99 app|99pop|99 pop|99 tecnologia|99taxi|99 taxi|cabify|indrive|blablacar|lady driver',
 publico:'bilhete unico|sptrans|cptm|metrorio|metro sp|supervia|riocard|jae|cartao bom|bhbus|urbs|vlt|brt|autopass|buser',
 estacionamento:'estapar|indigo estacion~|sem parar|conectcar|veloe|move mais|taggy|zona azul|zul digital|autopista|ecovias|ccr|autoban|arteris|ecopistas|estaciona~|park shopping estac~|multipark|netpark|sinal park',
 veiculo:'localiza|movida|unidas|detran|ipva|dpvat|porto seguro auto|dpaschoal|pneustore|webmotors|licenciamento',
 telefone:'vivo|claro|tim|oi fibra|oi movel|telefonica|net servicos|sky brasil|algar|brisanet|desktop internet|nextel|correios celular',
 luz:'enel|cemig|copel|cpfl|light servicos|light sa|equatorial|coelba|celpe|cosern|neoenergia|celesc|energisa|edp|elektro|rge|ceee|eletropaulo|amazonas energia',
 agua:'sabesp|copasa|sanepar|cedae|embasa|compesa|cagece|caesb|corsan|casan|saneago|aguas do rio|saae|dmae|brk ambiental|semae',
 gas:'comgas|naturgy|ultragaz|liquigas|supergasbras|copagaz|nacional gas|bahiagas|compagas|sulgas',
 assinatura:'netflix|spotify|disney|disney plus|hbo|hbo max|globoplay|prime video|amazon prime|amazonprime~|paramount|crunchyroll|deezer|youtube|youtubepremium|telecine|premiere|apple com bill|apple com|icloud|google one|google storage|microsoft|office 365|adobe|canva|chatgpt|openai|anthropic|claude ai|dropbox|linkedin|kindle unlimited|audible|tinder|bumble|meli mais|nordvpn|notion|zoom us|google play|wellhub assinatura',
 seguro:'porto seguro|azul seguros|tokio marine|mapfre|hdi seguros|allianz seguros|youse|caixa seguradora|bradesco seguros|brasilseg|suhai|zurich|liberty seguros|prudential|metlife',
 aluguel:'quinto andar|quintoandar|loft imoveis|airbnb aluguel',
 casa:'leroy merlin|telhanorte|telha norte|c c casa|tok stok|tokstok|mobly|madeira madeira|madeiramadeira|camicado|ferreira costa|etna|havan casa|cassol centerlar|obramax|sodimac|todimo',
 farmacia:'drogasil|droga raia|drogaraia|raia drogasil|drogaria sao paulo|drogaria pacheco|drogarias pacheco|pague menos|panvel|araujo drogaria|drogaria araujo|drogaria araujo|venancio drogaria|drogaria venancio|ultrafarma|onofre|farmacias nissei|farmacia nissei|preco popular|extrafarma|drogal|farmacias app|sao joao farmacias|farmacias sao joao',
 consulta:'fleury|dasa|hermes pardini|delboni|lavoisier|sabin|a mais medicina|hospital einstein|doctoralia|dr consulta|dr cons|oral sin|odontocompany|sorridents|orthopride',
 plano:'unimed|hapvida|amil|sulamerica saude|bradesco saude|notredame|gndi|prevent senior|odontoprev|qualicorp|porto saude|cassi|geap',
 academia:'smartfit|smart fit|bluefit|blue fit|bio ritmo|bodytech|selfit|panobianco|skyfit|sky fit|gympass|wellhub|totalpass|just fit|academia gaviota~',
 otica:'oticas carol|oticas diniz|otica diniz|chilli beans|fototica|lenscope',
 curso:'alura|udemy|coursera|hotmart|eduzz|kiwify|domestika|descomplica|estacio de sa|anhanguera|unopar|uninter|unip|uninove|puc|fiap|mackenzie|senac|senai|wizard|ccaa|cultura inglesa|kumon|duolingo|cna idiomas|fisk|rocketseat|gran cursos|estrategia concursos|qconcursos',
 livraria:'saraiva|livraria cultura|livraria leitura|livraria da vila|estante virtual|kalunga|companhia das letras',
 cinema:'cinemark|cinepolis|kinoplex|uci cinemas|cinesystem|ingresso com|ingresso rapido|sympla|eventim|ticketmaster|ticket360|ticketmaster|shotgun|clube ingresso',
 jogo:'steam|steamgames|playstation|psn|xbox|nintendo|riot games|blizzard|epic games|roblox|garena|supercell|nuuvem|twitch',
 viagem:'latam|gol linhas|voegol|gollog|azul linhas|voeazul|smiles|decolar|booking|airbnb|cvc|hurb|123milhas|maxmilhas|hoteis com|clickbus|accor|ibis|localhost hostel|trivago|expedia|queropassagem',
 aposta:'betano|bet365|sportingbet|blaze|superbet|kto|esportes da sorte|betnacional|novibet|loterias caixa|loterias online|loteria~|loterica|estrelabet|pixbet|betfair',
 compras:'mercadolivre|mercado livre|mercado livr~|mercadolivr~|shopee|shein|aliexpress|amazon|amazon marketplace|amzn|magalu|magazine luiza|casas bahia|ponto frio|americanas|havan|temu|submarino|enjoei|olx|kabum|fast shop|lojas mel|daiso|miniso|elo7|le biscuit|casa e video|polishop|ri happy|decathlon|centauro|netshoes|correios|imaginarium',
 roupa:'renner|riachuelo|cea|c a modas|marisa|zara|hering|pernambucanas|arezzo|havaianas|adidas|nike|puma|reserva|farm rio|youcom|vivara|pandora|melissa|dafiti|insider store|hope lingerie|schutz|usaflex|studio z|besni|torra torra|lupo|calvin klein|levis',
 eletronico:'dell|samsung|apple store|iplace|xiaomi|motorola|terabyteshop|pichau|lenovo',
 beleza:'boticario|o boticario|natura|sephora|quem disse berenice|mac cosmeticos|epoca cosmeticos|beleza na web|avon|eudora|granado|loccitane|ikesaki|espaco laser|espacolaser',
 pet:'petz|cobasi|petlove|petland',
 taxas:'iof|cef matriz|receita federal|darf|gps inss|tesouro nacional|serasa|juros de mora|juros rotativo|encargos|multa por atraso|anuidade|anuidade diferenciada|tarifa bancaria|tarifa|cesta de servicos|cesta servicos|pacote de servicos|manutencao de conta|seguro cartao protegido|gru|simples nacional|das mei|cheque especial|juros cheque especial',
 doacao:'medicos sem fronteiras|unicef|aacd|greenpeace|vakinha|cruz vermelha|catarse|apoia se'
};
// PALAVRA: descreve o ramo, confiança 2. A primeira da lista ganha quando há duas (a ordem importa)
const PALAVRA=[
 ['farmacia','farmacia|farmacias|drogaria|drogarias|droga~|farma~|manipulacao|remedio|remedios'],
 ['pet','pet shop|petshop|pet|veterinari~|clinica vet|racao|banho e tosa|casa de racao|agropecuaria'],
 ['otica','otica|oticas|oculos'],
 ['consulta','dentista|odonto~|clinica|hospital|laboratorio|medic~|fisioter~|psicolog~|exame|exames|consulta|consultorio|ortodont~|dermato~|saude|hospitais|ortoped~|oftalmo~|cardiolog~|pediatr~|nutricionista|terapia|psicoterapia|vacina~'],
 ['academia','academia|fitness|crossfit|cross fit|pilates|natacao|yoga|box cross~|personal trainer|futebol|society|quadra|artes marciais|jiu jitsu'],
 ['beleza','barbearia|barbeiro|barber|barber shop|salao|cabeleir~|manicure|estetica|cosmetic~|perfum~|esmalteria|depilacao|studio de beleza|sobrancelha~|unhas|cabelo|corte de cabelo'],
 ['casa','material de construcao|materiais de construcao|materiais para construcao|construcao|constru~|ferragens|ferragista|moveis|moveis planejados|colchoes|colchao|decoracao|tintas|madeireira|marceneiro|pedreiro|encanador|eletricista|vidracaria|floricultura|utilidades domesticas|diarista|chaveiro|tapetes|cortinas|lavanderia|dedetizacao|gesseiro|faxina|faxineira'],
 ['combustivel','posto|postos|gasolina|etanol|diesel|combustivel|combustiveis|combust~|abastecimento|derivados de petroleo'],
 ['estacionamento','estacion~|parking|car park|pedagio|pedagios|concessionaria da rodovia|rodovia|rodovias|valet|rotativo|garagem'],
 ['veiculo','mecanica|oficina|auto center|autocenter|auto pecas|autopecas|autoeletric~|borracharia|pneus|lava rapido|lava jato|lavajato|funilaria|despachante|multa de transito|motopecas|moto pecas|auto eletrica|estetica automotiva|troca de oleo|aluguel de carro'],
 ['publico','metro|onibus|bilhete|vale transporte|passagem de onibus|recarga transporte|transporte urbano|trem|bilhetagem|transporte|passagem|viacao|rodoviaria'],
 ['corrida','taxi|radio taxi|mototaxi|corrida de app'],
 ['delivery','delivery|marmita~|quentinha~'],
 ['restaurante','restaurante|restaur~|rest|churrascaria|churrasc~|pizzaria|pizza~|lanchonete|lanches|lanche|lanch~|hamburgueria|burger|burguer|hamburguer|sushi|temakeria|temaki|sorveteria|sorvete~|acai|cafeteria|cafe|cafes|bistro|cantina|pastelaria|pastel|esfiha~|espetinho~|espetaria|gastronomia|food|foods|self service|galeteria|cozinha|refeicao|refeicoes|almoco|jantar|comida|gelateria|creperia|tapiocaria|doceria|confeitaria|doces|bolos|docinhos|grill|steakhouse|pub e restaurante|comida japonesa|rodizio|agua de coco|coco gelado|yakissoba|espetos|petiscaria|salgados|salgaderia'],
 ['padaria','padaria|padarias|panificadora|panific~|paes|pao|pao quente|boulangerie'],
 ['mercado','supermercado|supermercados|supermerc~|hipermercado|minimercado|mini mercado|mercadinho|mercearia|merceari~|atacadista|atacado|atacarejo|acougue|casa de carnes|carnes|frigorifico|frios|laticinios|quitanda|hortifrut~|horti~|verduras|feira|feira livre|peixaria|emporio|adega|bebidas|distribuidora de bebidas|mercado|mercados|merc|supermarket|market|super center|hiper center|conveniencia|loja de conveniencia|conveniencia do posto|posto conveniencia|armazem|alimentos|produtos naturais'],
 ['condominio','condominio|condominios|cond|taxa condominial'],
 ['aluguel','aluguel|locacao de imovel|imobiliaria|imobiliar~|imoveis|iptu|financiamento imobiliario|prestacao da casa|habitacao'],
 ['luz','conta de luz|energia|energia eletrica|eletrica|eletricidade'],
 ['agua','conta de agua|agua e esgoto|saneamento|aguas'],
 ['gas','gas de cozinha|botijao|gas natural|conta de gas|gas e agua'],
 ['telefone','internet|telecom~|fibranet|telefone|celular|fibra|banda larga|recarga|recarga de celular|provedor|plano movel|conta de telefone|telefonia'],
 ['plano','plano de saude|plano odontologico|convenio medico'],
 ['seguro','seguro|seguros|seguradora|corretora de seguros'],
 ['curso','faculdade|universidade|universitario|bercario|colegio|escola|creche|curso|cursos|idiomas|ensino|educacao|educacional|mensalidade escolar|mensalidade|matricula|autoescola|auto escola|vestibular|pos graduacao|concurso|aula|aulas'],
 ['livraria','livraria|livros|livro|papelaria|sebo|banca de jornal|banca de jornais|jornais|revistaria'],
 ['cinema','cinema|cine|teatro|show|shows|ingresso|ingressos|museu|parque|parque aquatico|clube|boliche|eventos|festival|zoologico|karaoke|balada|casa noturna|escola de samba'],
 ['viagem','hotel|hoteis|pousada|hostel|resort|camping|turismo|viagem|viagens|passagens aereas|linhas aereas|aereas|aeroporto|duty free'],
 ['jogo','jogo|jogos|games|game'],
 ['aposta','aposta|apostas|bet|loteria|loterica|mega sena'],
 ['bar','bar|boteco|botequim|chopp|choperia|cervejaria|pub|bar do|bar da'],
 ['roupa','roupas|roupa|modas|moda|calcados|relojoaria|sapataria|vestuario|confeccoes|boutique|joalheria|tenis|bijuterias|bolsas|lingerie|brecho|costureira|uniformes'],
 ['eletronico','informatica|eletronicos|celulares|assistencia tecnica|games store'],
 ['assinatura','assinatura|streaming|premium|mensal app'],
 ['taxas','imposto|impostos|multa|juros|taxa|cartorio|tributos|prefeitura|pagamento de tributos'],
 ['doacao','igreja|dizimo|oferta igreja|doacao|paroquia|ong|comunidade evangelica'],
 ['compras','presente|presentes|brinquedos|variedades|bazar|importados|utilidades|tabacaria|armarinho|aviamentos|comercio de presentes|embalagens|artigos para festas|artesanato|festa']
];
// só vale se for o texto inteiro: palavra curta que também é sobrenome, bairro ou outra coisa
const EXATO={luz:'luz',agua:'agua',gas:'gas',net:'telefone',oi:'telefone',dia:'mercado',extra:'mercado',big:'mercado',mundial:'mercado',guanabara:'mercado',c6:'',onibus:'publico',carro:'veiculo',casa:'casa',dell:'eletronico',natura:'beleza'};

// marca que também é palavra comum ou nome: confiança 2 e perde para qualquer palavra de ramo
const FRACA=new Set('claro|vivo|tim|natura|reserva|puma|marisa|melissa|pandora|smiles|steam|blaze|unidas|movida|mobly|swift|premiere|notion|canva|sabin|graal|jae|urbs|coop|pichau|azul|shell|unip|puc|ibis|etna|notredame|cassi'.split('|'));
const compila=()=>{const M=new Map(),P=new Map(),poe=(s,a,cf,o)=>{s=s.trim();if(!s)return;if(s.endsWith('~')){const q=s.slice(0,-1).split(' '),i=q[q.length-1].slice(0,3);P.set(i,(P.get(i)||[]).concat([[q,a,cf,o]]));return}if(!M.has(s))M.set(s,[a,cf,o])};
 for(const a in MARCA)MARCA[a].split('|').forEach(s=>FRACA.has(s)?poe(s,a,2,90):poe(s,a,3,0));PALAVRA.forEach(([a,l],i)=>l.split('|').forEach(s=>poe(s,a,2,i+1)));return{M,P}},DIC=compila();
// frase mais longa ganha; empate: marca antes de palavra; depois a ordem de PALAVRA
function dicio(txt){const W=txt.split(' ').filter(Boolean);if(W.length===1&&EXATO[txt]!==undefined)return EXATO[txt]?{a:EXATO[txt],cf:2,por:txt}:null;let B=null;
 const nota=(n,[a,cf,o],por)=>{const z=[cf,n,-o];if(!B||z[0]>B.z[0]||z[0]===B.z[0]&&(z[1]>B.z[1]||z[1]===B.z[1]&&z[2]>B.z[2]))B={a,cf,por,z}};
 for(let i=0;i<W.length;i++){for(let n=Math.min(5,W.length-i);n>0;n--){const s=W.slice(i,i+n).join(' ');if(DIC.M.has(s))nota(n,DIC.M.get(s),s)}
  for(const[q,a,cf,o]of DIC.P.get(W[i].slice(0,3))||[]){const n=q.length,j=i-n+1;if(j>=0&&W[i].startsWith(q[n-1])&&q.slice(0,-1).every((w,k)=>w===W[j+k]))nota(n,[a,cf,o],W.slice(j,i+1).join(' '))}}
 // nome cortado no limite da fatura: a última palavra com 5 letras ou mais é o começo de uma palavra de ramo
 if(!B&&W.length>1){const u=W[W.length-1];if(u.length>=5)for(const[s,x]of DIC.M)if(x[1]===2&&s.startsWith(u)&&!s.includes(' ')){nota(1,x,u);break}}
 return B&&{a:B.a,cf:B.cf,por:B.por}}

const CIDADE='sao paulo|rio de janeiro|belo horizonte|brasilia|salvador|fortaleza|curitiba|recife|porto alegre|manaus|belem|goiania|guarulhos|campinas|sao luis|maceio|campo grande|teresina|joao pessoa|natal|aracaju|cuiaba|florianopolis|vitoria|porto velho|macapa|boa vista|rio branco|palmas|osasco|santo andre|sao bernardo|sao bernardo do campo|sao caetano|sorocaba|ribeirao preto|santos|niteroi|uberlandia|contagem|juiz de fora|joinville|londrina|maringa|blumenau|caxias do sul|barueri|jundiai|feira de santana|duque de caxias|nova iguacu|sao goncalo|piracicaba|bauru|sao jose dos campos|vila velha|olinda|betim|diadema|maua|cotia|cascavel|pelotas|canoas|anapolis|franca|taubate|limeira|praia grande|sao jose'.split('|').sort((a,b)=>b.length-a.length);
const UF=/ (ac|al|am|ap|ba|ce|df|es|go|ma|mg|ms|mt|pa|pb|pe|pi|pr|rj|rn|ro|rr|rs|sc|se|sp|to)$/;
const INTERM=/^(pag|pg|mp|pagseguro|pagbank|mercadopago|mercado ?pago|mercpago|picpay|sumup|stone|ton|cielo|rede|getnet|zp|iug|iugu|htm|hotmart|edz|eduzz|kiwify|ec|ebn|ebanx|dl|dlocal|paypal|pp|sp|vindi|asaas|pagar ?me|infinitepay|infinite|yapay|zoop|appmax|vtex|safrapay|granito|adyen) ?\*+ ?/;
const SOINT=/^(pag|pg|mp|pagseguro( internet)?|pagbank|mercado ?pago( instituicao de pagamento)?|picpay( servicos)?|sumup|stone( pagamentos)?|ton|cielo|rede|getnet|iugu|ebanx|dlocal|paypal|vindi|asaas|pagar ?me( pagamentos)?|infinitepay|yapay|zoop)$/;
const EMPRESA=/\b(ltda|me|mei|epp|eireli|s a|sa|cia|comercio|com|servicos|industria|associacao|instituto|loja|distribuidora|digital|pagamentos|tecnologia)\b/;
// texto do banco → {p:nome para buscar, k:chave do comércio, n:nome bonito, pix, bol, int:intermediário, doc:'pessoa'|'empresa'|'', parc}
function limpa(t){const o={pix:false,bol:false,int:'',doc:'',parc:''};let s=norm(t).replace(/[–—]/g,'-').replace(/\s+/g,' ').trim(),m;
 if(/\b\d{2}\.?\d{3}\.?\d{3}\/\d{4}-?\d{2}\b/.test(s))o.doc='empresa';else if(/(\*{3}|\b\d{3})\.\d{3}\.\d{3}-(\*{2}|\d{2})/.test(s))o.doc='pessoa';
 s=s.replace(/\b\d{2}\.?\d{3}\.?\d{3}\/\d{4}-?\d{2}\b/g,' ').replace(/(\*{3}|\b\d{3})\.\d{3}\.\d{3}-(\*{2}|\d{2})/g,' ').replace(/\s+/g,' ').trim();
 if(m=s.match(/(?:\bparc(?:ela)?\.? ?|\(| )(\d{1,2}) ?(?:\/| de ) ?(\d{1,2})\)?$/)){if(+m[2]>1&&+m[1]<=+m[2])o.parc=+m[1]+'/'+ +m[2];s=s.slice(0,m.index).trim()}
 s=s.replace(/\b\d{2}\/\d{2}(\/\d{2,4})?\b/g,' ').replace(/\b\d{1,2}[:h]\d{2}(:\d{2})?\b/g,' ').replace(/\s+/g,' ').trim();
 for(let i=0;i<4;i++){const a=s;
  if(m=s.match(/^(transferencia (enviada|recebida|realizada)( pelo| via| por)? pix|transf(erencia)?\.? pix|pix[ -]+(enviado|recebido|transf(erencia)?|qrs|qr ?code( (estatico|dinamico))?|pgto|pagamento|pago|des|emitido|cred|deb|envi|estatico|dinamico|saque)|pagamento (de |com |via )?pix( qr ?code)?|envio pix|compra (com |no |via )?pix|pix)(?![a-z])[ :*-]*(para |a |de |p\/ ?)?/)){o.pix=true;s=s.slice(m[0].length)}
  else if(m=s.match(/^(pagamento (de |do )?(boleto|titulo|conta|fornecedor)( efetuado| pago)?|(pag|pgto|pagto)\.? ?(de )?(boleto|titulo|conta|tit)( banco)?|boleto( pago)?|(debito|deb)\.? ?(automatico|aut|autom)\.?( de| da| do)?|conv(enio)?)[ :*-]+/)){o.bol=true;s=s.slice(m[0].length)}
  else if((m=s.match(/^(compra (no |com |de |a )?(cartao|debito|deb|credito|cred|elo|visa|master(card)?|nacional|internacional|online|a vista|aprovada|eletronica|maestro)([ -]+(de )?(debito|credito|elo|visa|master(card)?|maestro|nacional|a vista))*|cartao (de )?(debito|credito)|comp(ra)? (elo|visa|master|maestro)( debito| credito)?|visa electron|redeshop|rshop|debito visa|debito( em conta)?|compra|pagamento efetuado|pagamento para)[ :*-]+/))&&s.length>m[0].length)s=s.slice(m[0].length);
  else if((m=s.match(INTERM))&&s.length>m[0].length){o.int=m[1];s=s.slice(m[0].length)}
  if(s===a)break}
 s=s.replace(/^\d{4,14}[ -]+(?=[a-z])/,'').replace(/[*_|#;:,()"'´`]+/g,' ').replace(/[.\/&+-]+/g,' ').replace(/\s+/g,' ').trim();
 s=s.replace(/ (loja|lj|filial|fil|pdv|unid|final|cartao final|ag|n|nr|no) ?\d{1,6}\b/g,' ').replace(/\b\d{5,}\b/g,' ').replace(/(?<=[a-z]{3,} )\d{1,4}$/,'').replace(/\s+/g,' ').trim();
 s=s.replace(/ (br|bra|brasil)$/,'');o.p=s.replace(/ (ltda|epp|eireli|mei|me|s a|sa|cia)$/,'');
 let k=s.replace(UF,'');for(const c of CIDADE)if(k.endsWith(' '+c)){const r=k.slice(0,-c.length-1),d=dicio(r);if(r.length>=4&&(r.includes(' ')||d&&d.cf===3||!d))k=r;break}
 for(let i=0;i<3;i++)k=k.replace(/ (ltda|epp|eireli|mei|me|s a|sa|cia)$/,'');
 k=k.replace(/ \d{1,4}$/,'');if(/^[\d ]*$/.test(k))k='';
 o.emp=o.doc==='empresa'||EMPRESA.test(s);o.k=k.trim();const mi=/^(de|da|do|das|dos|e|em|com|para)$/,si=/^(bk|br|cpfl|edp|kfc|rge|cna|puc|unip|psn|iof|ipva|iptu|tim|cvc|ccr|sp|cptm)$/;o.n=o.k.split(' ').map((w,i)=>mi.test(w)&&i?w:si.test(w)?w.toUpperCase():w.charAt(0).toUpperCase()+w.slice(1)).join(' ');return o}
// Pix para gente: só letras, de 2 a 6 palavras, sem sinal de empresa e sem marca ou ramo no nome. Marca ou palavra que também é nome de gente não conta como sinal
const NOMES=new Set('marisa|melissa|tim|pandora|claro|ferreira costa|natura|reserva|zara|dell|puma|vivo|paes|feira|park|azul|gol|hering|sabin|levis|porto|rosa|clara|araujo|madeira|pao'.split('|'));
const ehPessoa=o=>{if(o.doc==='pessoa')return true;if(!o.pix||o.emp||!/^[a-z]{2,}( [a-z]+){1,5}$/.test(o.k))return false;const d=dicio(o.p);return!d||NOMES.has(d.por)};

/* Pluggy: categoryId → assunto. '' = vago, passa adiante. Taxonomia lida em projeto aberto (ver o documento) */
const PLG={'08000000':'compras','02010000':'taxas','02020000':'taxas','02030001':'aluguel','02030002':'veiculo','02030003':'curso','06020000':'','07010000':'telefone','07020000':'curso','07030000':'academia','07040000':'cinema','08010000':'compras','08020000':'eletronico','08030000':'pet','08040000':'roupa','08050000':'compras','08060000':'livraria','08070000':'compras','08080000':'livraria','09000000':'assinatura','09010000':'jogo','09020000':'assinatura','09030000':'assinatura','10000000':'mercado','11000000':'restaurante','11010000':'restaurante','11020000':'delivery','12000000':'viagem','13000000':'doacao','14000000':'aposta','15000000':'taxas','16000000':'taxas','17000000':'casa','17010000':'aluguel','17020001':'agua','17020002':'luz','17020003':'gas','17020000':'luz','17030000':'casa','17040000':'aluguel','18000000':'consulta','18020000':'farmacia','18030000':'otica','19000000':'publico','19010000':'corrida','19020000':'publico','19030000':'veiculo','19050000':'veiculo','19050001':'combustivel','19050002':'estacionamento','19050003':'estacionamento','20000000':'seguro','200300000':'plano','21000000':'cinema'};
function pluggy(id){id=String(id||'');for(const k of[id,id.slice(0,4)+'00000',id.slice(0,4)+'0000',id.slice(0,2)+'000000'])if(PLG[k]!==undefined)return PLG[k];return''}
/* MCC (creditCardMetadata.payeeMCC): só códigos claros */
const MCC={4111:'publico',4112:'publico',4121:'corrida',4131:'publico',4511:'viagem',4722:'viagem',4784:'estacionamento',4812:'telefone',4814:'telefone',4899:'assinatura',4900:'luz',5200:'casa',5211:'casa',5251:'casa',5300:'mercado',5311:'compras',5331:'compras',5411:'mercado',5422:'mercado',5451:'mercado',5462:'padaria',5533:'veiculo',5541:'combustivel',5542:'combustivel',5621:'roupa',5651:'roupa',5661:'roupa',5691:'roupa',5699:'roupa',5712:'casa',5722:'eletronico',5732:'eletronico',5812:'restaurante',5813:'bar',5814:'restaurante',5815:'assinatura',5816:'jogo',5912:'farmacia',5921:'mercado',5941:'compras',5942:'livraria',5943:'livraria',5945:'compras',5977:'beleza',5995:'pet',7011:'viagem',7230:'beleza',7512:'veiculo',7523:'estacionamento',7538:'veiculo',7832:'cinema',7922:'cinema',7995:'aposta',7997:'academia',8011:'consulta',8021:'consulta',8043:'otica',8062:'consulta',8071:'consulta',8099:'consulta',8211:'curso',8220:'curso',8299:'curso',8398:'doacao',8661:'doacao',9311:'taxas'};
/* CNAE (merchant.cnae): começo do código, do mais longo para o mais curto */
const CNAE={'4711':'mercado','4712':'mercado','4721':'padaria','4722':'mercado','4723':'mercado','4724':'mercado','4729':'mercado','4731':'combustivel','4732':'veiculo','4530':'veiculo','4520':'veiculo','474':'casa','4751':'eletronico','4752':'eletronico','4753':'eletronico','4754':'casa','4759':'casa','4761':'livraria','4763':'compras','4771':'farmacia','4772':'beleza','4773':'consulta','4774':'otica','4781':'roupa','4782':'roupa','4783':'roupa','4784':'gas','4713':'compras','4789':'','4912':'publico','4921':'publico','4922':'viagem','4923':'corrida','511':'viagem','5221':'estacionamento','5223':'estacionamento','551':'viagem','561':'restaurante','562':'restaurante','5914':'cinema','61':'telefone','351':'luz','352':'gas','360':'agua','65':'seguro','655':'plano','6821':'aluguel','6822':'aluguel','75':'pet','7711':'veiculo','7911':'viagem','85':'curso','86':'consulta','90':'cinema','9200':'aposta','9313':'academia','932':'cinema','9491':'doacao','9602':'beleza','9609':'','84':'taxas'};
function cnae(c){c=String(c||'').replace(/\D/g,'');for(let n=4;n>1;n--)if(CNAE[c.slice(0,n)]!==undefined)return CNAE[c.slice(0,n)];return''}

/* decisão. x: {pl,mcc,cnae} do banco · R: regras da pessoa [{k,c,n}] · H: respostas anteriores Map(chave → [categorias, da mais nova]) · U: categorias próprias [{k,n}]
   volta {c:categoria,a:assunto,cf:0 a 3,por:origem,perg:pergunta?} */
function decide(t,x,R,H,U){x=x||{};U=U||[];const o=limpa(t),cat=a=>{const b=ASS[a];for(const u of U){const n=norm(u.n);if((PROPRIA[a]||[]).includes(n))return u.k}if(['roupa','eletronico'].includes(a))for(const u of U)if(PROPRIA.compras.includes(norm(u.n)))return u.k;return b},da=(a,cf,por)=>({c:cat(a),a,cf,por,o,perg:cf<2});
 const d=ehPessoa(o)?null:dicio(o.p);if(d&&d.cf===3){o.k=d.por;o.n=d.por.replace(/(^| )[a-z]/g,x=>x.toUpperCase())} // marca conhecida: a marca é a chave (todas as corridas de um app, todas as lojas da rede)
 const r=(R||[]).filter(r=>r.k===o.k||r.tem&&(' '+o.k+' ').includes(' '+r.k+' ')).sort((a,b)=>b.k.length-a.k.length)[0];if(r)return{c:r.c,cf:3,por:'regra',o,perg:false};
 const h=H&&H.get(o.k);if(h&&h.length&&!ehPessoa(o)){const n=h.slice(0,5),q=n.filter(c=>c===n[0]).length;return{c:n[0],cf:q/n.length>=.8?3:1,por:'antes',o,perg:q/n.length<.8}}
 for(const u of U){const n=norm(u.n).trim();if(n.length>2&&(' '+o.p+' ').includes(' '+n+' '))return{c:u.k,cf:2,por:'categoria',o,perg:false}}
 if(SOINT.test(o.k)||!o.k)return{c:'outros',cf:0,por:'intermediario',o,perg:true};
 if(d&&d.cf===3)return da(d.a,3,'marca');
 const p=pluggy(x.pl);if(p)return da(p,2,'banco');const q=MCC[x.mcc]||cnae(x.cnae);if(q)return da(q,2,'ramo');
 if(d)return da(d.a,2,'palavra');
 if(ehPessoa(o))return{c:'outros',cf:0,por:'pessoa',o,perg:true};
 if(/^(htm|hotmart|edz|eduzz|kiwify)$/.test(o.int))return da('curso',1,'plataforma');
 return{c:'outros',cf:0,por:'nada',o,perg:true}}

if(typeof module!=='undefined')module.exports={norm,limpa,dicio,decide,pluggy,cnae,MCC,ASS,MARCA,PALAVRA,EXATO,PLG,ehPessoa};
if(require.main===module){const fs=require('fs'),path=require('path'),arg=process.argv.slice(2).join(' ');if(arg){const r=decide(arg);console.log(r);process.exit()}
 // o que o app faz hoje (KW e guessCat de 30/12/2026), para comparar
 const KW=[[/alug|condom|iptu|moradia/,'moradia'],[/mercad|ifood|restaur|padar|feira|lanche|comida|delivery/,'mercado'],[/uber|onibus|metro|gasolin|combust|estacion|transporte|bilhete|pedagio/,'transporte'],[/internet|luz|energia|agua|celular|telefone|streaming|netflix|spotify|assinatura|\bgas\b/,'contas'],[/farmac|medic|plano de saude|dentist|academia|exame/,'saude'],[/curso|faculdade|escola|livro|mensalidade/,'educacao'],[/cinema|show|viagem|festa|lazer|jogo|\bbar\b/,'lazer'],[/cartao|fatura/,'cartao']],velho=t=>{const n=norm(t);for(const[r,c]of KW)if(r.test(n))return c;return'outros'};
 const L=fs.readFileSync(path.join(__dirname,'2026-12-30-categorias.csv'),'utf8').trim().split(/\r?\n/).slice(1).map(l=>{const[g,t,a,c,p]=l.split(';');return{g,t,a,c,p:p==='sim'}}),Q={};
 for(const l of L){const r=decide(l.t),z=Q[l.g]=Q[l.g]||{n:0,hoje:0,hojeErra:0,certo:0,erra:0,perg:0,pc:0},v=velho(l.t),aok=l.a===''||r.a===l.a;z.n++;if(v===l.c&&(v!=='outros'||l.p||l.c!=='outros'))z.hoje++;if(v!=='outros'&&v!==l.c)z.hojeErra++;
  if(r.perg){z.perg++;if(l.p)z.pc++}else if(r.c===l.c&&aok&&!l.p)z.certo++;else z.erra++;
  if(process.env.V&&(r.perg!==l.p||!r.perg&&(r.c!==l.c||!aok)))console.log(l.g,'|',l.t,'| esperado',l.c,l.a,l.p?'perguntar':'','| veio',r.c,r.a||'',r.por,r.perg?'perguntar':'','| chave',r.o.k)}
 const T=Object.values(Q).reduce((a,b)=>{for(const k in b)a[k]=(a[k]||0)+b[k];return a},{});Q.total=T;console.table(Q)}
