import Link from "next/link";
import { TicketIcon, MapPinIcon } from "@/components/icons";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <TicketIcon className="h-5 w-5" />
            </span>
            <span className="text-lg font-extrabold text-white">
              Kino<span className="text-primary">Ticket</span>
            </span>
          </div>
          <p className="mt-3 text-sm text-white/60">
            O'zbekistondagi eng qulay kino chiptalarini onlayn bron qilish
            xizmati. Sevimli kinongizni tanlang, joyingizni belgilang va
            zavqlaning!
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Havolalar</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li><Link href="/" className="hover:text-white">Bosh sahifa</Link></li>
            <li><Link href="/#movies" className="hover:text-white">Barcha kinolar</Link></li>
            <li><Link href="/#promo" className="hover:text-white">Aksiyalar</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Kinoteatrlar</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li className="flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-primary" /> Mega Planet
            </li>
            <li className="flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-primary" /> Panorama
            </li>
            <li className="flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-primary" /> IMAX Tashkent City
            </li>
            <li className="flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-primary" /> Cinemapark
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Aloqa</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/60">
            <li>+998 71 200 00 00</li>
            <li>info@kinoticket.uz</li>
            <li>Toshkent, O'zbekiston</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/40 sm:px-6">
        © {new Date().getFullYear()} KinoTicket. Demo maqsadida yaratilgan sayt.
      </div>
    </footer>
  );
}
