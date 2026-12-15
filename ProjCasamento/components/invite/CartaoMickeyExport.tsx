import { existsSync } from "node:fs";
import path from "node:path";
import { SimboloMickey } from "@/components/invite/SimboloMickey";
import { getDataHoraConviteUppercase, nomeDestaque, type EventoPublico } from "@/lib/evento";

const pontinhosBrancos = {
  backgroundImage: "radial-gradient(circle at 14px 14px, rgba(255,255,255,0.22) 5px, transparent 6px)",
  backgroundSize: "28px 28px",
};

/** Cartão horizontal limpo (sem botões nem cronômetro) para exportar PNG/PDF. */
export default function CartaoMickeyExport({
  evento,
  cardId = "cartao-mickey-export",
}: {
  evento: EventoPublico;
  cardId?: string;
}) {
  const nome = nomeDestaque(evento);
  const idade = evento.titulo.match(/(\d+)\s*anos?/i)?.[1];
  const dataHora = getDataHoraConviteUppercase(evento);
  const temCapa = existsSync(path.join(process.cwd(), "public", "eventos", evento.slug, "capa.png"));

  return (
    <div
      id={cardId}
      className="relative flex overflow-hidden rounded-2xl border-4 border-black bg-white text-center shadow-2xl"
      style={{ width: 1600, height: 900, containerType: "size" }}
    >
      <div
        className="relative h-full w-[42%] shrink-0 border-r-[6px] border-[#FFC400] bg-invite-olive"
        style={pontinhosBrancos}
      >
        <div className="absolute inset-x-[6%] bottom-0 top-[5%] flex flex-col items-center">
          <div className="relative min-h-0 w-full flex-1">
            {temCapa ? (
              // eslint-disable-next-line @next/next/no-img-element -- captura em canvas precisa de <img>
              <img
                src={`/eventos/${evento.slug}/capa.png`}
                alt={nome}
                className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]"
                crossOrigin="anonymous"
              />
            ) : (
              <div className="flex h-full w-full items-end justify-center">
                <SimboloMickey className="h-auto max-h-full w-[72%]" />
              </div>
            )}
          </div>
          {idade ? (
            <p
              className="font-nomes-noivos shrink-0 py-5 text-center text-[5.5rem] font-bold leading-none text-[#FFC400]"
              style={{ WebkitTextStroke: "0.06em #111111", paintOrder: "stroke fill" }}
            >
              {idade} {idade === "1" ? "ano" : "anos"}
            </p>
          ) : null}
        </div>
      </div>

      <div className="relative flex min-w-0 flex-1 flex-col items-center justify-center gap-5 px-12 py-10">
        <SimboloMickey className="absolute right-8 top-8 h-auto w-16" />
        <p className="max-w-[90%] font-invite-caps text-xl font-bold uppercase leading-snug tracking-[0.1em] text-black">
          Você está convidado para o aniversário de
        </p>
        <h1 className="font-nomes-noivos text-[7.5rem] leading-[0.95] text-invite-olive">{nome}</h1>
        <p className="font-invite-caps text-2xl font-semibold text-black">
          Venha celebrar com a gente esse dia tão especial!
        </p>
        {dataHora ? (
          <p className="rounded-full bg-black px-8 py-3 font-invite-caps text-lg font-semibold uppercase tracking-[0.1em] text-[#FFC400]">
            {dataHora}
          </p>
        ) : null}
        {evento.localNome || evento.localEndereco ? (
          <div className="flex flex-col items-center gap-1">
            {evento.localNome ? (
              <p className="font-invite-caps text-2xl font-bold uppercase tracking-[0.1em] text-invite-olive">
                {evento.localNome}
              </p>
            ) : null}
            {evento.localEndereco ? (
              <p className="max-w-[34rem] font-sans text-lg text-black/70">{evento.localEndereco}</p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
