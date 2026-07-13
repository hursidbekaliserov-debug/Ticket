import { SEAT_ROWS, SEATS_PER_ROW, AISLE_AFTER, isVipSeat } from "@/data/movies";

export default function SeatMap({ bookedSeats, selectedSeats, onToggle }) {
  return (
    <div className="w-full">
      <div className="mx-auto mb-8 max-w-2xl">
        <div className="h-2 w-full rounded-t-[100%] bg-gradient-to-b from-primary/70 to-primary/10 shadow-[0_0_40px_rgba(255,59,59,0.35)]" />
        <p className="mt-2 text-center text-xs uppercase tracking-widest text-white/40">
          Ekran
        </p>
      </div>

      <div className="flex flex-col items-center gap-2 overflow-x-auto pb-2">
        {SEAT_ROWS.map((row) => {
          const vip = isVipSeat(row);
          return (
            <div key={row} className="flex items-center gap-2">
              <span className="w-5 shrink-0 text-center text-xs font-semibold text-white/40">
                {row}
              </span>
              <div className="flex gap-1.5">
                {Array.from({ length: SEATS_PER_ROW }, (_, i) => i + 1).map(
                  (num) => {
                    const seatId = `${row}${num}`;
                    const booked = bookedSeats.has(seatId);
                    const selected = selectedSeats.has(seatId);
                    return (
                      <button
                        key={seatId}
                        type="button"
                        disabled={booked}
                        onClick={() => onToggle(seatId)}
                        title={`${seatId}${vip ? " (VIP)" : ""}`}
                        className={[
                          "h-7 w-7 shrink-0 rounded-md text-[10px] font-semibold transition sm:h-8 sm:w-8",
                          num === AISLE_AFTER ? "mr-3" : "",
                          booked
                            ? "cursor-not-allowed bg-white/5 text-white/20"
                            : selected
                              ? "bg-primary text-white scale-105 shadow-md shadow-primary/40"
                              : vip
                                ? "bg-gold/20 text-gold hover:bg-gold/40 hover:text-white"
                                : "bg-white/10 text-white/70 hover:bg-white/25 hover:text-white",
                        ].join(" ")}
                      >
                        {num}
                      </button>
                    );
                  }
                )}
              </div>
              <span className="w-5 shrink-0 text-center text-xs font-semibold text-white/40">
                {row}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-white/60">
        <Legend swatchClass="bg-white/10" label="Bo'sh" />
        <Legend swatchClass="bg-gold/30" label="VIP" />
        <Legend swatchClass="bg-primary" label="Tanlangan" />
        <Legend swatchClass="bg-white/5" label="Band qilingan" />
      </div>
    </div>
  );
}

function Legend({ swatchClass, label }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`h-4 w-4 rounded ${swatchClass}`} />
      {label}
    </span>
  );
}
