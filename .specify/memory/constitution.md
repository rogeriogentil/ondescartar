# Constituição do Ondescartar

Esta constituição reúne os princípios que guiam as especificações, os planos e o código do
Ondescartar. Ela não repete os detalhes: os atributos de qualidade e as restrições estão nos
[requisitos arquiteturais](../../docs/requisitos-arquiteturais.md), as decisões nos
[ADRs](../../docs/ADRs/README.md) e as regras práticas nas
[convenções](../../docs/convencoes/README.md). Cada princípio aponta para a sua fonte.

## Princípios fundamentais

### I. Simplicidade antes de abstrações (KISS e YAGNI)
- A solução escolhida é a mais simples que atende à especificação atual. Uma abstração
  (interface, classe base, fábrica, tipo genérico, camada nova) só entra quando resolve um
  problema que já existe.
- Nada é construído para uma necessidade que nenhuma especificação pede. O que os requisitos
  deixam para depois do MVP, como o mapa dentro da aplicação e a busca por localização, fica
  de fora até ser especificado.
- As portas e os adaptadores do
  [ADR-004](../../docs/ADRs/ADR-004-organizacao-diretorios-modulos.md) são uma abstração já
  decidida, porque testabilidade e troca de peças são atributos de qualidade do projeto. Fora
  deles, toda abstração nova é justificada na seção "Complexity Tracking" do plano.

Justificativa: a equipe é de uma pessoa, o custo deve ser próximo de zero e o domínio do MVP é
simples. Cada abstração a mais é código a manter sem retorno.

### II. Domain-Driven Design
- Cada módulo em `src/modulos/` corresponde a um subdomínio do problema, e os limites dos
  módulos seguem o domínio, e não a tecnologia
  ([ADR-004](../../docs/ADRs/ADR-004-organizacao-diretorios-modulos.md)).
- O código usa a linguagem do domínio do descarte: entidades, casos de uso e regras têm os
  nomes que um morador ou um responsável por um ponto de coleta reconhece (ponto de descarte,
  item aceito, horário de funcionamento). Especificação, código e testes usam os mesmos termos.
- As regras de negócio ficam em `dominio/` e `aplicacao/`, sem depender de React, Next.js, ORM
  ou banco.
- Os padrões táticos (entidades, objetos de valor, agregados e repositórios) são usados onde o
  modelo pede, sem obrigatoriedade.
- Um módulo acessa outro só pelo `index.ts` dele. A necessidade frequente de um atalho indica
  que os limites dos módulos devem ser revistos.

Justificativa: confiabilidade dos dados é o maior risco do produto, e as regras que a protegem
precisam estar explícitas, isoladas e com os nomes do problema.

### III. Teste primeiro como orientação de design
- O teste é escrito antes do código ou junto com ele, e serve para desenhar a interface: se uma
  regra é difícil de testar de forma isolada, o design muda antes da implementação. Não se
  exigem passos mínimos (baby steps), mas nenhuma regra de negócio nasce sem teste.
- As dependências externas (banco, relógio, sites de mapas, métricas) entram por portas,
  recebidas como parâmetros na criação do caso de uso. Casos de uso e regras de domínio não
  instanciam adaptadores; quem monta é `src/composicao/`.
- Regras de domínio e casos de uso têm testes de unidade com adaptadores em memória, sem banco e
  sem framework. Os repositórios têm testes de integração contra o PostgreSQL real, e os fluxos
  do usuário, testes de ponta a ponta. O nome e o lugar de cada tipo de teste estão na
  [convenção de código](../../docs/convencoes/codigo.md#testes).
- Toda correção de defeito vem com um teste que reproduz o defeito.

Justificativa: testabilidade é atributo de qualidade, e a injeção de dependências pelas portas
é o que permite testar o negócio sem infraestrutura e trocar peças depois.

### IV. SOLID e unidades pequenas
- Cada função, componente, classe e arquivo tem uma única responsabilidade, e cada módulo de
  `src/modulos/` cobre um único subdomínio.
- Funções e componentes têm no máximo 25 linhas, sem contar linhas em branco e comentários.
  Nos testes, o limite vale para cada `it`; os blocos `describe` só agrupam casos e não contam.
- Arquivos têm menos de 500 linhas.
- As dependências apontam para o núcleo: domínio e aplicação definem as portas, e a
  infraestrutura as implementa, conforme as regras de importação do
  [ADR-004](../../docs/ADRs/ADR-004-organizacao-diretorios-modulos.md#regras-de-importação).
- As portas são pequenas e feitas para quem as usa, e há um caso de uso por arquivo.
- Passar de um limite exige justificativa na seção "Complexity Tracking" do plano.

Justificativa: unidades pequenas e com uma responsabilidade são mais fáceis de ler, testar e
mudar, o que sustenta a manutenibilidade e a evolutividade.

### V. DRY
- Cada regra de negócio e cada dado de referência (como a lista de itens aceitos) tem uma
  única fonte no código. Mudar uma regra significa mudar um lugar.
- DRY trata de conhecimento duplicado, e não de código parecido. Trechos semelhantes que
  representam regras diferentes podem continuar separados, e uma abstração para eliminar
  repetição de código só entra a partir da terceira ocorrência (princípio I).
- O mesmo vale para a documentação: cada regra fica num só documento, e os outros apontam para
  ele. Por isso esta constituição aponta para os requisitos, os ADRs e as convenções em vez de
  copiá-los.

Justificativa: regra duplicada diverge com o tempo, e dados divergentes ferem a confiabilidade.

### VI. Convenções dos frameworks adotados
- Next.js, React, TypeScript, Vitest e as demais ferramentas são usados como as documentações
  deles recomendam, sem contornar as convenções do framework.
- O Next.js 16 mudou APIs em relação às versões anteriores. Antes de usar uma API dele,
  consulta-se `node_modules/next/dist/docs/`, e os avisos de depreciação são respeitados.
- Os nomes e lugares impostos pelo framework (`app/`, `page.tsx`, `layout.tsx`, `route.ts`)
  prevalecem. No restante, valem a organização do
  [ADR-004](../../docs/ADRs/ADR-004-organizacao-diretorios-modulos.md) e as convenções do
  projeto.
- As regras de lint do framework não são desativadas para fazer o código passar.

Justificativa: seguir o framework reduz o código próprio, facilita as atualizações e mantém o
projeto reconhecível para quem já conhece as ferramentas.

### VII. Código em português do Brasil
- Identificadores, nomes de arquivos e pastas, comentários, mensagens, documentação,
  especificações, planos, tarefas e mensagens de commit são escritos em português do Brasil.
- Identificadores e nomes de arquivos e pastas não têm acentos nem ç. Textos exibidos ao
  usuário, comentários e documentação usam a acentuação normal.
- As exceções são os nomes impostos pelos frameworks e pelas ferramentas e as palavras
  reservadas da linguagem, como detalha a
  [convenção de código](../../docs/convencoes/codigo.md#idioma).

Justificativa: o domínio, os usuários e a equipe falam português, e a linguagem do domínio
(princípio II) só é a mesma no código e na conversa se o código também estiver em português.

## Restrições do projeto
- **Atributos de qualidade:** valem na ordem dos
  [requisitos arquiteturais](../../docs/requisitos-arquiteturais.md): confiabilidade,
  usabilidade, segurança e privacidade, desempenho, observabilidade e manutenibilidade. Num
  conflito entre eles, vence o de maior prioridade.
- **Dados confiáveis:** nenhuma tela, especificação ou documento apresenta como real um ponto de
  descarte não verificado. Os dados de `pontos-descarte-exemplo.ts` são fictícios.
- **Privacidade (LGPD):** sem cadastro obrigatório e sem coletar dados pessoais ou localização
  exata sem necessidade.
- **Mobile first:** cada funcionalidade é pensada primeiro para o celular em rede móvel.
- **Custo próximo de zero no MVP:** soluções abertas, gratuitas ou baratas.
- **Arquitetura:** monólito modular em Next.js com TypeScript e PostgreSQL com PostGIS,
  organizado como define o
  [ADR-004](../../docs/ADRs/ADR-004-organizacao-diretorios-modulos.md) (ADR-001 a ADR-004).
- **Cobertura:** São Carlos (SP).
- **Decisões de arquitetura:** uma decisão que pede ADR pelos
  [critérios do índice](../../docs/ADRs/README.md#quando-criar-uma-adr) é registrada antes de
  ser implementada. A escolha do ORM ou da ferramenta de migração, a criação de Docker ou de
  qualquer infraestrutura nova e a mudança de uma ADR existente dependem de aprovação do
  responsável pelo projeto.

## Fluxo de desenvolvimento e critérios de qualidade
- **Verificação local:** `npm run verificar` (ESLint, regras de importação do ADR-004, tipos e
  testes de unidade) passa antes de cada commit. Nenhuma regra é desativada e nenhum teste é
  pulado para passar; se uma regra parecer errada, ela é discutida e mudada explicitamente.
- **Integração contínua:** as mesmas verificações rodam no GitHub Actions, e as fitness
  functions bloqueiam a mudança que viola as regras de importação.
- **Commits:** [Conventional Commits](../../docs/convencoes/versionamento.md#mensagens-de-commit)
  em português, direto na `main`, salvo pedido em contrário. O hook `commit-msg` valida a
  mensagem.
- **Versões:** SemVer com tag por release e `CHANGELOG.md`, como define a
  [convenção de versionamento](../../docs/convencoes/versionamento.md).
- **Especificação antes do código:** cada funcionalidade passa por especificação, plano e
  tarefas no Spec Kit antes da implementação, e esses artefatos são escritos em português.

## Governança
- **Precedência:** esta constituição prevalece sobre especificações, planos e tarefas. Os
  requisitos, os ADRs e as convenções detalham os princípios; se algum deles contradisser a
  constituição, um dos dois é corrigido explicitamente, por emenda ou por nova versão da ADR, e
  nunca por exceção silenciosa.
- **Emendas:** feitas com `/speckit-constitution`, aprovadas pelo responsável pelo projeto e
  registradas num commit `docs` que explica o motivo. Remover ou redefinir um princípio exige
  revisar as especificações e os planos em andamento.
- **Versionamento:** `MAJOR.MINOR.PATCH`, como nas ADRs. MAJOR quando um princípio é removido ou
  redefinido de forma incompatível; MINOR quando um princípio ou uma seção é acrescentado ou a
  orientação é ampliada; PATCH para correções de redação.
- **Conformidade:** cada plano passa pelo "Constitution Check" antes da pesquisa e de novo
  depois do design; uma violação é justificada em "Complexity Tracking" ou o plano muda. O
  `/speckit-analyze` confere especificação, plano e tarefas contra a constituição, e a revisão
  de código confere os princípios. Os limites que uma ferramenta consegue medir são verificados
  automaticamente.
- **Guia do dia a dia:** as instruções práticas para quem desenvolve, pessoa ou agente, estão
  no [AGENTS.md](../../AGENTS.md).

**Versão**: 1.0.0 | **Ratificada em**: 2026-11-22 | **Última emenda**: 2026-11-22
