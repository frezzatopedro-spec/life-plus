# Gerador das animações 3D

Cria os vídeos de `mov/` que não vieram prontos do [free-exercise-3d](https://github.com/webmatehq/free-exercise-3d) (CC0).

1. Clone o free-exercise-3d, rode `npm install` e renomeie `src/exercises.js` para `src/orig.js`.
2. Copie os `.js` e o `names.json` desta pasta para `src/` (o `scene.js` daqui troca o original: fundo branco, 540 px, sombra mais leve).
3. `folha.py` gera folhas de conferência (começo e fim de cada exercício); `jobs.py` monta a lista e `render.py` grava os vídeos (precisa de Playwright, OpenCV e ffmpeg; ajuste os caminhos no começo dos arquivos).

- `jump.py`: procura saltos bruscos de um quadro para o outro.
- `kit.js`: monta a pose de cada quadro, o enquadramento e os aparelhos.
- `lib2.js`: posturas (em pé, sentado, deitado, bola, barra...) e ações (rosca, supino, remada...).
- `g_*.js`: os 1.112 exercícios, um por linha, pelo nome usado no app.
