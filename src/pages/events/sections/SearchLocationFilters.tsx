import { PageContainer } from "@/shared/layout";
import { Locate, Search } from "lucide-react";
import { Dropdown } from "./Dropdown";
import { updateEventSearchParams } from "@/features/events";
import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import type { FiltersProps } from "./Filters";

const locations = [
  {
    stateCode: "SP",
    state: "São Paulo",
    cities: ["São Paulo", "Campinas", "Santos"],
  },
  {
    stateCode: "RJ",
    state: "Rio de Janeiro",
    cities: ["Rio de Janeiro", "Niterói", "Petrópolis"],
  },
  {
    stateCode: "MG",
    state: "Minas Gerais",
    cities: ["Belo Horizonte", "Ouro Preto", "Uberlândia"],
  },
  {
    stateCode: "BA",
    state: "Bahia",
    cities: ["Salvador", "Feira de Santana", "Ilhéus"],
  },
];

export function SearchLocationFilters({ filters }: FiltersProps) {
  const [, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(filters.query ?? "");

  const selectedState = locations.find(
    (location) => location.stateCode === filters.stateCode,
  );
  const selectState = (stateCode: string) => {
    setSearchParams((params) =>
      updateEventSearchParams(params, { stateCode, city: undefined }),
    );
  };

  const selectCity = (city: string) => {
    setSearchParams((params) => updateEventSearchParams(params, { city }));
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSearchParams((params) => updateEventSearchParams(params, { query }));
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [query, setSearchParams]);

  return (
    <PageContainer>
      <div className="bg-surface-elevated p-inset-md rounded-surface border-b-2 border-foreground-default flex flex-col md:flex-row gap-inset-md">
        <fieldset className="min-w-0 flex-1">
          <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
            Pesquisar
          </legend>
          <form
            className="flex min-h-11 gap-inline-md text-foreground-tertiary border-2 border-foreground-default rounded-control px-inset-md items-center focus-within:border-foreground-primary"
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <Search size={12} />
            <input
              placeholder="Eventos, artistas ou local"
              aria-label="Pesquisar eventos"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-foreground-primary outline-none placeholder:text-foreground-tertiary"
              type="search"
            />
          </form>
        </fieldset>
        <fieldset className="min-w-0 flex-1">
          <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
            Estado
          </legend>
          <Dropdown
            ariaLabel="Selecionar estado"
            icon={<Locate size={12} />}
            value={filters.stateCode ?? ""}
            placeholder="Todos os estados"
            options={locations.map(({ state, stateCode }) => ({
              label: state,
              value: stateCode,
            }))}
            onChange={selectState}
          />
        </fieldset>
        <fieldset className="min-w-0 flex-1">
          <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
            Cidade
          </legend>
          <Dropdown
            ariaLabel="Selecionar cidade"
            icon={<Locate size={12} />}
            value={filters.city ?? ""}
            placeholder={
              selectedState ? "Todas as cidades" : "Selecione um estado"
            }
            options={(selectedState?.cities ?? []).map((city) => ({
              label: city,
              value: city,
            }))}
            onChange={selectCity}
            disabled={!selectedState}
          />
        </fieldset>
      </div>
    </PageContainer>
  );
}
