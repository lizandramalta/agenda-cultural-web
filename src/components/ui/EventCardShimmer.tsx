export function EventCardShimmer() {
  return (
    <article
      className="grid h-[52rem] animate-pulse grid-rows-2 overflow-hidden rounded-card-featured border-2 border-foreground-default bg-surface-card sm:h-[56rem]"
      aria-hidden="true"
    >
      <div className="bg-surface-hover" />

      <div className="flex min-h-0 flex-col">
        <div className="flex flex-1 flex-col gap-stack-md p-inset-lg">
          <div className="h-4 w-24 rounded-full bg-surface-hover" />

          <div className="flex flex-col gap-stack-xs">
            <div className="h-7 w-full rounded-control-small bg-surface-hover" />
            <div className="h-7 w-3/4 rounded-control-small bg-surface-hover" />
          </div>

          <div className="flex flex-col gap-stack-sm">
            <div className="h-5 w-1/2 rounded-full bg-surface-hover" />
            <div className="h-5 w-4/5 rounded-full bg-surface-hover" />
          </div>
        </div>

        <div className="flex min-h-16 items-center justify-end border-t-2 border-foreground-default p-inset-md">
          <div className="h-5 w-28 rounded-full bg-surface-hover" />
        </div>
      </div>
    </article>
  );
}
