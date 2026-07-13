import Link from "next/link";
import { StarIcon, ClockIcon } from "@/components/icons";

export default function MovieCard({ movie }) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-primary/50"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-surface-2">
        <img
          src={movie.poster}
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-md bg-black/70 px-2 py-0.5 text-xs font-semibold text-white">
          {movie.age === 0 ? "0+" : `${movie.age}+`}
        </span>
        <span className="absolute right-2 top-2 flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-xs font-semibold text-gold">
          <StarIcon className="h-3 w-3" />
          {movie.imdb}
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
          <span className="inline-block rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-white">
            Chipta olish
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold text-white">
          {movie.title}
        </h3>
        <p className="line-clamp-1 text-xs text-white/50">
          {movie.genres.join(", ")}
        </p>
        <p className="mt-auto flex items-center gap-1 text-xs text-white/40">
          <ClockIcon className="h-3.5 w-3.5" />
          {movie.duration} daqiqa
        </p>
      </div>
    </Link>
  );
}
