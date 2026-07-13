import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  getMovieById,
  formatPrice,
  formatDateHuman,
} from "@/data/movies";
import {
  StarIcon,
  ClockIcon,
  CalendarIcon,
  MapPinIcon,
  ArrowLeftIcon,
} from "@/components/icons";

export default function MovieDetail() {
  const router = useRouter();
  const { id } = router.query;
  const movie = id ? getMovieById(id) : null;

  const dates = useMemo(() => {
    if (!movie) return [];
    return Array.from(new Set(movie.sessions.map((s) => s.date))).sort();
  }, [movie]);

  const [activeDate, setActiveDate] = useState(null);
  const selectedDate = activeDate || dates[0];

  if (!movie) {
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

  const sessionsForDate = movie.sessions.filter((s) => s.date === selectedDate);
  const cinemaGroups = groupBy(sessionsForDate, (s) => s.cinema);

  return (
    <>
      <Head>
        <title>{movie.title} — KinoTicket</title>
      </Head>

      <Navbar />

      <main className="bg-ink">
        <section className="relative h-[42vh] min-h-[280px] w-full overflow-hidden">
          <img
            src={movie.banner}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/20" />
          <Link
            href="/"
            className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-sm text-white backdrop-blur transition hover:bg-black/70 sm:left-6 sm:top-6"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Orqaga
          </Link>
        </section>

        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="-mt-24 flex flex-col gap-6 sm:-mt-32 sm:flex-row sm:gap-8">
            <img
              src={movie.poster}
              alt={movie.title}
              className="h-56 w-40 shrink-0 rounded-2xl object-cover shadow-2xl ring-1 ring-white/10 sm:h-72 sm:w-52"
            />

            <div className="flex-1 pb-4">
              <h1 className="text-2xl font-extrabold text-white sm:text-4xl">
                {movie.title}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/70 sm:text-sm">
                <span className="flex items-center gap-1 rounded-full border border-white/20 px-2.5 py-1 text-gold">
                  <StarIcon className="h-3.5 w-3.5" /> {movie.imdb}
                </span>
                <span className="rounded-full border border-white/20 px-2.5 py-1">
                  {movie.age === 0 ? "0+" : `${movie.age}+`}
                </span>
                <span className="flex items-center gap-1 rounded-full border border-white/20 px-2.5 py-1">
                  <ClockIcon className="h-3.5 w-3.5" /> {movie.duration} daqiqa
                </span>
                <span className="rounded-full border border-white/20 px-2.5 py-1">
                  {movie.genres.join(", ")}
                </span>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/60 sm:text-base">
                {movie.description}
              </p>
              <p className="mt-3 text-sm text-white/40">
                Til: {movie.language}
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Seanslarni tanlang
            </h2>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {dates.map((date) => (
                <button
                  key={date}
                  onClick={() => setActiveDate(date)}
                  className={`flex shrink-0 flex-col items-center rounded-xl px-4 py-2 text-sm transition ${
                    selectedDate === date
                      ? "bg-primary text-white"
                      : "bg-surface text-white/60 hover:bg-surface-2 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-1.5 font-medium">
                    <CalendarIcon className="h-4 w-4" />
                    {formatDateHuman(date)}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-6 pb-16">
              {Object.entries(cinemaGroups).map(([cinema, sessions]) => (
                <div
                  key={cinema}
                  className="rounded-2xl bg-surface p-5 ring-1 ring-white/10"
                >
                  <h3 className="flex items-center gap-2 text-base font-semibold text-white">
                    <MapPinIcon className="h-4 w-4 text-primary" />
                    {cinema}
                    <span className="text-xs font-normal text-white/40">
                      {sessions[0].city}
                    </span>
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {sessions.map((s) => (
                      <Link
                        key={s.id}
                        href={`/booking/${s.id}`}
                        className="flex flex-col items-center rounded-xl border border-white/15 px-4 py-2.5 text-center transition hover:border-primary hover:bg-primary/10"
                      >
                        <span className="text-sm font-semibold text-white">
                          {s.time}
                        </span>
                        <span className="mt-0.5 text-[11px] text-white/40">
                          {s.format} · {s.hall}
                        </span>
                        <span className="mt-1 text-[11px] font-medium text-primary">
                          {formatPrice(s.price.standard)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              {sessionsForDate.length === 0 && (
                <p className="text-center text-white/40">
                  Ushbu kunga seanslar mavjud emas.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function groupBy(arr, keyFn) {
  return arr.reduce((acc, item) => {
    const key = keyFn(item);
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
}
