import Link from "next/link";
import { getAdminAtual } from "@/lib/admin-sessao";
import { getEventoAtual, toEventoPublico } from "@/lib/evento-atual";
import LoginForm from "../LoginForm";
import CartaoMickeyExport from "@/components/invite/CartaoMickeyExport";
import BaixarConviteClient from "./BaixarConviteClient";

export const dynamic = "force-dynamic";

const CARD_ID = "cartao-mickey-export";

export default async function BaixarConvitePage() {
  const eventoRow = await getEventoAtual();
  if (!eventoRow) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-stone-50 px-6">
        <p className="text-sm text-stone-600">Nenhum evento configurado para este endereço.</p>
      </main>
    );
  }

  const admin = await getAdminAtual();
  if (!admin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-stone-100/90 via-stone-50 to-white px-6 py-24">
        <div className="w-full max-w-sm">
          <LoginForm titulo={eventoRow.titulo || eventoRow.anfitrioes || "Painel do convite"} />
        </div>
      </main>
    );
  }

  const evento = toEventoPublico(eventoRow);
  const slugArquivo = (evento.titulo || evento.slug)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

  if (evento.tema !== "mickey") {
    return (
      <main className="min-h-screen bg-zinc-100 px-6 py-10">
        <div className="mx-auto max-w-lg rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
          <p className="font-heading text-xl text-zinc-900">Exportação disponível no tema Mickey</p>
          <p className="mt-3 text-sm text-zinc-600">
            Este evento usa outro visual. Por enquanto o download em PNG/PDF está pronto para o convite do Henry.
          </p>
          <Link href="/admin" className="mt-6 inline-block text-sm font-medium text-casamento-oliva-escuro underline">
            Voltar ao painel
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-200/80 px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-5">
        <header className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Exportar</p>
          <h1 className="mt-1 font-heading text-2xl font-semibold text-zinc-900">Convite em PNG e PDF</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Só a parte principal do cartão (sem botões e sem cronômetro). Use no WhatsApp, impressão ou redes.
          </p>
          <div className="mt-4">
            <BaixarConviteClient cardId={CARD_ID} nomeArquivo={`convite-${slugArquivo || "henry"}`} />
          </div>
        </header>

        {/* Tamanho real 1600×900 (sem scale): a captura PNG/PDF fica nítida. */}
        <div className="overflow-auto rounded-2xl border border-zinc-300 bg-zinc-300/50 p-4">
          <CartaoMickeyExport evento={evento} cardId={CARD_ID} />
        </div>
      </div>
    </main>
  );
}
