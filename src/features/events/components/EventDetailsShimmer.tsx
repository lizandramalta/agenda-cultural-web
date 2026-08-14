export function EventDetailsShimmer() {
  return (
    <div role="status" aria-label="Carregando detalhes do evento">
      <div>
        <div />

        <div>
          <div />
          <div>
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index}>
                <div />
              </div>
            ))}
          </div>
          <div />
        </div>
      </div>

      <div>
        <div />
        <div />
      </div>
    </div>
  );
}
