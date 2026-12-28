# Life+

App de organização pessoal (saúde, dinheiro e projetos), instalável como PWA.

Os dados e a chave da IA ficam só no aparelho de quem usa; nada disso fica neste repositório.

## Créditos e licenças

- Animações 3D (pasta `mov/`): os 183 exercícios mais usados são do [free-exercise-3d](https://github.com/webmatehq/free-exercise-3d), da webmatehq, domínio público ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)), com o fundo clareado para branco. Os outros 1.112 foram feitos para o Life+ com o mesmo boneco e o mesmo motor (código em `ferramentas/animacoes/`). Vídeos de 540 px e imagens de 320 px. Os movimentos são gerados por código e não foram revisados por um profissional de educação física.
- Reserva: se um vídeo não abrir, o app mostra o gif da [ExerciseDB](https://oss.exercisedb.dev/docs) V1 grátis, da [AscendAPI](https://ascendapi.com) (uso pessoal e não comercial, com crédito), carregado do servidor deles; nenhum gif fica neste repositório. Nomes e instruções em português escritos para o Life+.
- Tabela de alimentos: TACO (NEPA-Unicamp) e Open Food Facts (ODbL), consultado pela internet.
- Firebase JS SDK (pasta `fb/`): Apache-2.0. pdf.js (pasta `pdf/`): Apache-2.0.

## Widgets

Cada widget é o próprio app aberto com `?w=ID` (por exemplo `?w=agua`), com manifesto e ícone próprios em `widgets/`. Dá para pôr na tela inicial pelo Chrome (Android: ⋮ › Adicionar à tela inicial) ou pelo Safari (iPhone: Compartilhar › Adicionar à Tela de Início).
