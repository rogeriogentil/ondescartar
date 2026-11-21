#!/usr/bin/env bash
# Hook Stop do Claude Code: roda `npm run verificar` quando o agente vai
# encerrar e, se algo falhar, devolve a saída para ele corrigir antes.
# Só roda quando há mudanças (arquivos alterados ou commits ainda não enviados)
# e só uma vez por encerramento, para não prender o agente num ciclo.
set -u

entrada=$(cat)
if printf '%s' "$entrada" | grep -q '"stop_hook_active": *true'; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

alterados=$(git status --porcelain 2>/dev/null)
nao_enviados=$(git log --oneline '@{upstream}..HEAD' 2>/dev/null)
if [ -z "$alterados" ] && [ -z "$nao_enviados" ]; then
  exit 0
fi

if [ ! -d node_modules ]; then
  echo "npm run verificar não rodou porque falta node_modules. Rode npm ci e depois npm run verificar." >&2
  exit 2
fi

if saida=$(npm run verificar 2>&1); then
  exit 0
fi

{
  echo "npm run verificar falhou. Corrija os erros abaixo antes de encerrar:"
  printf '%s\n' "$saida" | tail -n 80
} >&2
exit 2
