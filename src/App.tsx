import { ThemeSelector } from "./components/ThemeSelector";

export default function App() {
  return (
    <div className="flex flex-col gap-stack-lg p-inset-md">
      <ThemeSelector />
      <div className="bg-surface-background-primary">
        <article className="flex flex-col gap-stack-md bg-surface-card pb-inset-md">
          <h1 className="text-heading-page text-foreground-primary">
            Descubra experiências culturais
          </h1>

          <h2 className="text-heading-section text-foreground-primary">
            Eventos em destaque
          </h2>

          <h3 className="text-heading-component text-foreground-primary">
            Festival de música independente
          </h3>

          <p className="text-body-primary text-foreground-primary">
            Explore shows, exposições, peças, feiras e workshops na sua cidade.
          </p>

          <p className="text-body-secondary text-foreground-secondary">
            Sábado, às 19h · Centro Cultural
          </p>

          <span className="text-caption-auxiliary text-foreground-tertiary">
            Classificação livre
          </span>
        </article>

        <article
          className="
    flex
    flex-col
    gap-stack-sm
    rounded-2xl
    border
    border-border-subtle
    bg-surface-card
    p-inset-lg
  "
        >
          <h2 className="text-heading-component text-foreground-primary">
            Festival de música independente
          </h2>

          <p className="text-body-secondary text-foreground-secondary">
            Sábado, às 19h · Centro Cultural
          </p>

          <div className="mt-stack-md flex items-center gap-inline-xs">
            <button
              className="
        rounded-xl
        bg-brand-primary
        px-inset-md
        py-inset-sm
        text-body-secondary
        text-brand-on-primary
      "
            >
              Ver evento
            </button>
          </div>
        </article>
      </div>

      <button
        className="
    bg-brand-primary
    text-brand-on-primary
    hover:bg-brand-primary-hover
    active:bg-brand-primary-pressed
    focus-visible:outline-2
    focus-visible:outline-brand-focus
    p-inset-md
  "
      >
        Ver evento
      </button>
      <div
        className="
    border
    border-success-border
    bg-success-surface
    text-success-foreground
  "
      >
        Inscrição realizada com sucesso.
      </div>
      <div
        className="
    border
    border-success-border
    bg-success-surface
    text-success-foreground
  "
      >
        Inscrição realizada com sucesso.
      </div>
      <div className="bg-brand-gradient text-brand-on-primary">
        Agenda Cultural
      </div>
    </div>
  );
}
