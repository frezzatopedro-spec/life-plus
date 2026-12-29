# Life+

App de organização pessoal (saúde, dinheiro e projetos), instalável como PWA.

Os dados e a chave da IA ficam só no aparelho de quem usa; nada disso fica neste repositório.

## Créditos e licenças

- Animações 3D (pasta `mov/`): 1.295 vídeos feitos para o Life+ com o motor do [free-exercise-3d](https://github.com/webmatehq/free-exercise-3d), da webmatehq, domínio público ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)); 183 usam as poses desse projeto e 1.112 foram criados aqui (código em `ferramentas/animacoes/`). O boneco tem rosto, mãos e pés do MakeHuman (CC0) e músculos adaptados de BodyParts3D, © The Database Center for Life Science, licença [CC BY-SA 2.1 JP](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en), que também vale para os vídeos. Os movimentos e as dicas não foram revisados por um profissional de educação física.
- Reserva: se um vídeo não abrir, o app mostra o gif da [ExerciseDB](https://oss.exercisedb.dev/docs) V1 grátis, da [AscendAPI](https://ascendapi.com) (uso pessoal e não comercial, com crédito), carregado do servidor deles; nenhum gif fica neste repositório. Nomes e instruções em português escritos para o Life+.
- Tabela de alimentos: TACO (NEPA-Unicamp) e Open Food Facts (ODbL), consultado pela internet.
- Firebase JS SDK (pasta `fb/`): Apache-2.0. pdf.js (pasta `pdf/`): Apache-2.0.

## Widgets

Cada widget é o próprio app aberto com `?w=ID` (por exemplo `?w=agua`), com manifesto e ícone próprios em `widgets/`. Dá para pôr na tela inicial pelo Chrome (Android: ⋮ › Adicionar à tela inicial) ou pelo Safari (iPhone: Compartilhar › Adicionar à Tela de Início).
