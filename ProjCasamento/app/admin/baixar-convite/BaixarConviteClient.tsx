"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

type Props = {
  cardId: string;
  nomeArquivo: string;
};

function baixarBlob(dataUrl: string, nome: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = nome;
  a.click();
}

export default function BaixarConviteClient({ cardId, nomeArquivo }: Props) {
  const [status, setStatus] = useState("");
  const ocupado = useRef(false);

  async function capturar(): Promise<string> {
    const no = document.getElementById(cardId);
    if (!no) throw new Error("Cartão não encontrado.");
    // Espera fontes/imagens estabilizarem um pouco
    await new Promise((r) => setTimeout(r, 200));
    return toPng(no, {
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: "#ffffff",
    });
  }

  async function baixarPng() {
    if (ocupado.current) return;
    ocupado.current = true;
    setStatus("Gerando PNG…");
    try {
      const dataUrl = await capturar();
      baixarBlob(dataUrl, `${nomeArquivo}.png`);
      setStatus("PNG baixado.");
    } catch (e) {
      console.error(e);
      setStatus("Não deu para gerar o PNG. Tente de novo.");
    } finally {
      ocupado.current = false;
    }
  }

  async function baixarPdf() {
    if (ocupado.current) return;
    ocupado.current = true;
    setStatus("Gerando PDF…");
    try {
      const dataUrl = await capturar();
      const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const margin = 8;
      const maxW = pageW - margin * 2;
      const maxH = pageH - margin * 2;
      // Cartão 16:9
      let w = maxW;
      let h = (w * 9) / 16;
      if (h > maxH) {
        h = maxH;
        w = (h * 16) / 9;
      }
      const x = (pageW - w) / 2;
      const y = (pageH - h) / 2;
      pdf.addImage(dataUrl, "PNG", x, y, w, h);
      pdf.save(`${nomeArquivo}.pdf`);
      setStatus("PDF baixado.");
    } catch (e) {
      console.error(e);
      setStatus("Não deu para gerar o PDF. Tente de novo.");
    } finally {
      ocupado.current = false;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href="/admin"
        className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm hover:bg-zinc-50"
      >
        ← Voltar ao painel
      </Link>
      <button
        type="button"
        onClick={baixarPng}
        className="rounded-xl bg-invite-olive px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
      >
        Baixar PNG
      </button>
      <button
        type="button"
        onClick={baixarPdf}
        className="rounded-xl border-2 border-black bg-[#FFC400] px-5 py-2.5 text-sm font-semibold text-black shadow-sm hover:opacity-95"
      >
        Baixar PDF
      </button>
      {status ? <p className="text-sm text-zinc-600">{status}</p> : null}
    </div>
  );
}
