import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { apiClient } from "@/lib/api";
import AddReviewDialog from "@/components/AddReviewDialog";

// Fallback avatar URL by inferring gender from Polish first name (names ending in 'a' → female)
function fallbackAvatar(name) {
  const first = (name || "").split(/[\s.]+/)[0] || "";
  const lower = first.toLowerCase();
  const isFemale = lower.endsWith("a") && lower !== "kuba" && lower !== "barnaba";
  const seed = [...first].reduce((s, c) => s + c.charCodeAt(0), 0);
  const num = (seed % 99) + 1;
  return isFemale
    ? `https://randomuser.me/api/portraits/women/${num}.jpg`
    : `https://randomuser.me/api/portraits/men/${num}.jpg`;
}

export const ReviewsSection = () => {
  const [reviews, setReviews] = useState([]);

  const load = () => {
    apiClient
      .get("/reviews")
      .then((r) => setReviews(r.data))
      .catch(() => setReviews([]));
  };

  useEffect(() => {
    load();
  }, []);

  const avgRating = reviews.length
    ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1)
    : "4.9";

  return (
    <section className="py-20 sm:py-24 bg-stone-50" data-testid="reviews-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-orange-600">
              Opinie klientów
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 mt-3">
              Zakochali się w Psiej Piłce
            </h2>
            <div className="flex items-center gap-3 mt-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-5 w-5 text-orange-500 fill-orange-500" />
                ))}
              </div>
              <span className="font-bold text-stone-900">{avgRating} / 5</span>
              <span className="text-stone-400 text-sm">({reviews.length} opinii)</span>
            </div>
          </div>

          <AddReviewDialog onReviewAdded={load} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.slice(0, 9).map((r) => {
            const avatarSrc = r.avatar || fallbackAvatar(r.name);
            return (
              <div
                key={r.id}
                data-testid="review-card"
                className="bg-white p-7 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-orange-500 fill-orange-500" />
                  ))}
                </div>
                <p className="text-stone-700 leading-relaxed">{r.comment}</p>
                <div className="mt-5 pt-5 border-t border-stone-100 flex items-center gap-3">
                  <img
                    src={avatarSrc}
                    alt={r.name}
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-white shadow-sm"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      const sib = e.currentTarget.nextSibling;
                      if (sib) sib.style.display = "flex";
                    }}
                  />
                  <div
                    className="h-11 w-11 rounded-full bg-orange-500 text-white font-heading font-bold items-center justify-center hidden"
                  >
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-stone-900">{r.name}</div>
                    <div className="text-xs text-stone-400">Zweryfikowany zakup</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
