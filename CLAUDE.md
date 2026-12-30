# Life+

App pessoal de saúde, dinheiro e projetos, em português do Brasil. PWA estático publicado pelo GitHub Pages a partir da `main`: **o que entra na `main` vai para o celular das pessoas**.

## Norte do produto

O Life+ **toma conta do pensar**: decide, calcula, lembra e propõe; a pessoa só executa. Ao mesmo tempo, **tudo o que o app decide pode ser mudado à mão**. Toda mudança responde a três perguntas:

1. Tira uma decisão ou uma conta da cabeça da pessoa? (o melhor padrão já vem pronto)
2. Mostra o porquê em uma frase e deixa trocar, recusar ou desfazer?
3. Funciona sem IA, sem conta e sem internet? (a IA melhora, nunca é pré-requisito)

## Arquitetura

- `index.html`: o app inteiro (CSS, ícones, dados e JavaScript puro, sem compilação nem dependências). Muitas linhas são longas: procure com `grep -n` e corte com `cut -c`; não leia o arquivo todo.
- `/* ===== nome ===== */` marca as seções (`grep -nE '^/\* =+' index.html`). No fim há um comentário `REGISTRO DE MELHORIAS` com tudo o que já foi feito e decidido: consulte antes de propor algo.
- `S` são os dados salvos; `V` é o estado da tela; `go({...})` muda de tela; `render()` redesenha tudo; `act(fn,msg)` altera os dados com Desfazer; `save()` grava.
- **Campo novo em `S`** entra em `blank()` e é validado em `normalize()`; a sincronização o leva sozinha na parte `core`. Se crescer com o tempo (um registro por dia), vai para a parte `reg` (veja `bodies()`), nunca para `core`.
- **Sincronização**: `apply()` junta três versões (`junta3(base, minha, deles)`), nunca substitui. A base fica em `life-base`. A conta grava cada parte como texto em documentos `v4-…`, porque o Firestore recusa lista dentro de lista. Mudou algo aqui? Rode os testes "conta" de `logica.js`.
- **Várias pessoas**: função que espera (rede, arquivo, microfone) e depois mexe em `S`, `V` ou no aparelho usa `const eu=deQuem()` antes e `if(!eu())return` depois. Memória fora de `S` e `V` é zerada em `zeraV()`. Rode os testes "duas pessoas".
- `sw.js` guarda o app para uso sem internet. `mov/` tem os vídeos dos exercícios (não renomear sem mudar o nome no app). `widgets/` tem ícones e manifestos dos widgets (`?w=ID`).

## Regras

- **Nunca perder dados**: nada de apagar, encurtar ou mudar formato de dado salvo sem migração testada em `normalize()`.
- Tudo que vem da pessoa, da IA, de arquivo ou da rede passa por `esc()` antes de virar HTML; dentro de `onclick`, use índice nunca o texto cru.
- Só serviços gratuitos. Chaves ficam no aparelho da pessoa, nunca no código (o repositório é público). Nenhum dado pessoal real em código, teste, documento ou commit.
- Textos curtos, em português simples. Sem botões redundantes. Funciona de 320 px para cima, claro e escuro, com teclado e leitor de tela.
- Saúde e dinheiro: número vem de fonte confiável e citada em `docs/equipe/pesquisa/`; o app sugere, não diagnostica nem promete resultado.
- Decisões do dono que não se desfazem sem pedido: a cruz do Início (Alimentação, Treino, Overview, Planejar, Projetos), IA no topo de cada página, calendários logo abaixo dela, a IA propõe e a pessoa confirma, "Paguei" pergunta a conta, bonecos 3D com fundo branco, sem fotos de comida.

## Testes

```
node ferramentas/testes/tudo.js             # tudo em paralelo (menos de 1 minuto)
node ferramentas/testes/telas.js --so agua --fotos PASTA   # telas com "agua" no nome, com imagens
node ferramentas/testes/logica.js            # regras de cálculo e defeitos já corrigidos
node ferramentas/testes/cliques.js --n 1500 --semente 7
node ferramentas/versao.js                   # antes de publicar: nova versão do app e do sw.js
```

Defeito corrigido ganha um teste em `logica.js` que falhava antes. Nunca apagar ou afrouxar um teste para passar.

## Equipe

`/equipe` roda um ciclo com coordenador, pesquisador, programador, revisor, revisor de código (segurança dos dados de cada usuário, velocidade e qualidade) e avaliador (uso por pessoas novas) (`.claude/agents/`). O quadro fica em `docs/equipe/QUADRO.md`.
