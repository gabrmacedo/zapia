import Link from "next/link";
import link from "next/link";
export function Navbar() {
  return (
    <header className="w-full border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-2xl font-bold text-blue-500">
          ZapIA
        </h1>
        <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-lg"
          >
            Entrar
            </Link>

      </div>
    </header>
  );
}