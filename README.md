# Agenda Cultural — Workshop de Tailwind CSS

Esta branch contém a aplicação funcional e intencionalmente sem as classes de
estilização. O desafio é reconstruir a interface usando Tailwind e os tokens de
design já configurados no projeto.

## Como usar esta branch

1. Faça um fork ou clone o repositório e selecione a branch:

   ```bash
   git switch learning/tailwind-workshop
   ```

2. Instale as dependências:

   ```bash
   yarn
   ```

3. Crie o arquivo `.env` a partir do exemplo:

   ```bash
   cp .env.example .env
   ```

   Preencha sua chave da [Ticketmaster Discovery API](https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/):

   ```env
   VITE_TICKETMASTER_API_URL=https://app.ticketmaster.com/
   VITE_TICKETMASTER_API_KEY=sua-chave-aqui
   ```

   O arquivo `.env` é ignorado pelo Git e não deve ser enviado ao repositório.

4. Inicie o ambiente de desenvolvimento:

   ```bash
   yarn dev
   ```

5. Abra um componente em `src/` e adicione classes no atributo `className`.
6. Compare o resultado com a branch `main`, que contém a interface finalizada.

A lógica, as rotas, os dados, a semântica e os atributos de acessibilidade já
estão prontos. A ausência de layout visual nesta branch é proposital. O mapa é a
única exceção: ele mantém altura e largura inline porque o Leaflet precisa de um
tamanho explícito para renderizar.

## Tailwind em poucas palavras

O Tailwind aplica pequenas classes utilitárias diretamente no JSX. Cada classe
possui uma responsabilidade:

```tsx
<section className="flex flex-col gap-stack-md rounded-card bg-surface-card p-inset-lg">
  <h2 className="text-heading-section font-bold text-foreground-primary">
    Título da seção
  </h2>
</section>
```

No exemplo, `flex` define o layout, `gap-stack-md` define o espaço vertical,
`rounded-card` usa o raio semântico de cards e `bg-surface-card` aplica uma cor
compatível com os temas claro e escuro.

Variantes são prefixos que aplicam uma classe apenas em determinada condição:

```text
hover:bg-brand-primary-hover  → ao passar o cursor
focus-visible:ring-2          → no foco visível do teclado
md:grid-cols-2                → a partir do breakpoint md
dark:...                      → quando o tema escuro está ativo
```

Os tokens semânticos já mudam de valor com o tema. Portanto, prefira
`bg-surface-card` a uma cor fixa como `bg-white`.

## Tokens disponíveis

Os tokens estão declarados em `src/shared/styles/index.css` por meio de
`@theme`. Eles geram classes Tailwind a partir de seus nomes.

### Cores

Use cores com prefixos como `bg-`, `text-`, `border-` e `ring-`:

| Grupo | Tokens |
| --- | --- |
| Marca | `brand-primary`, `brand-on-primary`, `brand-primary-hover`, `brand-primary-pressed`, `brand-primary-soft`, `brand-on-primary-soft`, `brand-focus` |
| Destaques | `accent-pink`, `accent-pink-soft`, `accent-blue`, `accent-blue-soft`, `accent-green`, `accent-green-soft` |
| Superfícies | `surface-background-primary`, `surface-background-secondary`, `surface-card`, `surface-elevated`, `surface-interactive`, `surface-hover`, `surface-selected`, `surface-disabled`, `surface-overlay` |
| Conteúdo | `foreground-primary`, `foreground-secondary`, `foreground-tertiary`, `foreground-disabled`, `foreground-link`, `foreground-on-brand`, `foreground-on-warning`, `foreground-default` |
| Ícones | `icon-primary`, `icon-secondary`, `icon-disabled`, `icon-brand`, `icon-on-brand` |
| Feedback | `success-*`, `warning-*`, `danger-*`, `info-*`, usando os sufixos `surface`, `foreground`, `border`, `solid` e `on-solid` |

O gradiente da marca está disponível pela utility customizada
`bg-brand-gradient`.

### Espaçamento

| Intenção | Tokens |
| --- | --- |
| Horizontal entre elementos | `inline-2xs`, `inline-xs`, `inline-sm`, `inline-md`, `inline-lg` |
| Vertical entre elementos | `stack-xs`, `stack-sm`, `stack-md`, `stack-lg`, `stack-xl`, `stack-2xl`, `stack-3xl` |
| Espaço interno | `inset-xs`, `inset-sm`, `inset-md`, `inset-lg`, `inset-xl` |
| Margens laterais da página | `layout-gutter-mobile`, `layout-gutter-tablet`, `layout-gutter-desktop`, `layout-gutter-wide` |
| Separação de seções | `layout-section-compact`, `layout-section-default`, `layout-section-spacious`, `layout-section-hero` |

Esses nomes podem ser combinados com utilities compatíveis, por exemplo:
`gap-stack-md`, `px-layout-gutter-mobile`, `p-inset-lg` e
`py-layout-section-default`.

### Tipografia e raios

| Grupo | Tokens/classes |
| --- | --- |
| Fonte | `font-sans`, `font-poppins` |
| Títulos | `text-heading-page`, `text-heading-section`, `text-heading-subsection`, `text-heading-component` |
| Corpo | `text-body-primary`, `text-body-secondary`, `text-caption-auxiliary` |
| Raios primitivos | `rounded-none`, `rounded-xs`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl` |
| Raios semânticos | `rounded-control-small`, `rounded-control`, `rounded-card`, `rounded-card-featured`, `rounded-surface`, `rounded-modal`, `rounded-media` |

Além dos tokens do projeto, todas as utilities padrão do Tailwind continuam
disponíveis, como `flex`, `grid`, `items-center`, `font-bold`, `w-full` e
`min-h-screen`.

## Roteiro sugerido

- [ ] Estruture `AppLayout`, `Header`, `Footer` e `PageContainer`.
- [ ] Estilize a home começando por `Hero`, `Categories` e `Banner`.
- [ ] Crie o grid responsivo e os cards de eventos.
- [ ] Estilize a busca, os filtros e seus estados selecionados.
- [ ] Monte a página de detalhes e preserve o tamanho do mapa.
- [ ] Trabalhe os estados de loading, vazio e erro.
- [ ] Adicione estados `hover`, `focus-visible` e `disabled`.
- [ ] Valide as telas em mobile, tablet e desktop.
- [ ] Confira os temas claro e escuro.
- [ ] Execute `yarn lint`, `yarn test` e `yarn build`.

Uma boa ordem para cada componente é: layout → espaçamento → tipografia →
cores → bordas → responsividade → estados de interação.
