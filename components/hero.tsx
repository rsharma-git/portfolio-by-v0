import Image from "next/image"
import { profile } from "@/lib/content"
import { Reveal } from "@/components/reveal"
import { MapPin } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-14 md:pt-20">
      <div className="grid items-stretch gap-8 md:grid-cols-[minmax(0,1fr)_11rem] lg:grid-cols-[minmax(0,1fr)_13rem]">
        <div className="min-w-0">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Open to Product Management roles
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-balance font-serif text-6xl leading-[1.02] md:text-7xl">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-5 text-pretty text-base leading-relaxed text-foreground lg:text-lg xl:whitespace-nowrap xl:text-justify xl:[text-align-last:justify]">
              Product Management across Platforms, Software, Agentic AI Experiences, and Builder Infrastructure
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground xl:flex-nowrap xl:justify-between xl:gap-x-2 xl:whitespace-nowrap">
              <span className="flex shrink-0 items-center gap-2">
                <MapPin className="size-4" />
                {profile.location}
              </span>
              <span className="shrink-0 text-border">|</span>
              <span className="shrink-0">{profile.pedigree}</span>
              <span className="shrink-0 text-border">|</span>
              <span className="shrink-0">{profile.school}</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160} className="relative mx-auto h-60 w-48 md:mx-0 md:h-full md:w-full">
          <div className="relative h-full overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-sm">
            <Image
              src="/rahul-portrait.jpg"
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(min-width: 1024px) 208px, (min-width: 768px) 176px, 192px"
              priority
              className="object-cover object-top"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
