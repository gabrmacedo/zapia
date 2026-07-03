import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function CadastroPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center">
          ZapIA
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Crie sua conta
        </p>

        <div className="space-y-4">

          <Input placeholder="Seu nome" />

          <Input placeholder="Seu e-mail" />

          <Input
            type="password"
            placeholder="Senha"
          />

          <Input
            type="password"
            placeholder="Confirmar senha"
          />

          <Button>
            Criar Conta
          </Button>

        </div>

        <div className="text-center mt-6">

          <p className="text-gray-500">
            Já possui conta?
          </p>

          <Link
            href="/login"
            className="text-blue-600 hover:underline font-semibold"
          >
            Entrar
          </Link>

        </div>

      </div>
    </main>
  );
}