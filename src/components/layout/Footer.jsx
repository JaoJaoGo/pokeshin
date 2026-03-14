export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#d8c7a1]/15 bg-[#1a1f2b]/90">
      <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-[#cdbd98]">
        <p className="font-semibold text-[#e6d3a3]">
          Pokeshin — Pokedex de personagens de Genshin Impact
        </p>

        <p className="mt-2">
          Projeto feito para estudo e prática com React + Vite.
        </p>

        <p className="mt-2 text-xs text-[#9f8f6b]">
          Dados coletados de:
        </p>

        <p className="text-xs">
          https://game8.co/games/Genshin-Impact
        </p>

        <p className="text-xs">
          https://genshin--impact-fandom-com.translate.goog/wiki/Genshin_Impact_Wiki?_x_tr_sl=en&_x_tr_tl=pt&_x_tr_hl=pt&_x_tr_pto=tc
        </p>

        <p className="mt-4 text-xs text-[#8a7a56]">
          Este projeto não possui fins lucrativos e foi criado apenas para aprendizado e passatempo.
        </p>
      </div>
    </footer>
  );
}