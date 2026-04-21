import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { apiClient } from "@/lib/api";
import { CheckCircle2, Loader2, XCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Success() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [state, setState] = useState("polling"); // polling | paid | failed | expired
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (!sessionId) {
      setState("failed");
      return;
    }
    let cancelled = false;

    const poll = async (n) => {
      if (cancelled) return;
      if (n >= 8) {
        setState("expired");
        return;
      }
      try {
        const r = await apiClient.get(`/checkout/status/${sessionId}`);
        const ps = r.data.payment_status;
        const st = r.data.status;
        if (ps === "paid") {
          setState("paid");
          return;
        }
        if (st === "expired") {
          setState("expired");
          return;
        }
        setAttempts(n + 1);
        setTimeout(() => poll(n + 1), 2000);
      } catch (e) {
        setTimeout(() => poll(n + 1), 2000);
      }
    };
    poll(0);
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4" data-testid="success-page">
      <div className="max-w-lg w-full text-center bg-white border border-stone-100 rounded-3xl shadow-lg p-10 fade-up">
        {state === "polling" && (
          <>
            <Loader2 className="h-16 w-16 mx-auto text-orange-600 animate-spin" />
            <h1 className="font-heading text-3xl font-extrabold mt-6 text-stone-900">
              Sprawdzamy płatność...
            </h1>
            <p className="text-stone-500 mt-3">Próba {attempts + 1}/8. Proszę nie zamykać okna.</p>
          </>
        )}
        {state === "paid" && (
          <>
            <div className="h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-12 w-12 text-emerald-600" />
            </div>
            <h1 className="font-heading text-4xl font-black mt-6 text-stone-900" data-testid="payment-success-title">
              Dziękujemy za zakup!
            </h1>
            <p className="text-stone-600 mt-3">
              Twoja Psia Piłka już czeka na Twojego pupila. Wysłaliśmy potwierdzenie na Twój e-mail.
            </p>
            <Link to="/">
              <Button className="mt-8 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-6" data-testid="back-home-button">
                <ArrowLeft className="h-4 w-4 mr-2" /> Wróć do sklepu
              </Button>
            </Link>
          </>
        )}
        {(state === "failed" || state === "expired") && (
          <>
            <div className="h-20 w-20 rounded-full bg-red-100 flex items-center justify-center mx-auto">
              <XCircle className="h-12 w-12 text-red-600" />
            </div>
            <h1 className="font-heading text-3xl font-extrabold mt-6 text-stone-900">
              Coś poszło nie tak
            </h1>
            <p className="text-stone-600 mt-3">Nie udało się potwierdzić płatności. Spróbuj ponownie.</p>
            <Link to="/">
              <Button className="mt-8 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-6">
                <ArrowLeft className="h-4 w-4 mr-2" /> Wróć do sklepu
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
