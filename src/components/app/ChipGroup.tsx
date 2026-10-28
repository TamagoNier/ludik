export interface ChipOption<T> {
  value: T;
  label: string;
}

interface ChipGroupProps<T> {
  /** Identifiant unique du groupe, sert de base aux ids d'accessibilité. */
  id: string;
  label: string;
  options: Array<ChipOption<T>>;
  value: T;
  onChange: (value: T) => void;
}

/** Groupe de puces de filtre à sélection unique (charte : `aria-pressed` obligatoire). */
export default function ChipGroup<T extends string | number>({
  id,
  label,
  options,
  value,
  onChange,
}: ChipGroupProps<T>) {
  return (
    <div className="field">
      <span className="field__label" id={`${id}-label`}>
        {label}
      </span>
      <div className="chips" role="group" aria-labelledby={`${id}-label`}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              className={`choice${selected ? ' choice--on' : ''}`}
              type="button"
              key={option.value}
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
