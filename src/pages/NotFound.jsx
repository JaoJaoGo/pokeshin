import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4 text-white">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center">
        <h1 className="text-3xl font-bold">404</h1>
        <p className="mt-2 text-zinc-400">Página não encontrada.</p>
        <Link to="/" className="mt-4 inline-block underline">
          Voltar para a home
        </Link>
      </div>
    </div>
  );
}