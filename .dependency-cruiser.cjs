// Fitness functions das regras de importação do ADR-004
// (docs/ADRs/ADR-004-organizacao-diretorios-modulos.md#regras-de-importação).
// Os testes (*.test.ts) ficam fora da origem das regras, porque montam os casos
// de uso com os adaptadores em memória.

const MODULO = "^src/modulos/([^/]+)/";
const TESTE = "\\.test\\.tsx?$";
const BIBLIOTECAS_PROIBIDAS_NO_NUCLEO =
  "^node_modules/(react|react-dom|next|pg|postgres|@prisma|prisma|drizzle-orm|typeorm|kysely|knex|sequelize|mikro-orm|@mikro-orm)/";

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "sem-ciclos",
      comment: 
        "Ciclo de dependência. Quebre o ciclo movendo o código comum para a camada de baixo (dominio/) ou invertendo a dependência com uma porta em aplicacao/portas/. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: {},
      to: { circular: true },
    },
    {
      name: "ninguem-importa-app",
      comment: 
        "Nada importa src/app/. Mova o código reutilizado para o módulo (apresentacao/) ou para src/compartilhado/apresentacao/ e importe de lá. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { pathNot: "^src/app/" },
      to: { path: "^src/app/" },
    },
    {
      name: "app-so-index-composicao-apresentacao",
      comment: 
        "src/app/ importa só o index.ts dos módulos, src/composicao/ e src/compartilhado/apresentacao/. Exporte o que a página precisa no index.ts do módulo, ou pegue o caso de uso já montado em src/composicao/. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: "^src/app/" },
      to: {
        path: "^src/",
        pathNot: [
          "^src/app/",
          "^src/modulos/[^/]+/index\\.ts$",
          "^src/composicao/",
          "^src/compartilhado/apresentacao/",
        ],
      },
    },
    {
      name: "modulo-so-pelo-index",
      comment: 
        "Um módulo acessa outro só pelo index.ts dele. Exporte o que for preciso no index.ts do outro módulo e importe de lá, em vez de uma pasta interna. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: MODULO, pathNot: TESTE },
      to: {
        path: "^src/modulos/[^/]+/",
        pathNot: ["^src/modulos/$1/", "^src/modulos/[^/]+/index\\.ts$"],
      },
    },
    {
      name: "dominio-isolado",
      comment: 
        "dominio/ importa só o próprio dominio/ e src/compartilhado/dominio/. Mova a regra de negócio para dominio/ ou, se ela precisa de algo externo, crie uma porta em aplicacao/portas/ e use-a em um caso de uso. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: `${MODULO}dominio/`, pathNot: TESTE },
      to: {
        path: "^src/",
        pathNot: ["^src/modulos/$1/dominio/", "^src/compartilhado/dominio/"],
      },
    },
    {
      name: "aplicacao-so-dominio",
      comment: 
        "aplicacao/ importa só dominio/, a própria aplicacao/, src/compartilhado/dominio/ e src/compartilhado/aplicacao/. Para usar infraestrutura, declare uma porta em aplicacao/portas/ e ligue o adaptador em src/composicao/. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: `${MODULO}aplicacao/`, pathNot: TESTE },
      to: {
        path: "^src/",
        pathNot: [
          "^src/modulos/$1/(dominio|aplicacao)/",
          "^src/compartilhado/(dominio|aplicacao)/",
        ],
      },
    },
    {
      name: "infraestrutura-so-nucleo",
      comment: 
        "infraestrutura/ importa só aplicacao/, dominio/ e a própria infraestrutura/ do módulo, e as mesmas camadas de src/compartilhado/. Para usar outro módulo, passe pelo index.ts dele. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: `${MODULO}infraestrutura/`, pathNot: TESTE },
      to: {
        path: "^src/",
        pathNot: [
          "^src/modulos/$1/(dominio|aplicacao|infraestrutura)/",
          "^src/compartilhado/(dominio|aplicacao|infraestrutura)/",
        ],
      },
    },
    {
      name: "persistencia-nao-importa-integracao",
      comment: 
        "persistencia/ não importa integracao/. Se o repositório precisa da integração, receba-a por uma porta e faça a ligação em src/composicao/. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: `${MODULO}infraestrutura/persistencia/` },
      to: { path: "^src/modulos/[^/]+/infraestrutura/integracao/" },
    },
    {
      name: "integracao-nao-importa-persistencia",
      comment: 
        "integracao/ não importa persistencia/. Se a integração precisa de dados, receba-os por uma porta e faça a ligação em src/composicao/. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: `${MODULO}infraestrutura/integracao/` },
      to: { path: "^src/modulos/[^/]+/infraestrutura/persistencia/" },
    },
    {
      name: "apresentacao-sem-infraestrutura",
      comment: 
        "apresentacao/ nunca importa infraestrutura/. O componente recebe os dados prontos por props; a página em src/app/ chama o caso de uso montado em src/composicao/. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: `${MODULO}apresentacao/` },
      to: { path: "^src/(modulos/[^/]+|compartilhado)/infraestrutura/" },
    },
    {
      name: "apresentacao-so-tipos-do-nucleo",
      comment: 
        "apresentacao/ importa só tipos de aplicacao/ e dominio/. Use `import type`, e deixe a chamada ao caso de uso na página em src/app/. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: `${MODULO}apresentacao/`, pathNot: TESTE },
      to: {
        path: "^src/(modulos/[^/]+|compartilhado)/(aplicacao|dominio)/",
        dependencyTypesNot: ["type-only"],
      },
    },
    {
      name: "nucleo-sem-framework-nem-banco",
      comment: 
        "dominio/ e aplicacao/ não importam React, Next.js, ORM nem driver de banco. Mova esse código para infraestrutura/ ou apresentacao/ e, se o núcleo precisar dele, declare uma porta em aplicacao/portas/. Ver docs/ADRs/ADR-004-organizacao-diretorios-modulos.md, seção Regras de importação.",
      severity: "error",
      from: { path: "^src/(modulos/[^/]+|compartilhado)/(dominio|aplicacao)/" },
      to: { path: BIBLIOTECAS_PROIBIDAS_NO_NUCLEO },
    },
    {
      name: "sem-modulo-inexistente",
      comment: 
        "Importação não resolvida. Confira o caminho, o alias @/ (aponta para src/) e se o pacote está no package.json.",
      severity: "error",
      from: {},
      to: { couldNotResolve: true },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "^src/app/globals\\.css$" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "require", "node", "default", "types"],
      extensions: [".ts", ".tsx", ".js", ".mjs", ".cjs", ".json"],
    },
  },
};
