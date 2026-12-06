"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRODUCT_LINKS } from "./nav-links";

interface MobileNavProps {
  cartItemCount: number;
}

export function MobileNav({ cartItemCount }: MobileNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  function closeMenu() {
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={mobileMenuOpen}
        aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => {
          if (mobileMenuOpen) {
            closeMenu();
          } else {
            setMobileMenuOpen(true);
          }
        }}
        className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {mobileMenuOpen ? (
          <X aria-hidden="true" className="size-5" />
        ) : (
          <Menu aria-hidden="true" className="size-5" />
        )}
      </button>

      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="absolute inset-x-0 top-full border-b border-border bg-background px-6 py-4 shadow-md sm:px-10"
        >
          <ul className="flex flex-col gap-3">
            <li>
              <Link
                href="/"
                onClick={closeMenu}
                className="block py-1.5 text-base font-medium text-foreground hover:text-primary"
              >
                Início
              </Link>
            </li>

            <li>
              <button
                type="button"
                aria-expanded={mobileProductsOpen}
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between py-1.5 text-base font-medium text-foreground hover:text-primary"
              >
                <span>Produtos</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 transition-transform duration-200",
                    mobileProductsOpen && "rotate-180"
                  )}
                />
              </button>

              {mobileProductsOpen && (
                <ul className="mt-1 ml-3 flex flex-col gap-1 border-l border-border pl-4">
                  {PRODUCT_LINKS.map((product) => (
                    <li key={product.href}>
                      <Link
                        href={product.href}
                        onClick={closeMenu}
                        className="block py-1.5 text-sm font-medium text-foreground/85 hover:text-primary"
                      >
                        {product.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <Link
                href="/como-funciona"
                onClick={closeMenu}
                className="block py-1.5 text-base font-medium text-foreground hover:text-primary"
              >
                Como funciona
              </Link>
            </li>

            <li>
              <Link
                href="/carrinho"
                onClick={closeMenu}
                className="inline-flex items-center gap-2 py-1.5 text-base font-medium text-foreground hover:text-primary"
              >
                <ShoppingBag
                  aria-hidden="true"
                  className="size-4 text-primary"
                />
                <span>Carrinho ({cartItemCount})</span>
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
