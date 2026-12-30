# Dados cifrados no aparelho antes de ir para a conta

Pedido do dono (30/12/2026): quem administra o Firebase não pode ler os dados das pessoas.

## Regra
O que sai do aparelho para a conta sai cifrado. A chave nunca vai para a conta em forma que o administrador abra. O Firebase continua vendo só: e-mail, datas de acesso, nome das partes (mês) e tamanho.

## Chaves
1. **Código de proteção**: 128 bits sorteados no aparelho, mostrados em grupos (letras e números sem 0/O/1/I, com dígito verificador). Dele sai, por HKDF-SHA256, a chave dos dados (AES-GCM, 256 bits). Qualquer aparelho aberto pode mostrar o código em Ajustes.
2. **Senha da conta (e-mail)**: o código é guardado na conta embrulhado por PBKDF2-SHA256 da senha (600 mil voltas, sal sorteado). Aparelho novo abre só com o login de sempre.
3. **Google** (sem senha): aparelho novo pede o código. A conta só começa a ser cifrada depois que a pessoa confirma que guardou o código.
4. No aparelho, o código fica em `life-ck`, que entra em `DONO`: some ao sair e nunca passa para outra pessoa.

## Documentos
- Mesmos ids `v4-<parte>`, com `v:5`: a versão publicada já para de gravar ao ver `v` maior que 4 e pede para atualizar.
- Conteúdo em bytes (`Blob`), IV novo a cada gravação, e uid + id do documento como dado autenticado: um documento não serve em outra conta nem em outra parte.
- `keys` (IA e banco) e `m4` também cifrados. `h`, `i`, `n` continuam abertos: não dizem nada da pessoa.
- Não abriu ou foi alterado: não apaga, não grava por cima, avisa.

## Passagem das contas que já existem
1. Cópia local antes. 2. Grava cifrado. 3. Lê de volta e confere igual. 4. Só então apaga os documentos abertos antigos.
Interrompida em qualquer ponto, continua na próxima abertura. Dois aparelhos passando ao mesmo tempo: vale um código só.

## Limites que o app precisa dizer
- Sem a senha e sem o código, ninguém recupera a conta, nem o dono do app.
- Trocar a senha por e-mail não abre os dados em aparelho novo: precisa do código ou de um aparelho aberto.
- Senha fraca pode ser adivinhada por quem tenha a cópia dos dados: conta nova pede pelo menos 10 caracteres.
- Quem publica o app controla o código do app. A cifra protege o que está no Firebase, não uma versão adulterada do app.
