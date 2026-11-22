// Valida as mensagens de commit no hook commit-msg (.husky/commit-msg), no
// padrão Conventional Commits descrito em docs/convencoes/versionamento.md.
/** @type {import('@commitlint/types').UserConfig} */
const configuracao = {
  extends: ["@commitlint/config-conventional"],
  helpUrl:
    "https://github.com/rogeriogentil/ondescartar/blob/main/docs/convencoes/versionamento.md#mensagens-de-commit",
};

export default configuracao;
