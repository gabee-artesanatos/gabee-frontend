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
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center py-6 pr-6 pl-6 sm:pr-10 md:pl-6 lg:pr-14 lg:pl-8">
        <div className="col-start-1 row-start-1 justify-self-start md:hidden">
          <MobileNav />
        </div>

        <Link
          href="/"
          aria-label="Gabee — Página inicial"
          className="col-start-2 row-start-1 inline-flex shrink-0 items-center justify-self-center rounded-sm transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:col-start-1 md:justify-self-start md:pr-6"
        >
          <Image
            src="/logo-horizontal.svg"
            alt="Logo da Gabee"
            width={110}
            height={40}
            className="h-8 w-auto md:h-9"
            priority
          />
        </Link>

        <div className="hidden md:col-start-2 md:row-start-1 md:block md:justify-self-center">
          <DesktopNav />
        </div>

        <Link
          href="/carrinho"
          aria-label={`Carrinho com ${cartItemCount} itens`}
          className="col-start-3 row-start-1 inline-flex items-center gap-1.5 justify-self-end rounded-sm text-sm font-medium text-foreground/90 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ShoppingBag aria-hidden="true" className="size-4 text-primary" />
          <span className="hidden md:inline">Carrinho</span>
          <span>({cartItemCount})</span>
        </Link>
      </div>
    </header>
  );
}
