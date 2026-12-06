"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type Estado = "listo" | "copiado" | "error";

// Copia un comando al portapapeles desde el terminal. Si el portapapeles no existe (contexto
// sin permisos, navegador antiguo), lo dice en pantalla en vez de fingir que copió.
export function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [estado, setEstado] = useState<Estado>("listo");
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (temporizador.current) clearTimeout(temporizador.current);
  }, []);

  async function copiar() {
    if (temporizador.current) clearTimeout(temporizador.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("sin portapapeles");
      await navigator.clipboard.writeText(text);
      setEstado("copiado");
      temporizador.current = setTimeout(() => setEstado("listo"), 2000);
    } catch {
      setEstado("error");
      temporizador.current = setTimeout(() => setEstado("listo"), 3000);
    }
  }

  return (
    <button
      type="button"
      onClick={copiar}
      aria-label={label}
      className={cn(
        // 44x44 mínimo aunque el icono sea de 16; el fondo solo aparece al pasar o enfocar.
        "inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-2 font-mono text-[12px] text-white/70 transition-[color,background-color,scale] duration-160 ease-snappy hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.94]",
        estado === "copiado" && "bg-white/10 text-white",
        estado === "error" && "text-white/80",
        className,
      )}
    >
      {estado === "copiado" ? (
        <Check aria-hidden className="size-4" strokeWidth={2} />
      ) : (
        <Copy aria-hidden className="size-4" strokeWidth={1.75} />
      )}
      {estado === "copiado" ? <span>Copiado</span> : null}
      {estado === "error" ? <span>No se pudo copiar</span> : null}
      <span aria-live="polite" className="sr-only">
        {estado === "copiado" ? "Comando copiado al portapapeles." : null}
        {estado === "error" ? "No se pudo copiar el comando. Cópialo a mano." : null}
      </span>
    </button>
  );
}
