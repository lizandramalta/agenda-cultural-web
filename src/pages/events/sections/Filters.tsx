import { EventCategory, type EventSearchFilters } from "@/features/events";
import { PageContainer } from "@/shared/layout";
import { getDatePreset, getDateRange, type DatePreset } from "@/shared/lib";
import { ChevronDown, ChevronUp, Locate, Search } from "lucide-react";
import { useEffect, useState, type FocusEvent } from "react";
import { useSearchParams } from "react-router";

type EventFilters = Omit<EventSearchFilters, "startDate" | "endDate"> & {
  datePreset?: DatePreset;
};

const datePresets: { label: string; value: DatePreset }[] = [
  { label: "Hoje", value: "today" },
  { label: "Amanhã", value: "tomorrow" },
  { label: "Fim de semana", value: "weekend" },
];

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

type DropdownOption = {
  label: string;
  value: string;
};

type FiltersProps = {
  filters: EventSearchFilters;
};

export function Filters({ filters }: FiltersProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [draftFilters, setDraftFilters] = useState<EventFilters>(() =>
    getDraftFilters(filters),
  );
  const [, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(filters.query ?? "");
  const selectedState = locations.find(
    (location) => location.stateCode === filters.stateCode,
  );

  const activeFiltersCount =
    Number(Boolean(filters.category)) + Number(Boolean(filters.startDate));

  const toggleFilters = () => {
    if (!showFilters) {
      setDraftFilters(getDraftFilters(filters));
    }
    setShowFilters(!showFilters);
  };

  const toggleDatePreset = (datePreset: DatePreset) => {
    setDraftFilters((current) => ({
      ...current,
      datePreset: current.datePreset === datePreset ? undefined : datePreset,
    }));
  };

  const toggleCategory = (category: EventCategory) => {
    setDraftFilters((current) => ({
      ...current,
      category: current.category === category ? undefined : category,
    }));
  };

  const clearFilters = () => {
    setDraftFilters({});
    setSearchParams((params) => {
      params.delete("categoria");
      params.delete("aPartirDe");
      params.delete("ate");
      return params;
    });
  };

  const applyFilters = () => {
    const { category, datePreset } = draftFilters;
    const { startDate, endDate } = getDateRange(datePreset);

    setSearchParams((params) => {
      if (category) {
        params.set("categoria", category);
      } else {
        params.delete("categoria");
      }

      if (startDate && endDate) {
        params.set("aPartirDe", startDate);
        params.set("ate", endDate);
      } else {
        params.delete("aPartirDe");
        params.delete("ate");
      }

      return params;
    });
  };

  const selectState = (stateCode: string) => {
    setSearchParams((params) => {
      if (stateCode) params.set("estado", stateCode);
      else params.delete("estado");
      params.delete("cidade");
      return params;
    });
  };

  const selectCity = (city: string) => {
    setSearchParams((params) => {
      if (city) params.set("cidade", city);
      else params.delete("cidade");
      return params;
    });
  };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSearchParams((params) => {
        const normalizedQuery = query.trim();

        if (normalizedQuery) {
          params.set("keyword", normalizedQuery);
        } else {
          params.delete("keyword");
        }

        return params;
      });
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [query, setSearchParams]);

  return (
    <div className="sticky top-[5.8rem] z-40 bg-surface-background-primary py-inset-md flex flex-col gap-stack-md">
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
      <PageContainer>
        <div className="bg-surface-elevated p-inset-md rounded-surface border-b-2 border-foreground-default shadow-[0_0.8rem_1.6rem_rgb(15_23_42/12%)]">
          <div
            id="events-filters"
            onClick={toggleFilters}
            className="flex items-center justify-between gap-inline-md pb-inset-sm cursor-pointer"
          >
            <div className="flex items-center md:justify-between gap-inline-md">
              <p
                id="event-filters-title"
                className="text-body-primary text-foreground-primary font-bold"
              >
                Filtrar eventos
              </p>
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-primary-hover px-inline-2xs text-brand-on-primary text-body-secondary">
                {activeFiltersCount}
              </span>
            </div>
            <button
              type="button"
              className="min-h-11 font-bold text-foreground-secondary hover:opacity-70"
            >
              {showFilters ? <ChevronUp /> : <ChevronDown />}
            </button>
          </div>
          <div
            className={`${showFilters ? "flex" : "hidden"} flex-col lg:flex-row gap-inset-lg border-t-2 border-foreground-default py-inset-md`}
          >
            <fieldset>
              <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
                Quando
              </legend>
              <div className="flex flex-wrap gap-inline-xs">
                {datePresets.map((preset) => {
                  const isSelected = draftFilters.datePreset === preset.value;

                  return (
                    <button
                      key={preset.value}
                      type="button"
                      aria-pressed={isSelected}
                      className={`min-h-11 cursor-pointer rounded-full border px-inset-sm py-inset-xs text-caption-auxiliary font-semibold transition-colors ${
                        isSelected
                          ? "border-brand-primary bg-brand-primary-soft text-brand-primary"
                          : "border-foreground-tertiary bg-surface-card text-foreground-secondary hover:bg-surface-hover"
                      }`}
                      onClick={() => toggleDatePreset(preset.value)}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="flex-1 flex-col">
              <legend className="mb-stack-xs text-body-secondary font-bold text-foreground-primary">
                Categorias
              </legend>
              <div className="flex flex-wrap gap-inline-xs">
                {Object.values(EventCategory).map((eventCategory) => {
                  const isSelected = draftFilters.category === eventCategory;

                  return (
                    <button
                      key={eventCategory}
                      type="button"
                      aria-pressed={isSelected}
                      className={`min-h-11 cursor-pointer rounded-full border px-inset-sm py-inset-xs text-caption-auxiliary font-semibold transition-colors ${
                        isSelected
                          ? "border-brand-primary bg-brand-primary-soft text-brand-primary"
                          : "border-foreground-tertiary bg-surface-card text-foreground-secondary hover:bg-surface-hover"
                      }`}
                      onClick={() => toggleCategory(eventCategory)}
                    >
                      {eventCategory}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div className="flex flex-col gap-inset-sm">
              <button
                type="button"
                className="min-h-11 cursor-pointer rounded-control bg-brand-primary-hover px-inset-md py-inset-sm text-body-secondary font-bold text-brand-on-primary transition-colors hover:bg-brand-primary-pressed"
                onClick={applyFilters}
              >
                Aplicar filtros
              </button>
              <button
                type="button"
                className="min-h-11 cursor-pointer rounded-control px-inset-md py-inset-sm text-body-secondary font-semibold text-foreground-secondary hover:text-foreground-link"
                onClick={clearFilters}
              >
                Limpar
              </button>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}

type DropdownProps = {
  ariaLabel: string;
  disabled?: boolean;
  icon: React.ReactNode;
  onChange: (value: string) => void;
  options: DropdownOption[];
  placeholder: string;
  value: string;
};

function Dropdown({
  ariaLabel,
  disabled = false,
  icon,
  onChange,
  options,
  placeholder,
  value,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedLabel = options.find((option) => option.value === value)?.label;

  const closeWhenFocusLeaves = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  };

  const choose = (nextValue: string) => {
    onChange(nextValue);
    setIsOpen(false);
  };

  return (
    <div className="relative" onBlur={closeWhenFocusLeaves}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={() => setIsOpen((current) => !current)}
        className="flex min-h-11 w-full items-center gap-inline-md rounded-control border-2 border-foreground-default px-inset-md text-left text-foreground-primary outline-none focus-visible:border-foreground-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="shrink-0 text-foreground-tertiary">{icon}</span>
        <span
          className={`min-w-0 flex-1 truncate ${selectedLabel ? "" : "text-foreground-tertiary"}`}
        >
          {selectedLabel ?? placeholder}
        </span>
        <ChevronDown className="shrink-0 text-foreground-tertiary" size={16} />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 top-full z-50 mt-stack-xs max-h-60 overflow-y-auto rounded-control border-2 border-foreground-default bg-surface-elevated p-inset-xs shadow-[0_0.8rem_1.6rem_rgb(15_23_42/18%)]"
        >
          <button
            type="button"
            role="option"
            aria-selected={!value}
            onClick={() => choose("")}
            className="block min-h-11 w-full rounded-control px-inset-sm py-inset-xs text-left text-foreground-secondary hover:bg-surface-hover"
          >
            {placeholder}
          </button>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              onClick={() => choose(option.value)}
              className={`block min-h-11 w-full rounded-control px-inset-sm py-inset-xs text-left hover:bg-surface-hover ${
                option.value === value
                  ? "bg-surface-selected text-foreground-primary font-semibold"
                  : "text-foreground-secondary"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function getDraftFilters(filters: EventSearchFilters): EventFilters {
  return {
    category: filters.category,
    datePreset: getDatePreset(filters.startDate, filters.endDate),
  };
}
