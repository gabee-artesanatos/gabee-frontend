import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const FEATURED_PRODUCTS = [
  {
    title: "Polaroids",
    href: "/polaroid-classica",
    price: "R$ 39,90",
    description: "Fotos com espaço para escrever a história.",
    image: "/home/product-polaroid.png",
    imageAlt:
      "Exemplo de Polaroid clássica com xícaras de café e flores em mesa de madeira ao entardecer",
    frameClass: "w-[58%] bg-brand-yellow p-2.5 pb-6",
    photoAspectClass: "aspect-[4/4.4]",
    captionClass: "text-brand-cream/80",
    sizes: "(max-width: 640px) 45vw, 180px",
  },
  {
    title: "Mini fotos",
    href: "/polaroid-mini",
    price: "R$ 29,90",
    description: "Pequenas lembranças, grandes sentimentos.",
    image: "/home/product-mini-sunset.png",
    imageAlt: "Exemplo de mini foto com amigos ao entardecer",
    frameClass: "w-[62%] bg-brand-olive p-2.5 pb-6",
    photoAspectClass: "aspect-[5/4]",
    captionClass: "text-brand-cream/80",
    sizes: "(max-width: 640px) 48vw, 190px",
  },
  {
    title: "Fotos 10 × 15",
    href: "/foto-10x15",
    price: "R$ 34,90",
    description: "Um clássico para deixar sempre por perto.",
    image: "/home/product-10x15.png",
    imageAlt:
      "Exemplo de foto 10x15 com amigos rindo em um piquenique no parque ao entardecer",
    frameClass: "w-[76%] bg-brand-blue p-2.5 pb-5",
    photoAspectClass: "aspect-[3/2]",
    captionClass: "text-brand-cream/80",
    sizes: "(max-width: 640px) 58vw, 230px",
  },
  {
    title: "Tirinhas",
    href: "/tirinha",
    price: "R$ 44,90",
    description: "Uma sequência de momentos para contar.",
    image: "/home/product-tirinha-strip.png",
    imageAlt: "Exemplo de tirinha fotográfica com 3 fotos em sequência na praia",
    frameClass: "w-[44%] bg-brand-burgundy p-2 pb-5",
    photoAspectClass: "aspect-[9/16]",
    captionClass: "text-brand-cream/85",
    sizes: "(max-width: 640px) 38vw, 150px",
  },
] as const;

export function FeaturedProductsSection() {
  return (
    <>
      <section
        className="border-y border-border/70 bg-secondary/45"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-2 px-6 py-5 sm:px-10 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center lg:px-10 xl:px-12">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-primary uppercase md:justify-self-start">
            Um jeito de guardar
          </p>
          <p className="text-center font-heading text-sm text-foreground/90 sm:text-base">
            Entre o que já vivemos e tudo o que ainda vem.
          </p>
          <div aria-hidden="true" className="hidden md:block" />
        </div>
      </section>

      <section aria-labelledby="home-products-title">
        <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-10 lg:py-24 xl:px-12">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-primary uppercase">
              Pequenos formatos, grandes histórias
            </p>
            <h2
              id="home-products-title"
              className="mt-3 font-heading text-3xl font-normal tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
            >
              Feitos para fazer parte.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
            {FEATURED_PRODUCTS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group block rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <div className="relative flex aspect-[4/4.2] w-full items-center justify-center bg-secondary/45 p-6 transition-colors group-hover:bg-secondary/70">
                  <div
                    className={cn(
                      "shadow-[0_14px_28px_-12px_rgba(88,51,37,0.3)] transition-transform duration-300 group-hover:-translate-y-1.5",
                      item.frameClass
                    )}
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden bg-background/40",
                        item.photoAspectClass
                      )}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes={item.sizes}
                        className="object-cover"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-2 block text-center font-handwriting text-[9px] leading-none",
                        item.captionClass
                      )}
                    >
                      feito de momentos
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                    Fotos
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-3">
                    <h3 className="font-heading text-lg font-normal text-foreground transition-colors group-hover:text-primary">
                      {item.title}
                    </h3>
                    <span className="shrink-0 font-sans text-xs font-medium text-muted-foreground">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
