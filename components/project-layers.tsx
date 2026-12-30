"use client"

import { useState } from "react"

// "How it is built": one tab per layer (frontend, backend, AI...). Click a layer to read what is in it.
export default function ProjectLayers({ layers, label }: { layers: [string, string[]][]; label: string }) {
  const [active, setActive] = useState(0)
  const [name, lines] = layers[active]
  return (
    <div className="grid gap-4 md:grid-cols-[220px_1fr]">
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2 md:flex-col">
        {layers.map(([layer], i) => (
          <button
            key={layer}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-lg border px-4 py-2.5 text-start text-sm font-semibold transition-colors ${
              i === active ? "border-blue bg-blue/10 text-fg" : "border-line text-muted hover:text-fg"
            }`}
          >
            <span className="me-2 font-mono text-xs text-violet">{String(i + 1).padStart(2, "0")}</span>
            {layer}
          </button>
        ))}
      </div>
      <div key={active} role="tabpanel" className="glass rounded-xl p-5 motion-safe:animate-[fade_.3s_ease-out] md:p-6">
        <p className="font-semibold">{name}</p>
        <ul className="mt-3 grid gap-2 text-[15px] leading-relaxed text-fg/85">
          {lines.map((line) => (
            <li key={line} className="flex gap-3">
              <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-blue" aria-hidden />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
