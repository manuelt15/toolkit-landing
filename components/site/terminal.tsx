import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/site/copy-button";

type Line = { text: string; tone?: "prompt" | "muted" | "ok" | "plain" };
type Copy = { text: string; label?: string };

// Bloque de terminal: el "contenido" que aporta el color en este sistema monocromo.
export function Terminal({ title, lines, copy, className, style }: { title?: string; lines: Line[]; copy?: Copy; className?: string; style?: React.CSSProperties }) {
  return (
    <figure
      className={cn("overflow-hidden rounded-md bg-terminal text-left dark:ring-1 dark:ring-hairline text-[11px] leading-[1.6] sm:text-[13px] text-white", className)}
      aria-label={title ? `Terminal: ${title}` : "Terminal"}
      style={style}
    >
      <div className={cn("flex items-center gap-2", copy ? "py-2 pr-2 pl-4 sm:pl-5 sm:pr-3" : "px-4 pt-4 pb-2 sm:px-5")}>
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        {title ? <figcaption className="ml-2 min-w-0 truncate font-mono text-xs text-white/50">{title}</figcaption> : null}
        {copy ? <CopyButton text={copy.text} label={copy.label ?? "Copiar el comando"} className="ml-auto" /> : null}
      </div>
      <pre className="overflow-x-auto px-4 pb-5 font-mono sm:px-5">
        <code>
          {lines.map((l, i) => (
            <span
              key={i}
              style={{ "--i": i } as React.CSSProperties}
              className={cn(
                "linea block whitespace-pre",
                l.tone === "prompt" && "text-white",
                l.tone === "muted" && "text-white/45",
                l.tone === "ok" && "text-white/80",
                (!l.tone || l.tone === "plain") && "text-white/70",
              )}
            >
              {l.tone === "prompt" ? <span className="text-white/40">$ </span> : null}
              {l.text || " "}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
