import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="flex flex-col items-center justify-center min-h-screen px-6">

        <h1 className="text-6xl font-extrabold text-blue-500">
          ZapIA
        </h1>

        <h2 className="text-3xl font-bold mt-6 text-center">
          Sua IA trabalhando no WhatsApp 24 horas por dia.
        </h2>

        <p className="text-gray-300 mt-6 text-center max-w-2xl text-lg">
          A Inteligência Artificial que atende clientes, faz orçamentos,
          agenda horários e trabalha no seu WhatsApp 24 horas por dia.
        </p>

        <div className="flex gap-4 mt-10">

          <Button> 
            Começar Agora
          </Button>

          <button className="border border-blue-500 hover:bg-blue-500 transition px-8 py-4 rounded-xl">
            Entrar
          </button>

        </div>

        <div className="mt-16 space-y-4 text-lg">

          <p>✅ Atendimento automático</p>

          <p>✅ Orçamentos inteligentes</p>

          <p>✅ Agendamentos</p>

          <p>✅ CRM integrado</p>

          <p>✅ Recuperação de clientes</p>

        </div>

      </section>

    </main>
  );
}