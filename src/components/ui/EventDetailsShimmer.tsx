export function EventDetailsShimmer() {
  return (
    <div
      className="flex animate-pulse flex-col gap-inset-lg"
      role="status"
      aria-label="Carregando detalhes do evento"
    >
      <div className="grid grid-cols-1 gap-inset-md md:grid-cols-2">
        <div className="min-h-[28rem] rounded-card-featured bg-surface-hover" />

        <div className="flex flex-col justify-center gap-inset-xl">
          <div className="h-8 w-4/5 rounded-control-small bg-surface-hover" />
          <div className="flex flex-col gap-inset-sm">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="h-24 rounded-card border-2 border-foreground-default bg-surface-card p-inset-md"
              >
                <div className="h-full w-2/3 rounded-control-small bg-surface-hover" />
              </div>
            ))}
          </div>
          <div className="h-11 w-full rounded-control bg-surface-hover sm:w-64" />
        </div>
      </div>

      <div className="flex flex-col gap-stack-lg rounded-card border-2 border-foreground-default bg-surface-card p-layout-section-compact">
        <div className="h-7 w-2/3 rounded-control-small bg-surface-hover" />
        <div className="h-80 w-full rounded-card-featured bg-surface-hover" />
      </div>
    </div>
  );
}
