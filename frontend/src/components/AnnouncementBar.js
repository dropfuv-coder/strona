import { useEffect, useState } from "react";
import { Flame } from "lucide-react";

const END_KEY = "psia_pilka_promo_end";

function getOrCreateEnd() {
  if (typeof window === "undefined") return Date.now() + 3600 * 1000 * 6;
  const stored = localStorage.getItem(END_KEY);
  if (stored) {
    const n = parseInt(stored, 10);
    if (!isNaN(n) && n > Date.now()) return n;
  }
  const next = Date.now() + 6 * 3600 * 1000; // 6h countdown
  localStorage.setItem(END_KEY, String(next));
  return next;
}

export const AnnouncementBar = () => {
  const [end] = useState(getOrCreateEnd);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(0, end - now);
  const h = String(Math.floor(diff / 3_600_000)).padStart(2, "0");
  const m = String(Math.floor((diff % 3_600_000) / 60_000)).padStart(2, "0");
  const s = String(Math.floor((diff % 60_000) / 1000)).padStart(2, "0");

  return (
    <div
      data-testid="announcement-bar"
      className="bg-stone-900 text-white text-xs sm:text-sm font-bold tracking-wide"
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3 sm:gap-6 flex-wrap">
        <span className="flex items-center gap-1.5">
          <Flame className="h-3.5 w-3.5 text-orange-400" />
          <span className="text-orange-300">TYLKO DZIŚ -20%</span>
        </span>
        <span className="hidden sm:inline opacity-40">•</span>
        <span className="hidden sm:inline">DARMOWA DOSTAWA</span>
        <span className="opacity-40">•</span>
        <span className="flex items-center gap-2">
          Promocja kończy się za:
          <span
            data-testid="countdown"
            className="font-mono font-extrabold tabular-nums bg-orange-500 text-stone-900 px-2 py-0.5 rounded-md"
          >
            {h}:{m}:{s}
          </span>
        </span>
      </div>
    </div>
  );
};

export default AnnouncementBar;
