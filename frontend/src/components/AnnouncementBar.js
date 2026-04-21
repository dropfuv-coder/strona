import { Flame } from "lucide-react";

export const AnnouncementBar = () => {
  return (
    <div
      data-testid="announcement-bar"
      className="bg-stone-900 text-white text-xs sm:text-sm font-bold tracking-wide"
    >
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3">
        <span className="flex items-center gap-1.5">
          <Flame className="h-3.5 w-3.5 text-orange-400" />
          <span className="text-orange-300">DO KOŃCA MIESIĄCA -20%</span>
        </span>
      </div>
    </div>
  );
};

export default AnnouncementBar;
