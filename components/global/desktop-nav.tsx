"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRODUCT_LINKS } from "./nav-links";

export function DesktopNav() {
  const [productsOpen, setProductsOpen] = useState(false);

  const navLinkClass =
    "text-sm font-medium text-foreground/90 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

  return (
    <nav
      aria-label="Navegação principal"
      className="hidden items-center justify-center gap-8 md:flex lg:gap-10"
    >
      <Link href="/" className={navLinkClass}>
        Início
      </Link>

      <div
        className="relative"
        onMouseEnter={() => setProductsOpen(true)}
        onMouseLeave={() => setProductsOpen(false)}
      >
        <button
          type="button"
          aria-expanded={productsOpen}
          aria-haspopup="menu"
          onClick={() => setProductsOpen((prev) => !prev)}
          className={cn(
            navLinkClass,
            "inline-flex cursor-pointer items-center gap-1.5"
          )}
        >
          <span>Produtos</span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-4 transition-transform duration-200",
              productsOpen && "rotate-180"
            )}
          />
        </button>

        {productsOpen && (
          <div className="absolute top-full left-0 z-40 pt-2">
            <ul
              role="menu"
              aria-label="Tipos de produtos"
              className="min-w-52 rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-md"
            >
              {PRODUCT_LINKS.map((product) => (
                <li key={product.href} role="none">
                  <Link
                    href={product.href}
                    role="menuitem"
                    onClick={() => setProductsOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-secondary hover:text-primary focus-visible:bg-secondary focus-visible:text-primary focus-visible:outline-none"
                  >
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <Link href="/como-funciona" className={navLinkClass}>
        Como funciona
      </Link>
    </nav>
  );
}
