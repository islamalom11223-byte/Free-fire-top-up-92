"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#packages", label: "প্যাকেজ" },
  { href: "#order", label: "অর্ডার করুন" },
  { href: "#track", label: "অর্ডার ট্র্যাক" },
  { href: "#faq", label: "সাপোর্ট" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-violet/25 bg-void/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold to-gold-2 text-xl shadow-[0_10px_24px_-10px_rgba(255,180,0,0.9)] transition group-hover:scale-105">
            💎
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-wide text-gradient-gold">
              FREE FIRE TOP UP BD
            </span>
            <span className="block text-[11px] tracking-[0.18em] text-violet-2/80">
              DIAMOND STORE
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#order"
            className="gold-btn sheen relative overflow-hidden rounded-xl px-5 py-2.5 text-sm font-bold"
          >
            অর্ডার করুন
          </a>
          <Link
            href="/admin"
            className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/70 transition hover:border-violet/60 hover:text-white"
          >
            Admin
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-lg md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open ? (
        <div className="border-t border-violet/20 bg-void-2/95 px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-gold"
            >
              Admin Dashboard
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
