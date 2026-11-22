# Instruções para agentes de código

O Ondescartar é uma aplicação web para encontrar onde descartar itens corretamente em São Carlos (SP). Visão do MVP e como rodar: [README](README.md).

## Antes de escrever código
Leia o que se aplica à tarefa. Estes documentos são a fonte; este arquivo só aponta para eles.
- [Requisitos arquiteturais](docs/requisitos-arquiteturais.md): atributos de qualidade, restrições e princípios.
- [ADRs](docs/ADRs/README.md), em especial o [ADR-004](docs/ADRs/ADR-004-organizacao-diretorios-modulos.md), com as pastas, as camadas e as regras de importação.
- [Convenções](docs/convencoes/README.md): [código](docs/convencoes/codigo.md) e [versionamento](docs/convencoes/versionamento.md).
- Next.js 16: as APIs mudaram em relação ao que você conhece. Consulte `node_modules/next/dist/docs/` antes de usar uma API do Next.js (veja o bloco no fim deste arquivo).

## Regras que mais importam
- Código organizado por módulo em `src/modulos/<modulo>/`, com as camadas `dominio/`, `aplicacao/` (casos de uso e `portas/`), `infraestrutura/` e `apresentacao/`. Um módulo acessa outro só pelo `index.ts` dele, e os casos de uso são montados em `src/composicao/`. Use o módulo `pontos-descarte` como exemplo.
- Código em português do Brasil. Identificadores e nomes de arquivos e pastas sem acentos nem ç; arquivos em kebab-case.
- Um caso de uso por arquivo, com verbo no infinitivo. Portas sem prefixo `I`; adaptadores com o nome do papel seguido do mecanismo.
- Testes de unidade em `*.test.ts` ao lado do código; de integração em `*.integracao.test.ts`; de ponta a ponta em `tests/e2e/`.
- Os dados de `pontos-descarte-exemplo.ts` são fictícios. Não os apresente como locais reais.

## Antes de concluir
Rode `npm run verificar` (ESLint, regras de importação do ADR-004, tipos e testes de unidade) e corrija tudo o que falhar. Não desative uma regra nem pule um teste para passar. Se uma regra parecer errada, explique o motivo em vez de contorná-la.

## Commits
- [Conventional Commits](docs/convencoes/versionamento.md#mensagens-de-commit) em português, no presente (por exemplo, `feat(pontos-descarte): adiciona filtro por bairro`).
- Commits direto na `main`, sem pull request, salvo pedido em contrário.
- O hook `commit-msg` (commitlint) recusa mensagens fora do padrão. Corrija a mensagem; não use `--no-verify`.

## Decisões que não são suas
Pergunte antes de:
- escolher o ORM ou a ferramenta de migração;
- criar Docker ou qualquer infraestrutura nova;
- tomar uma decisão que pede uma ADR pelos [critérios do índice](docs/ADRs/README.md#quando-criar-uma-adr), ou mudar uma ADR existente.

<!-- O bloco abaixo é gerado pelo `next dev`, que o regrava se o texto mudar. Por isso fica em inglês. -->
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
