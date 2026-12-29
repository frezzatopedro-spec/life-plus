# Gerador das animações 3D

Cria os 1.295 vídeos de `mov/` (540 px, 30 quadros por segundo) a partir do motor do [free-exercise-3d](https://github.com/webmatehq/free-exercise-3d) (CC0).

1. Clone o free-exercise-3d, rode `npm install` e renomeie `src/exercises.js` para `src/orig.js`.
2. Copie os `.js`, os `.json` e o `pele.png` desta pasta para `src/` (trocam os originais: boneco novo, fundo branco, sombra leve).
3. `folha.py` gera folhas de conferência; `jobs.py` monta a lista e `render.py` grava os vídeos (precisa de Playwright, OpenCV e ffmpeg; ajuste os caminhos no começo dos arquivos). Tudo leva umas 3 horas em 2 núcleos.

## Arquivos

- `kit.js`: monta a pose de cada quadro, o ritmo, a mistura entre quadros vizinhos, o enquadramento e os aparelhos.
- `lib2.js`: posturas (em pé, sentado, deitado, bola, barra...) e ações (rosca, supino, remada...).
- `g_*.js`: um exercício por linha, pelo nome usado no app. `g_ajustes.js` vem por último e troca os que precisaram de correção, inclusive alguns dos 183 originais (`L.SUB`).
- `ecc.json`: em que metade do movimento o músculo encurta. A subida dura cerca de 1 s e a descida 2 s; alongamentos, giros e isometrias têm o mesmo tempo nos dois sentidos.
- `cam.json`: ângulo da câmera de quem escondia o músculo.
- `body.js`, `body.json`, `pele.png`: o boneco (malha, relevo dos músculos e mapa de qual pedaço pertence a cada músculo). Feitos pelos scripts de `boneco/`, nesta ordem: fit2, bake, tex, mkbody.
- `dicas/`: regras das dicas e dos erros comuns (`r_*.py`, exceções em `ov.py`), passos corrigidos (`stepfix.py`) e o script que põe tudo no `index.html` (`embed.py`). `pesquisa.md` tem as fontes.
- `conferencia/`: `audit.py` procura trancos, braço que não alcança, músculo escondido e corte na borda; `probe2.py` e `regras*.py` medem as articulações e comparam cada animação com a própria dica.

## Licenças

- Motor, aparelhos e poses originais: free-exercise-3d, domínio público (CC0). Rosto, mãos e pés: MakeHuman (CC0).
- Músculos do boneco (`body.json` e `pele.png`): adaptados de BodyParts3D, © The Database Center for Life Science, licença [CC BY-SA 2.1 JP](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en). Estes dois arquivos e os vídeos ficam sob a mesma licença.

Nenhum profissional de educação física revisou os movimentos nem as dicas.
