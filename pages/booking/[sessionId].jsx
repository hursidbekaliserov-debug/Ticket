import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeatMap from "@/components/SeatMap";
import {
  getSessionById,
  generateBookedSeats,
  isVipSeat,
  formatPrice,
  formatDateHuman,
} from "@/data/movies";
import {
  ArrowLeftIcon,
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  TicketIcon,
  CheckIcon,
} from "@/components/icons";

export default function BookingPage() {
  const router = useRouter();
  const { sessionId } = router.query;
  const found = sessionId ? getSessionById(sessionId) : null;

  const bookedSeats = useMemo(
    () => (sessionId ? generateBookedSeats(sessionId) : new Set()),
    [sessionId]
  );

  const [selectedSeats, setSelectedSeats] = useState(new Set());
  const [step, setStep] = useState("select"); // select -> checkout -> success
  const [form, setForm] = useState({ name: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [bookingCode, setBookingCode] = useState("");

  function toggleSeat(seatId) {
    setSelectedSeats((prev) => {
      const next = new Set(prev);
      if (next.has(seatId)) next.delete(seatId);
      else next.add(seatId);
      return next;
    });
  }

  if (!found) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-[50vh] items-center justify-center bg-ink">
          <p className="text-white/50">Yuklanmoqda...</p>
        </main>
        <Footer />
      </>
    );
  }

  const { movie, session } = found;

  const selectedList = Array.from(selectedSeats).sort();
  const total = selectedList.reduce((sum, seatId) => {
    const row = seatId[0];
    const price = isVipSeat(row) ? session.price.vip : session.price.standard;
    return sum + price;
  }, 0);

  function handleConfirmSeats() {
    if (selectedList.length === 0) return;
    setStep("checkout");
  }

  function handleSubmitOrder(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const code = `KT-${Date.now().toString().slice(-6)}`;
      setBookingCode(code);
      setLoading(false);
      setStep("success");
    }, 1200);
  }

  return (
    <>
      <Head>
        <title>{movie.title} — joy tanlash | KinoTicket</title>
      </Head>

      <Navbar />

      <main className="min-h-screen bg-ink">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <Link
            href={`/movie/${movie.id}`}
            className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Seanslarga qaytish
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl bg-surface p-4 ring-1 ring-white/10 sm:p-5">
            <img
              src={movie.poster}
              alt={movie.title}
              className="h-20 w-14 rounded-lg object-cover"
            />
            <div>
              <h1 className="text-lg font-bold text-white sm:text-xl">
                {movie.title}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-white/50 sm:text-sm">
                <span className="flex items-center gap-1">
                  <CalendarIcon className="h-3.5 w-3.5" />
                  {formatDateHuman(session.date)}
                </span>
                <span className="flex items-center gap-1">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {session.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  {session.cinema} · {session.hall}
                </span>
                <span className="rounded-full border border-white/20 px-2 py-0.5">
                  {session.format}
                </span>
              </div>
            </div>
          </div>

          {step === "select" && (
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
              <div className="rounded-2xl bg-surface p-4 ring-1 ring-white/10 sm:p-8">
                <SeatMap
                  bookedSeats={bookedSeats}
                  selectedSeats={selectedSeats}
                  onToggle={toggleSeat}
                />
              </div>

              <aside className="flex flex-col gap-4 rounded-2xl bg-surface p-5 ring-1 ring-white/10 lg:sticky lg:top-24 lg:h-fit">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <TicketIcon className="h-4 w-4 text-primary" />
                  Tanlangan joylar
                </h3>

                {selectedList.length === 0 ? (
                  <p className="text-sm text-white/40">
                    Zal xaritasidan joy tanlang.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2 text-sm">
                    {selectedList.map((seatId) => {
                      const vip = isVipSeat(seatId[0]);
                      const price = vip ? session.price.vip : session.price.standard;
                      return (
                        <li
                          key={seatId}
                          className="flex items-center justify-between rounded-lg bg-surface-2 px-3 py-2"
                        >
                          <span className="font-medium text-white">
                            {seatId} {vip && <span className="text-gold">VIP</span>}
                          </span>
                          <span className="text-white/60">{formatPrice(price)}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                  <span className="text-white/50">Jami</span>
                  <span className="text-lg font-bold text-white">
                    {formatPrice(total)}
                  </span>
                </div>

                <button
                  onClick={handleConfirmSeats}
                  disabled={selectedList.length === 0}
                  className="mt-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/30"
                >
                  Davom etish ({selectedList.length})
                </button>
              </aside>
            </div>
          )}

          {step === "checkout" && (
            <div className="mx-auto mt-8 grid max-w-3xl gap-6">
              <div className="rounded-2xl bg-surface p-6 ring-1 ring-white/10">
                <h3 className="text-lg font-bold text-white">
                  Buyurtmani tasdiqlash
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedList.map((seatId) => (
                    <span
                      key={seatId}
                      className="rounded-full bg-primary/15 px-3 py-1 text-sm font-medium text-primary"
                    >
                      {seatId}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                  <span className="text-white/50">Jami to'lov</span>
                  <span className="text-xl font-bold text-white">
                    {formatPrice(total)}
                  </span>
                </div>

                <form onSubmit={handleSubmitOrder} className="mt-6 flex flex-col gap-4">
                  <div>
                    <label className="mb-1 block text-xs text-white/50">
                      Ism familiya
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ism Familiya"
                      className="w-full rounded-xl border border-white/15 bg-surface-2 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-white/50">
                      Telefon raqam
                    </label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+998 90 123 45 67"
                      className="w-full rounded-xl border border-white/15 bg-surface-2 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary"
                    />
                  </div>

                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setStep("select")}
                      className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/5"
                    >
                      Orqaga
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-60"
                    >
                      {loading ? "Bron qilinmoqda..." : "To'lovni tasdiqlash"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {step === "success" && (
            <div className="mx-auto mt-10 max-w-lg rounded-2xl bg-surface p-8 text-center ring-1 ring-white/10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
                <CheckIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">
                Joylar muvaffaqiyatli bron qilindi!
              </h3>
              <p className="mt-1 text-sm text-white/50">
                Bron kodi: <span className="font-semibold text-white">{bookingCode}</span>
              </p>

              <div className="mt-6 rounded-xl border border-dashed border-white/15 p-5 text-left text-sm">
                <p className="font-semibold text-white">{movie.title}</p>
                <p className="mt-1 text-white/50">
                  {formatDateHuman(session.date)} · {session.time} · {session.cinema}
                </p>
                <p className="mt-1 text-white/50">
                  Joylar: {selectedList.join(", ")}
                </p>
                <p className="mt-2 font-semibold text-white">
                  Jami: {formatPrice(total)}
                </p>
              </div>

              <Link
                href="/"
                className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Bosh sahifaga qaytish
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
