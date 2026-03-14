export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Buscar personagem..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-[#d8c7a1]/25 bg-[#2b3347]/80 px-5 py-4 text-[#f6f1e7] placeholder:text-[#cbbba0]/70 shadow-[0_10px_30px_rgba(0,0,0,0.18)] outline-none transition focus:border-[#e2c98d] focus:ring-2 focus:ring-[#e2c98d]/20"
      />
    </div>
  );
}