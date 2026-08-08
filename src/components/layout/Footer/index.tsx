import { Title } from "../Title";

export function Footer() {
  return (
    <footer className="bg-surface-elevated px-layout-gutter-desktop py-stack-xl flex justify-between items-center">
      <div className="flex flex-col gap-4">
        <Title />
        <p className="text-caption-auxiliary text-foreground-secondary">
          Descubra, salve e viva a cultura da sua cidade.
        </p>
      </div>
    </footer>
  );
}
