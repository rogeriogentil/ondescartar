import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Testes de unidade e de integração ficam em projetos separados
// (docs/convencoes/codigo.md#testes): `npm test` roda só os de unidade, que
// não dependem de banco, e `npm run test:integracao` roda os de integração.
const TESTES_INTEGRACAO = "src/**/*.integracao.test.{ts,tsx}";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    projects: [
      {
        extends: true,
        test: {
          name: "unidade",
          include: ["src/**/*.test.{ts,tsx}"],
          exclude: [TESTES_INTEGRACAO],
        },
      },
      {
        extends: true,
        test: {
          name: "integracao",
          include: [TESTES_INTEGRACAO],
        },
      },
    ],
  },
});
