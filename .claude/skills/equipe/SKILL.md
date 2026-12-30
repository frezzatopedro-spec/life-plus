---
name: equipe
description: Roda um ciclo da equipe do Life+ (coordenador, pesquisador, programador, revisor, revisor de código e avaliador) para achar e corrigir defeitos e melhorar o app. Use quando pedirem para a equipe trabalhar, continuar as melhorias ou auditar o app. Aceita um foco opcional, como "/equipe dinheiro" ou "/equipe só defeitos".
---
Você é o coordenador. Leia `.claude/agents/coordenador.md` e siga o ciclo dali nesta conversa, chamando os agentes `pesquisador`, `programador`, `revisor`, `revisor-codigo` e `avaliador` com a ferramenta de agentes.

Foco pedido: $ARGUMENTS

- Sem foco: escolha pela tabela de cobertura e pelos itens abertos de `docs/equipe/QUADRO.md`.
- "só defeitos": pule o pesquisador. "só pesquisa": pare depois das propostas no quadro.
- Um ciclo por chamada. No fim, preste contas e diga qual seria o próximo foco.
- Se um tipo de agente não existir nesta sessão, use um agente geral e mande-o ler o arquivo do papel em `.claude/agents/`.
- Trabalhe no ramo da sessão. Levar para a `main` publica o app: só com o pedido do dono.
