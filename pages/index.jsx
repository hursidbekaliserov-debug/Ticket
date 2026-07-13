import Head from "next/head";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import MovieCard from "@/components/MovieCard";
import { MOVIES } from "@/data/movies";

const GENRE_ALL = "Hammasi";

export default function Home() {
  const genres = useMemo(() => {
    const set = new Set();
    MOVIES.forEach((m) => m.genres.forEach((g) => set.add(g)));
    return [GENRE_ALL, ...Array.from(set)];
  }, []);

  const [activeGenre, setActiveGenre] = useState(GENRE_ALL);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return MOVIES.filter((m) => {
      const matchGenre = activeGenre === GENRE_ALL || m.genres.includes(activeGenre);
      const matchQuery = m.title.toLowerCase().includes(query.trim().toLowerCase());
      return matchGenre && matchQuery;
    });
  }, [activeGenre, query]);

  return (
    <>
      <Head>
        <title>KinoTicket — kino chiptalarini onlayn bron qiling</title>
        <meta
          name="description"
          content="Barcha kinolar, seanslar va joylarni onlayn tanlab, chiptangizni bir necha soniyada bron qiling."
        />
      </Head>

      <Navbar />

      <main className="bg-ink">
        <Hero movies={MOVIES.slice(0, 5)} />

        <section id="movies" className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Hamma kinolar
              </h2>
              <p className="mt-1 text-sm text-white/50">
                Hozirda {filtered.length} ta kino repertuarda
              </p>
            </div>

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kino nomini qidiring..."
              className="w-full rounded-full border border-white/15 bg-surface px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-primary sm:w-72"
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setActiveGenre(g)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  activeGenre === g
                    ? "bg-primary text-white"
                    : "bg-surface text-white/60 hover:bg-surface-2 hover:text-white"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filtered.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <p className="mt-12 text-center text-white/40">
              Hech qanday kino topilmadi.
            </p>
          )}
        </section>

        <section
          id="promo"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6"
        >
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary/20 via-surface to-surface p-8 ring-1 ring-white/10 sm:p-12">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Onlayn bron qiling — navbatda turmang! 🎬
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-white/60">
              Kinoni tanlang, seansni belgilang, zaldagi joyni interaktiv
              xarita orqali tanlab, bir necha bosishda chiptangizni bron
              qiling.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
