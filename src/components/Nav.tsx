"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Home, BookOpen, Landmark, Newspaper, Search, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

const NAV_LINKS: { label: string; href?: string; children?: { label: string; href: string }[] }[] = [
  { label: "Home", href: "/" },
  {
    label: "Learn",
    href: "/learn",
    children: [
      { label: "Geopolitics Dictionary", href: "/learn" },
      { label: "Trade Agreements", href: "/trade" },
      { label: "Organisations", href: "/organisations" },
      { label: "India's Initiatives", href: "/initiatives" },
      { label: "SDGs", href: "/sdgs" },
    ],
  },
  {
    label: "India",
    children: [
      { label: "India's Trade", href: "/trade" },
      { label: "Strategic Initiatives", href: "/initiatives" },
      { label: "Country Relations", href: "/india" },
    ],
  },
  { label: "News", href: "/news" },
  { label: "MBA Mode", href: "/mba-mode" },
  { label: "About", href: "/about" },
];

export function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-bold text-accent-ink">
              G
            </span>
            <span className="text-base font-semibold tracking-tight text-foreground">
              Geopolitics<span className="text-accent">Hub</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <div key={link.label} className="group relative">
                {link.href ? (
                  <Link
                    href={link.href}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-accent-soft hover:text-accent",
                      pathname === link.href && "text-accent"
                    )}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <span className="cursor-default select-none rounded-md px-3 py-2 text-sm font-medium text-foreground/80">
                    {link.label}
                  </span>
                )}
                {link.children && (
                  <div className="invisible absolute left-0 top-full z-40 w-56 rounded-xl border border-border bg-surface p-1.5 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-accent-soft hover:text-accent"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/search"
              className="hidden rounded-full border border-border p-2 text-foreground/70 hover:bg-accent-soft hover:text-accent sm:flex"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </Link>
            <Link
              href="/learn"
              className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink hover:opacity-90 sm:block"
            >
              Start Learning
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-md p-2 text-foreground lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-surface px-4 py-3 lg:hidden">
            {NAV_LINKS.map((link) =>
              link.href ? (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-sm font-medium text-foreground/80 hover:text-accent"
                >
                  {link.label}
                </Link>
              ) : (
                <div key={link.label} className="py-1">
                  <p className="px-2 py-2 text-sm font-medium text-foreground/50">{link.label}</p>
                  {link.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-4 py-2 text-sm font-medium text-foreground/80 hover:text-accent"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )
            )}
          </div>
        )}
      </header>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-surface/95 backdrop-blur lg:hidden">
        {[
          { label: "Home", href: "/", icon: Home },
          { label: "Learn", href: "/learn", icon: BookOpen },
          { label: "Trade", href: "/trade", icon: Landmark },
          { label: "News", href: "/news", icon: Newspaper },
          { label: "Search", href: "/search", icon: Search },
        ].map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-foreground/60",
              pathname === href && "text-accent"
            )}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
