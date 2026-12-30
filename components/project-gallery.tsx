"use client"

import Image from "next/image"
import { useState } from "react"

// A main screenshot with clickable thumbnails underneath. Click a thumbnail to swap the main image.
export default function ProjectGallery({ shots, title }: { shots: readonly string[]; title: string }) {
  const [active, setActive] = useState(0)
  return (
    <div>
      <div className="glass relative aspect-[16/10] overflow-hidden rounded-2xl">
        <Image
          key={shots[active]}
          src={shots[active]}
          alt={`${title} screenshot ${active + 1}`}
          fill
          priority
          sizes="(min-width:1024px) 900px, 100vw"
          className="object-cover object-top motion-safe:animate-[fade_.3s_ease-out]"
        />
      </div>
      {shots.length > 1 && (
        <div className="mt-3 flex gap-3">
          {shots.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${title} screenshot ${i + 1}`}
              aria-pressed={i === active}
              className={`relative aspect-[16/10] w-28 overflow-hidden rounded-lg border transition-opacity md:w-36 ${
                i === active ? "border-blue opacity-100" : "border-line opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="144px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
