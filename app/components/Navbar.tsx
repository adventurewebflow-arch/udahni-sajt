"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-black/30 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Udahni Avanturu logo"
                width={140}
                height={48}
                className="h-12 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a
              href="#ture"
              className="text-slate-300 hover:text-emerald-400 transition-colors font-medium"
            >
              Ture
            </a>
            <a
              href="#o-nama"
              className="text-slate-300 hover:text-emerald-400 transition-colors font-medium"
            >
              O nama
            </a>
            <a
              href="#kontakt"
              className="text-slate-300 hover:text-emerald-400 transition-colors font-medium"
            >
              Kontakt
            </a>
            <button className="rounded-lg bg-emerald-600 px-6 py-2.5 font-medium text-white transition-all duration-200 hover:bg-emerald-500 hover:brightness-110 hover:shadow-md hover:shadow-emerald-500/30 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
              Rezerviši
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="space-y-1 border-t border-slate-800 bg-slate-900 px-2 pb-3 pt-2">
            <a
              href="#ture"
              className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-emerald-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Ture
            </a>
            <a
              href="#o-nama"
              className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-emerald-400"
              onClick={() => setIsMenuOpen(false)}
            >
              O nama
            </a>
            <a
              href="#kontakt"
              className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-emerald-400"
              onClick={() => setIsMenuOpen(false)}
            >
              Kontakt
            </a>
            <button className="mt-2 w-full rounded-lg bg-emerald-600 px-6 py-2.5 font-medium text-white transition-all duration-200 hover:bg-emerald-500 hover:brightness-110 hover:shadow-md hover:shadow-emerald-500/30 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
              Rezerviši
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

