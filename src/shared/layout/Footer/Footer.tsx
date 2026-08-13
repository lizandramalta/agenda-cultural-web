import { Brand } from "../Brand";

export function Footer() {
  return (
    <footer className="bg-surface-elevated">
      <div className="mx-auto flex w-full max-w-[144rem] items-center justify-between px-layout-gutter-mobile py-stack-xl md:px-layout-gutter-tablet lg:px-layout-gutter-desktop xl:px-layout-gutter-wide">
        <div className="flex flex-col gap-4">
          <Brand />
          <p className="text-caption-auxiliary text-foreground-secondary">
            Descubra e viva a cultura da sua cidade.
          </p>
        </div>
      </div>
    </footer>
  );
}
