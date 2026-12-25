interface FilterTabsProps {
  label: string
  options: { value: string | null; label: string }[]
  value: string | null
  onChange: (value: string | null) => void
}

export function FilterTabs({ label, options, value, onChange }: FilterTabsProps) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label={label}>
      <div className="flex w-max gap-x-6 sm:w-auto sm:flex-wrap">
        {options.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={`min-h-11 whitespace-nowrap border-b-2 text-[15px] font-medium transition-colors ${option.value === value ? 'border-accent-400 text-mist-50' : 'border-transparent text-mist-400 hover:text-mist-50'}`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
