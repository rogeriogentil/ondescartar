#!/usr/bin/env bash
# Hook SessionStart do Claude Code: nas sessões na nuvem, que começam com um
# clone limpo, instala as dependências para que `npm run verificar` funcione
# desde o início. Na máquina local não faz nada.
set -u

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

if [ ! -d node_modules ]; then
  npm ci --no-audit --no-fund >/dev/null 2>&1 \
    || echo "npm ci falhou ao preparar a sessão. Rode npm ci antes de npm run verificar."
fi
exit 0
