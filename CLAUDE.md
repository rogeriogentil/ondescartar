# Instruções para o Claude Code

As instruções deste projeto ficam no [AGENTS.md](AGENTS.md), compartilhado com outros agentes de código:

@AGENTS.md

## Específico do Claude Code
- O hook `Stop` em `.claude/settings.json` roda `npm run verificar` quando você vai encerrar e devolve os erros para corrigir.
- Nas sessões na nuvem, o hook `SessionStart` instala as dependências com `npm ci`.
