import { ChevronDown } from "lucide-react";
import { useState, type FocusEvent } from "react";

type DropdownOption = {
  label: string;
  value: string;
};

type DropdownProps = {
  ariaLabel: string;
  disabled?: boolean;
  icon: React.ReactNode;
  onChange: (value: string) => void;
  options: DropdownOption[];
  placeholder: string;
  value: string;
};

export function Dropdown({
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
