import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, MessageSquarePlus } from "lucide-react";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";

export const AddReviewDialog = ({ onReviewAdded }) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    if (!name.trim() || !comment.trim()) {
      toast.error("Wypełnij wszystkie pola");
      return;
    }
    setSubmitting(true);
    try {
      await apiClient.post("/reviews", { name: name.trim(), comment: comment.trim(), rating });
      toast.success("Dziękujemy za opinię!");
      setName("");
      setComment("");
      setRating(5);
      setOpen(false);
      onReviewAdded?.();
    } catch (e) {
      toast.error("Nie udało się dodać opinii");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          data-testid="open-add-review-button"
          variant="outline"
          className="rounded-2xl border-2 border-orange-200 bg-white text-orange-600 hover:bg-orange-50 font-bold"
        >
          <MessageSquarePlus className="h-4 w-4 mr-2" />
          Dodaj opinię
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-black">Dodaj swoją opinię</DialogTitle>
          <DialogDescription>Podziel się swoimi wrażeniami z zakupu Psiej Piłki.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <label className="text-sm font-semibold text-stone-700">Imię</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="np. Anna K."
              className="rounded-xl mt-1"
              data-testid="review-name-input"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-stone-700">Ocena</label>
            <div className="flex gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i)}
                  data-testid={`review-star-${i}`}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-7 w-7 ${
                      i <= rating ? "text-orange-500 fill-orange-500" : "text-stone-200"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-semibold text-stone-700">Komentarz</label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Podziel się wrażeniami..."
              className="rounded-xl mt-1 min-h-[100px]"
              data-testid="review-comment-input"
            />
          </div>
          <Button
            onClick={submit}
            disabled={submitting}
            data-testid="add-review-submit"
            className="w-full rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold py-6 shadow-lg shadow-orange-500/30"
          >
            {submitting ? "Wysyłam..." : "Wyślij opinię"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddReviewDialog;
