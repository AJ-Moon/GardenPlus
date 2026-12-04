"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/plants", label: "Plants" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/shop", label: "Shop" },
  { href: "/blog", label: "Blog" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
];

function subscribeToScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

export function Navigation({ solid = false }: { solid?: boolean } = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 50, () => false);
  const opaque = solid || scrolled;
  const pathname = usePathname();
  const prefetch = pathname === "/" ? false : undefined;
  const drawer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawerId = useId();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <motion.header
        data-gp-motion
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          opaque
            ? "bg-background/95 backdrop-blur-md shadow-sm"
            : "bg-gradient-to-b from-black/40 to-transparent"
        }`}
      >
        <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Logo */}
            <Link
              href="/"
              prefetch={prefetch}
              className="flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <motion.span
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3"
              >
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                  <span className="font-serif text-lg font-semibold text-primary-foreground">
                    G
                  </span>
                </span>
                <span
                  className={`font-serif text-xl font-medium tracking-wide transition-colors ${
                    opaque ? "text-foreground" : "text-white"
                  }`}
                >
                  GardenPlus
                </span>
              </motion.span>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={prefetch}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-1 text-sm font-medium tracking-wide transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                      opaque
                        ? active
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                        : active
                          ? "text-white"
                          : "text-white/85 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span
                        className={`absolute -bottom-0.5 left-0 right-0 h-px ${
                          opaque ? "bg-primary" : "bg-white"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                prefetch={prefetch}
                className="shrink-0 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              data-gp-js
              ref={trigger}
              type="button"
              onClick={() => {
                drawer.current?.showModal();
                setIsOpen(true);
              }}
              className={`lg:hidden rounded-sm p-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                opaque ? "text-foreground" : "text-white"
              }`}
              aria-label="Open menu"
              aria-expanded={isOpen}
              aria-haspopup="dialog"
              aria-controls={drawerId}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </motion.header>

      <noscript>
        <details className="fixed right-6 top-6 z-[60] lg:hidden">
          <summary className="cursor-pointer rounded-sm bg-background px-3 py-2 text-sm text-foreground shadow">Menu</summary>
          <nav aria-label="Mobile navigation" className="mt-2 w-44 rounded-sm bg-background p-3 shadow-lg">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block px-2 py-2 text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </noscript>

      <dialog
        id={drawerId}
        ref={drawer}
        aria-label="Menu"
        className="gp-modal gp-mobile-menu fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-80 max-w-[85vw] bg-background text-foreground shadow-2xl"
        onClose={() => {
          setIsOpen(false);
          trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) drawer.current?.close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-border p-6">
            <span className="font-serif text-xl font-medium text-foreground">Menu</span>
            <button
              type="button"
              onClick={() => drawer.current?.close()}
              className="rounded-sm p-2.5 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-6 py-8">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => drawer.current?.close()}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block rounded-sm py-3 text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive(link.href)
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-border p-6">
            <Link
              href="/contact"
              onClick={() => drawer.current?.close()}
              className="block w-full rounded-sm bg-primary py-3 text-center font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
