"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Reservation", href: "/reservation" },
  { label: "Cart", href: "/cart" },
];

export default function TopNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleCloseMenu = () => setIsOpen(false);

  return (
    <header className="relative sticky top-0 z-50 border-b border-orange-100 bg-white/80 backdrop-blur">
      <nav className="flex w-full items-center justify-between px-4 py-4 sm:px-6 md:px-10 lg:px-[135px]">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={handleCloseMenu}
        >
          <div className="flex items-center gap-3 h-10 w-10 items-center justify-center rounded-2xl bg-orange-500 text-lg font-bold text-white shadow-sm">
            R
          </div>

          <div>
            <p className="text-lg font-semibold tracking-tight text-neutral-900">
                RestoHouse
            </p>
            <p className="text-xs text-neutral-500">Fresh • Cozy • Daily</p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  active
                    ? "bg-orange-500 text-white shadow-sm"
                    : "text-neutral-600 hover:bg-orange-50 hover:text-orange-600",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/reservation"
            className="rounded-full border border-orange-200 px-4 py-2 text-sm font-medium text-orange-600 transition hover:bg-orange-50"
          >
            Book Table
          </Link>
          <Link
            href="/cart"
            className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Order Now
          </Link>
        </div>

        <div className="md:hidden">
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-800 shadow-sm transition hover:bg-orange-50"
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-50 border-t border-orange-100 bg-white shadow-lg md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 sm:px-6">
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleCloseMenu}
                  className={[
                    "rounded-2xl px-4 py-3 text-sm font-medium transition",
                    active
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-neutral-700 hover:bg-orange-50 hover:text-orange-600",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-2 flex flex-col gap-2 border-t border-orange-100 pt-4">
              <Link
                href="/reservation"
                onClick={handleCloseMenu}
                className="rounded-2xl border border-orange-200 px-4 py-3 text-center text-sm font-medium text-orange-600 transition hover:bg-orange-50"
              >
                Book Table
              </Link>
              <Link
                href="/cart"
                onClick={handleCloseMenu}
                className="rounded-2xl bg-neutral-900 px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Order Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}