import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="border-b border-[#d8c7a1]/20 bg-[#202636]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide text-[#f6f1e7] transition hover:text-[#e2c98d]"
        >
          Pokeshin
        </Link>

        <p className="hidden text-sm text-[#cbb98d] md:block">
          Pokedex de personagens de Genshin
        </p>
      </div>
    </header>
  );
}