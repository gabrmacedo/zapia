import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-2">
          ZapIA
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Bem-vindo de volta!
        </p>

        <div className="space-y-4">
          <Input placeholder="Seu e-mail" />

          <Input
            type="password"
            placeholder="Sua senha"
          />
          <div className="text-right">
            <Link
                href="/recuperar-senha"
                className="text-sm text-blue-600 hover:underline"
              >
                Esqueceu sua senha?
              </Link>
          </div>

          <Button>
            Entrar
          </Button>

          <div className="text-center mt-6">
            <p className="text-gray-500">
              Ainda não tem uma conta?
            </p>
            <Link
              href="/cadastro"
              className="text-blue-600 font-semibold hover:underline"
            >
              Criar uma conta
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}