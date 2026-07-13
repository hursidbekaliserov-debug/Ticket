import Link from "next/link";
import { useEffect, useState } from "react";
import { StarIcon, ClockIcon } from "@/components/icons";

export default function Hero({ movies }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (movies.length <= 1) return;
    const t = setInterval(() => {
      setActive((v) => (v + 1) % movies.length);
    }, 6000);
    return () => clearInterval(t);
  }, [movies.length]);

  if (!movies.length) return null;
  const movie = movies[active];

  return (
    <section className="relative h-[62vh] min-h-[420px] w-full overflow-hidden sm:h-[70vh]">
      {movies.map((m, i) => (
        <img
          key={m.id}
          src={m.banner}
          alt={m.title}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/10" />
      <div className="absolute inset-0 bg-linear-to-r from-ink/80 via-ink/10 to-transparent" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end gap-4 px-4 pb-10 sm:px-6 sm:pb-16">
        <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
          {movie.genres.map((g) => (
            <span key={g} className="rounded-full border border-white/25 px-2.5 py-1">
              {g}
            </span>
          ))}
          <span className="flex items-center gap-1 rounded-full border border-white/25 px-2.5 py-1 text-gold">
            <StarIcon className="h-3 w-3" /> {movie.imdb}
          </span>
          <span className="flex items-center gap-1 rounded-full border border-white/25 px-2.5 py-1">
            <ClockIcon className="h-3 w-3" /> {movie.duration} daqiqa
          </span>
        </div>

        <h1 className="max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
          {movie.title}
        </h1>
        <p className="max-w-xl text-sm text-white/70 sm:text-base line-clamp-3">
          {movie.description}
        </p>

        <div className="mt-2 flex flex-wrap gap-3">
          <Link
            href={`/movie/${movie.id}`}
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark"
          >
            Chipta olish
          </Link>
          <Link
            href={`/movie/${movie.id}`}
            className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Batafsil
          </Link>
        </div>

        <div className="mt-4 flex gap-2">
          {movies.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setActive(i)}
              aria-label={`${m.title} bannerini ko'rsatish`}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? "w-8 bg-primary" : "w-4 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

