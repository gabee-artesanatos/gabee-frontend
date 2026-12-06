import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

interface HeaderProps {
  cartItemCount?: number;
}

export function Header({ cartItemCount = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-xs">
      <div className="flex w-full items-center justify-between py-6 pr-6 pl-6 sm:pr-10 md:pl-6 lg:pr-14 lg:pl-8">
        <div className="flex items-center gap-6">
          <MobileNav cartItemCount={cartItemCount} />

          <Link
            href="/"
            aria-label="Gabee — Página inicial"
            className="inline-flex shrink-0 items-center pr-6 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm"
          >
            <Image
              src="/logo.png"
              alt="Logo da Gabee"
              width={82}
              height={92}
              className="h-10 w-auto"
              priority
            />
          </Link>
        </div>

        <DesktopNav cartItemCount={cartItemCount} />

        <Link
          href="/carrinho"
          aria-label={`Carrinho com ${cartItemCount} itens`}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 md:hidden"
        >
          <ShoppingBag aria-hidden="true" className="size-4 text-primary" />
          <span>({cartItemCount})</span>
        </Link>
      </div>
    </header>
  );
}
