# Agenda Cultural

Aplicação web para descoberta de eventos culturais, permitindo pesquisar eventos, explorar categorias, aplicar filtros e visualizar informações detalhadas sobre cada evento.

O projeto foi desenvolvido como parte de um ciclo de estudos focado na consolidação de **React moderno**, organização de aplicações frontend, estilização com **Tailwind CSS**, gerenciamento de server state com **TanStack Query** e integração com APIs externas.

Os eventos são obtidos através da **Ticketmaster Discovery API**.

> **Demo:** em breve

---

## Sumário

- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Integração com a Ticketmaster](#integração-com-a-ticketmaster)
- [Filtros e URL como fonte de estado](#filtros-e-url-como-fonte-de-estado)
- [Gerenciamento de server state](#gerenciamento-de-server-state)
- [Scroll infinito](#scroll-infinito)
- [Design System e Tailwind CSS](#design-system-e-tailwind-css)
- [Tema claro e escuro](#tema-claro-e-escuro)
- [Performance](#performance)
- [Acessibilidade](#acessibilidade)
- [Testes](#testes)
- [Como executar](#como-executar)
- [Scripts](#scripts)
- [Principais aprendizados](#principais-aprendizados)
- [Objetivo do projeto](#objetivo-do-projeto)

---

## Visão geral

A Agenda Cultural foi criada para simular um produto frontend próximo de um cenário real.

A aplicação permite descobrir eventos culturais, realizar buscas, combinar filtros e navegar por uma listagem alimentada por uma API externa.

Além das funcionalidades visíveis ao usuário, o projeto foi utilizado para explorar decisões técnicas relacionadas a:

- organização por features;
- gerenciamento de server state;
- cache;
- infinite scroll;
- URL state;
- integração com APIs externas;
- design system;
- responsividade;
- acessibilidade;
- testes;
- performance.

---

## Funcionalidades

- Visualização de eventos em destaque
- Listagem de próximos eventos
- Exploração de eventos por categoria
- Busca por nome do evento
- Filtros por:
  - categoria
  - período/data
  - estado
  - cidade

- Sincronização dos filtros com os parâmetros da URL
- Scroll infinito na listagem de eventos
- Página de detalhes do evento
- Visualização da localização do evento em mapa
- Estados de loading com skeletons
- Tratamento de erros
- Empty states
- Tema claro e escuro
- Layout responsivo
- Rotas carregadas com lazy loading

### Preview

#### Home

![Home](./docs/images/home.png)

#### Listagem e filtros

![Eventos](./docs/images/events.png)

#### Detalhes do evento

![Detalhes](./docs/images/event-details.png)

#### Tema escuro

![Tema escuro](./docs/images/dark-mode.png)

---

## Tecnologias

### Aplicação

- **React**
- **TypeScript**
- **Vite**
- **React Router**
- **TanStack Query**
- **Axios**
- **Tailwind CSS**
- **React Leaflet**
- **Leaflet**
- **date-fns**
- **Lucide React**

### Qualidade e testes

- **Vitest**
- **React Testing Library**
- **MSW — Mock Service Worker**
- **ESLint**
- **Lighthouse**

---

## Arquitetura

O projeto utiliza uma organização baseada principalmente em **features**, separando responsabilidades de aplicação, funcionalidades de negócio, páginas e recursos compartilhados.

```text
src/
├── app/
│   ├── AppProviders.tsx
│   ├── queryClient.ts
│   └── router.tsx
│
├── features/
│   ├── events/
│   │   ├── api/
│   │   ├── components/
│   │   └── model/
│   │
│   └── theme/
│
├── pages/
│   ├── home/
│   ├── events/
│   ├── event-details/
│   └── not-found/
│
├── shared/
│   ├── assets/
│   ├── components/
│   ├── layout/
│   ├── lib/
│   └── styles/
│
└── main.tsx
```

### `app`

Contém configurações que afetam a aplicação como um todo, como:

- roteamento;
- providers;
- configuração global do TanStack Query.

### `features`

Agrupa funcionalidades relacionadas a um domínio específico.

A feature de eventos concentra, por exemplo:

```text
events/
├── api/
├── components/
└── model/
```

Essa organização mantém comunicação com a API, modelos e componentes relacionados ao mesmo domínio próximos entre si.

### `pages`

Representa as páginas associadas às rotas da aplicação.

### `shared`

Contém elementos reutilizáveis que não pertencem exclusivamente a uma feature, como layouts, componentes genéricos, estilos e funções utilitárias.

---

## Integração com a Ticketmaster

Os dados são obtidos através da **Ticketmaster Discovery API**.

A aplicação não utiliza diretamente os DTOs retornados pela API dentro dos componentes.

Existe uma etapa de transformação:

```text
Ticketmaster API
       ↓
      DTO
       ↓
     Mapper
       ↓
Modelo da aplicação
       ↓
      UI
```

Essa abordagem reduz o acoplamento entre a interface e o formato específico da API externa.

Caso o contrato da API seja alterado, a mudança pode ser concentrada principalmente na camada responsável pela comunicação e pelo mapeamento dos dados.

---

## Filtros e URL como fonte de estado

Na página de eventos, os filtros são representados através dos parâmetros de busca da URL.

Um endereço pode assumir, por exemplo:

```text
/events?keyword=jazz&estado=SP&cidade=Campinas&categoria=Música
```

O fluxo é aproximadamente:

```text
URL
 ↓
Search Params
 ↓
Filtros
 ↓
Query Key
 ↓
TanStack Query
 ↓
API
```

Essa decisão permite:

- compartilhar pesquisas através da URL;
- manter os filtros após atualizar a página;
- utilizar a navegação de voltar e avançar do navegador;
- tornar o estado da busca reproduzível;
- integrar os filtros às query keys do TanStack Query.

---

## Gerenciamento de server state

O **TanStack Query** é responsável pelo gerenciamento dos dados provenientes da API.

Entre os recursos utilizados estão:

- `useQuery`;
- `useInfiniteQuery`;
- query keys;
- cache;
- `staleTime`;
- retry condicionado ao tipo de erro;
- exponential backoff;
- estados de loading;
- estados de fetching;
- paginação infinita.

A configuração global também limita retries a erros em que uma nova tentativa pode fazer sentido, como:

```text
408
425
429
500
502
503
504
```

Isso evita repetir automaticamente requisições que falharam por erros que dificilmente seriam solucionados apenas com uma nova tentativa.

---

## Scroll infinito

A página de eventos utiliza `useInfiniteQuery` para carregar novas páginas conforme o usuário avança pela listagem.

A interface diferencia o carregamento inicial do carregamento de páginas adicionais.

```text
Primeira página
      ↓
Renderização
      ↓
Usuário chega ao final
      ↓
fetchNextPage()
      ↓
Próxima página
      ↓
Eventos são adicionados à lista
```

Isso permite manter uma experiência contínua sem paginação tradicional.

---

## Design System e Tailwind CSS

O Tailwind CSS é utilizado em conjunto com tokens semânticos definidos para o projeto.

Em vez de depender apenas de valores visuais específicos, a interface trabalha com conceitos como:

```text
brand-primary
surface-card
text-primary
layout-section
heading-page
radius-card
```

O projeto possui tokens relacionados a:

- cores;
- tipografia;
- espaçamento;
- border radius;
- superfícies;
- estados de interação;
- feedback.

Essa estratégia ajuda a manter consistência visual e facilita mudanças de tema.

---

## Tema claro e escuro

A aplicação possui suporte aos temas **light** e **dark**.

A responsabilidade pelo tema é isolada em uma feature própria:

```text
features/
└── theme/
    ├── ThemeContext.ts
    ├── ThemeProvider.tsx
    └── useTheme.ts
```

Isso evita espalhar regras relacionadas à aparência global por diferentes componentes.

---

## Performance

Algumas estratégias utilizadas no projeto incluem:

- lazy loading das páginas;
- code splitting através do React Router;
- lazy loading do mapa;
- lazy loading de imagens;
- uso de `srcSet`;
- uso de `sizes`;
- definição de prioridade para imagens importantes;
- cache através do TanStack Query;
- análise das páginas utilizando Lighthouse.

As principais rotas foram avaliadas em diferentes combinações de dispositivo e tema.

### Lighthouse

<!-- Adicione aqui prints dos relatórios finais após o deploy -->

```md
![Lighthouse Desktop](./docs/images/lighthouse-desktop.png)

![Lighthouse Mobile](./docs/images/lighthouse-mobile.png)
```

---

## Acessibilidade

Durante o desenvolvimento foram considerados aspectos como:

- HTML semântico;
- contraste entre texto e fundo;
- estados de foco;
- navegação por teclado;
- textos alternativos para imagens;
- estados de feedback compreensíveis;
- comportamento responsivo;
- análise com ferramentas automatizadas.

---

## Testes

O projeto possui testes unitários e de integração utilizando **Vitest** e **React Testing Library**.

O **Mock Service Worker (MSW)** é utilizado para interceptar requisições HTTP durante os testes, permitindo validar fluxos da aplicação sem depender diretamente da disponibilidade da Ticketmaster.

Entre os cenários testados estão:

- transformação dos dados da API;
- categorização dos eventos;
- manipulação de search params;
- formatação de datas;
- formatação de preços;
- comportamento dos cards;
- estados da página de eventos;
- aplicação de filtros;
- integração entre listagem e detalhes do evento.

### Executar os testes

```bash
yarn test
```

### Executar em modo watch

```bash
yarn test:watch
```

### Resultado dos testes

<!-- Opcional: adicione um print da execução dos testes -->

```md
![Testes](./docs/images/tests.png)
```

---

## Como executar

### Pré-requisitos

- Node.js
- Yarn
- Chave de acesso à Ticketmaster Discovery API

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
```

### 2. Entre na pasta

```bash
cd agenda-cultural-web
```

### 3. Instale as dependências

```bash
yarn
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```env
VITE_TICKETMASTER_API_URL=https://app.ticketmaster.com/
VITE_TICKETMASTER_API_KEY=sua-chave-aqui
```

### 5. Execute a aplicação

```bash
yarn dev
```

---

## Scripts

| Comando           | Descrição                              |
| ----------------- | -------------------------------------- |
| `yarn dev`        | Executa o projeto em desenvolvimento   |
| `yarn build`      | Gera o build de produção               |
| `yarn preview`    | Executa localmente o build de produção |
| `yarn lint`       | Executa o ESLint                       |
| `yarn test`       | Executa os testes                      |
| `yarn test:watch` | Executa os testes em modo watch        |

---

## Principais aprendizados

### TanStack Query

Um dos principais aprendizados foi entender **server state como uma categoria diferente do estado local da interface**.

Em vez de armazenar manualmente dados, estados de loading, erros e controle de cache, o TanStack Query permite declarar quais dados a interface precisa e gerenciar o ciclo de vida dessas informações.

Também foi possível compreender melhor como **query keys representam declarativamente as dependências de uma consulta**.

---

### Estado representado pela URL

Utilizar os parâmetros da URL para representar os filtros mostrou como determinados estados podem existir fora dos componentes React.

Isso tornou a busca:

- persistente;
- compartilhável;
- navegável;
- reproduzível.

---

### Organização por feature

O projeto também serviu para experimentar uma estrutura diferente da organização puramente baseada em tipos de arquivos.

Agrupar API, componentes e modelos relacionados ao mesmo domínio tornou mais simples localizar e evoluir funcionalidades.

---

### Isolamento de APIs externas

A criação de DTOs e mappers tornou clara a importância de evitar que contratos externos sejam utilizados diretamente em toda a aplicação.

Essa separação cria uma fronteira entre:

```text
dados externos
```

e:

```text
modelo utilizado pela aplicação
```

reduzindo o acoplamento.

---

### Tailwind além das utility classes

O projeto também foi utilizado para compreender como Tailwind CSS pode fazer parte de uma estrutura maior de estilos.

A utilização de design tokens e nomes semânticos permitiu construir uma interface consistente sem depender apenas de valores visuais espalhados pelos componentes.

---

### Performance baseada em medição

O uso do Lighthouse ajudou a reforçar que otimizações devem partir de **problemas observáveis e métricas**, em vez da aplicação indiscriminada de técnicas de otimização.

---

## Objetivo do projeto

Mais do que implementar uma agenda de eventos, o objetivo foi utilizar um produto relativamente simples para explorar práticas presentes em aplicações frontend modernas:

```text
React
+
TypeScript
+
API externa
+
Server State
+
Roteamento
+
URL State
+
Design System
+
Testes
+
Performance
```

O projeto faz parte de uma sequência de estudos voltada à consolidação de conhecimentos de frontend e à evolução posterior para aplicações full stack.
