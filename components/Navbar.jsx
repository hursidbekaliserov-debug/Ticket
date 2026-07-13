import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/router";
import { MenuIcon, CloseIcon, MapPinIcon, TicketIcon } from "@/components/icons";

const NAV_LINKS = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/#movies", label: "Kinolar" },
  { href: "/#promo", label: "Aksiyalar" },
  { href: "/#contact", label: "Kontakt" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <TicketIcon className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-white">
            Kino<span className="text-primary">Ticket</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <button className="flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80 transition hover:border-white/30 hover:text-white">
            <MapPinIcon className="h-4 w-4 text-primary" />
            Toshkent
          </button>
          <Link
            href="/#movies"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark"
          >
            Chipta olish
          </Link>
        </div>

        <button
          className="rounded-lg p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menyu"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-1 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="flex items-center gap-1.5 text-sm text-white/70">
                <MapPinIcon className="h-4 w-4 text-primary" />
                Toshkent
              </span>
              <Link
                href="/#movies"
                onClick={() => setOpen(false)}
                className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
              >
                Chipta olish
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
