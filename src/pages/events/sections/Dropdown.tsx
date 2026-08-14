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
    <div onBlur={closeWhenFocusLeaves}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span>{icon}</span>
        <span>{selectedLabel ?? placeholder}</span>
        <ChevronDown size={16} />
      </button>

      {isOpen && (
        <div role="listbox" aria-label={ariaLabel}>
          <button
            type="button"
            role="option"
            aria-selected={!value}
            onClick={() => choose("")}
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
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
