import { Link } from "react-router-dom";
import { LOGO_URL } from "@/lib/brand";

const SECTIONS = [
  {
    h: "1. Administrator danych",
    p: "Administratorem danych osobowych jest sklep internetowy Psia Piłka. Kontakt w sprawach dotyczących ochrony danych osobowych jest możliwy poprzez formularz kontaktowy dostępny na stronie.",
  },
  {
    h: "2. Zakres zbieranych danych",
    p: "Podczas realizacji zamówienia zbieramy następujące dane: imię, nazwisko, adres dostawy, adres e-mail, numer telefonu oraz informacje niezbędne do przeprowadzenia płatności. Dane płatnicze przetwarzane są bezpośrednio przez operatora płatności (Stripe) – nie są przechowywane na naszych serwerach.",
  },
  {
    h: "3. Cel przetwarzania",
    p: "Dane osobowe wykorzystywane są wyłącznie w celu: realizacji i dostawy zamówienia, wystawienia dokumentów księgowych, kontaktu w sprawie zamówienia oraz – za zgodą – informowania o promocjach.",
  },
  {
    h: "4. Podstawa prawna",
    p: "Przetwarzanie danych odbywa się na podstawie art. 6 ust. 1 lit. b RODO (wykonanie umowy), lit. c (obowiązek prawny – księgowość) oraz lit. a (zgoda na marketing, jeśli została wyrażona).",
  },
  {
    h: "5. Okres przechowywania",
    p: "Dane związane z realizacją zamówień przechowujemy przez okres 5 lat (wymóg księgowy). Dane marketingowe usuwamy niezwłocznie po wycofaniu zgody.",
  },
  {
    h: "6. Prawa użytkownika",
    p: 'Każdy użytkownik ma prawo do: dostępu do swoich danych, ich sprostowania, usunięcia („prawo do bycia zapomnianym"), ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu wobec przetwarzania.',
  },
  {
    h: "7. Pliki cookies",
    p: "Strona wykorzystuje pliki cookies techniczne (niezbędne do prawidłowego działania koszyka) oraz analityczne (za zgodą użytkownika). Cookies można wyłączyć w ustawieniach przeglądarki.",
  },
  {
    h: "8. Podmioty trzecie",
    p: "Twoje dane mogą zostać przekazane podmiotom współpracującym: firmie kurierskiej (dostawa), operatorowi płatności Stripe (płatność), biuru rachunkowemu (dokumentacja księgowa). Wszyscy partnerzy przestrzegają wymogów RODO.",
  },
  {
    h: "9. Kontakt",
    p: "W sprawach dotyczących ochrony danych osobowych skontaktuj się z nami poprzez formularz na stronie sklepu.",
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-stone-100 bg-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" data-testid="back-to-home">
            <img src={LOGO_URL} alt="Logo" className="h-10 w-10 object-contain" />
            <span className="font-heading font-extrabold text-stone-900">
              Psia<span className="text-orange-600">Piłka</span>
            </span>
          </Link>
          <Link to="/" className="text-sm font-semibold text-orange-600 hover:text-orange-700">
            ← Wróć do sklepu
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <span className="text-xs font-extrabold tracking-[0.25em] uppercase text-orange-600">
          Dokument prawny
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-black text-stone-900 mt-3">
          Polityka prywatności
        </h1>
        <p className="text-stone-500 mt-4">Ostatnia aktualizacja: {new Date().toLocaleDateString("pl-PL")}</p>

        <div className="mt-12 space-y-8">
          {SECTIONS.map((s, i) => (
            <section key={i}>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-stone-900">{s.h}</h2>
              <p className="text-stone-600 leading-relaxed mt-3">{s.p}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
