function SelectField({ label, value, onChange, options }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold tracking-wide text-[#e7d7af]">
        {label}
      </span>

      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-2xl border border-[#d8c7a1]/25 bg-[#2b3347]/80 px-4 py-3 pr-10 text-[#f6f1e7] shadow-[0_10px_30px_rgba(0,0,0,0.15)] outline-none transition focus:border-[#e2c98d] focus:ring-2 focus:ring-[#e2c98d]/20"
        >
          <option value="">Todos</option>
          {options.map((option) => (
            <option key={option} value={option} className="text-black">
              {option}
            </option>
          ))}
        </select>

        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#d9c28b]">
          ▾
        </span>
      </div>
    </label>
  );
}

export default function CharacterFilters({
  filters,
  onChange,
  elements,
  weapons,
  regions,
  rarities,
  functions,
}) {
  return (
    <div className="rounded-3xl border border-[#d8c7a1]/20 bg-[#232a3b]/75 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-[#f6f1e7]">Filtros</h2>

        <button
          type="button"
          onClick={() => {
            onChange("element", "");
            onChange("weapon", "");
            onChange("region", "");
            onChange("rarity", "");
            onChange("functionType", "");
          }}
          className="rounded-full border border-[#d8c7a1]/25 px-4 py-2 text-sm font-medium text-[#e6d7b0] transition hover:border-[#e2c98d] hover:bg-[#d8c7a1]/10"
        >
          Limpar filtros
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <SelectField
          label="Elemento"
          value={filters.element}
          onChange={(value) => onChange("element", value)}
          options={elements}
        />

        <SelectField
          label="Arma"
          value={filters.weapon}
          onChange={(value) => onChange("weapon", value)}
          options={weapons}
        />

        <SelectField
          label="Região"
          value={filters.region}
          onChange={(value) => onChange("region", value)}
          options={regions}
        />

        <SelectField
          label="Raridade"
          value={filters.rarity}
          onChange={(value) => onChange("rarity", value)}
          options={rarities}
        />

        <SelectField
          label="Função"
          value={filters.functionType}
          onChange={(value) => onChange("functionType", value)}
          options={functions}
        />
      </div>
    </div>
  );
}