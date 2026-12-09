import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

export function HeroSection() {
  return (
    <section aria-labelledby="home-hero-title" className="overflow-x-clip">
      <div className="mx-auto flex min-h-[calc(100svh-11rem)] w-full max-w-7xl items-center px-6 py-12 sm:px-10 lg:px-10 lg:py-16 xl:px-12">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20 xl:gap-28">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
              A vida tem nossas impressões
            </p>

            <h1
              id="home-hero-title"
              className="mt-5 font-heading text-4xl leading-[1.08] font-normal tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]"
            >
              O que importa
              <br />
              merece <em className="italic text-primary">ficar.</em>
            </h1>

            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
              Fotografias, presentes e pequenas criações para trazer suas
              histórias para mais perto.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/como-funciona"
                className="inline-flex items-center gap-3 rounded-xs bg-brand-brown px-6 py-3.5 text-sm font-medium text-brand-cream transition-colors hover:bg-brand-brown/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Encontrar meu jeito</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>

              <Link
                href="/sobre"
                className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Conheça a Gabee</span>
                <ChevronRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <div className="mt-11 flex items-center gap-4">
              <span className="font-handwriting text-base text-primary/90 sm:text-[1.0625rem]">
                para aquilo que importa
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-12 bg-brand-yellow"
              />
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-6 lg:justify-end">
            <div className="relative isolate mx-auto w-full max-w-[400px] py-8 sm:max-w-[520px] lg:mx-0 lg:ml-auto">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[51%] left-[48%] w-[84%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-brown/22"
              />

              <figure className="relative z-10 ml-[16%] w-[66%] rotate-[2deg] bg-white p-3 pb-10 shadow-[0_20px_45px_-18px_rgba(88,51,37,0.2)] ring-1 ring-brand-brown/6 sm:p-4 sm:pb-14">
                <div className="relative aspect-[1/1.04] w-full overflow-hidden bg-secondary">
                  <Image
                    src="/home/hero-memories-main.png"
                    alt="Amigos sorrindo ao ar livre sob a luz do pôr do sol"
                    fill
                    sizes="(max-width: 640px) 75vw, 380px"
                    className="object-cover"
                    priority
                  />
                </div>
              </figure>

              <figure className="absolute bottom-[10%] left-[2%] z-20 w-[40%] -rotate-[5deg] bg-white p-2 pb-6 shadow-[0_16px_34px_-12px_rgba(88,51,37,0.24)] ring-1 ring-brand-brown/6 sm:p-2.5 sm:pb-8">
                <div className="relative aspect-square w-full overflow-hidden bg-secondary">
                  <Image
                    src="/home/hero-memories-secondary.png"
                    alt="Pôr do sol dourado sobre colinas verdes"
                    fill
                    sizes="(max-width: 640px) 45vw, 220px"
                    className="object-cover"
                    priority
                  />
                </div>
              </figure>

              <div
                aria-hidden="true"
                className="absolute top-[18%] right-[4%] z-30 flex h-[48px] w-[72px] rotate-[14deg] flex-col items-center justify-center rounded-full border border-brand-brown/45 bg-background/65 text-center backdrop-blur-[1px] sm:top-[17%] sm:right-[5%] sm:h-[58px] sm:w-[88px]"
              >
                <span className="font-sans text-[9px] leading-tight tracking-wider text-foreground/80 sm:text-[10px]">
                  nº 01
                </span>
                <span className="font-sans text-[10px] leading-tight font-medium text-foreground/85 sm:text-[11px]">
                  memórias
                </span>
              </div>

              <p
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-[16%] z-30 -rotate-2 font-handwriting text-xs leading-snug whitespace-nowrap text-primary/90 sm:right-1 sm:bottom-[15%] sm:text-[15px]"
              >
                feito à mão,
                <br />
                com carinho
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
