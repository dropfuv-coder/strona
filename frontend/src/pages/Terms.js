import { Link } from "react-router-dom";
import { LOGO_URL } from "@/lib/brand";

const SECTIONS = [
  { h: "§1. Postanowienia ogólne", p: "Niniejszy Regulamin określa zasady korzystania ze sklepu internetowego Psia Piłka, składania zamówień, dostawy, płatności oraz postępowania reklamacyjnego." },
  { h: "§2. Sprzedawca", p: "Sprzedawcą jest sklep internetowy Psia Piłka, prowadzący sprzedaż elektrycznych zabawek interaktywnych dla psów i kotów na terenie Rzeczypospolitej Polskiej." },
  { h: "§3. Zamówienia", p: "Zamówienia przyjmowane są 24/7 poprzez formularz na stronie sklepu. Złożenie zamówienia stanowi zawarcie umowy kupna-sprzedaży po otrzymaniu przez Kupującego potwierdzenia na adres e-mail." },
  { h: "§4. Ceny i płatności", p: "Ceny produktów wyrażone są w złotych polskich (PLN) i zawierają podatek VAT. Obsługujemy płatności kartą (Visa, Mastercard) oraz szybkie płatności BLIK i Przelewy24 obsługiwane przez operatora Stripe." },
  { h: "§5. Dostawa", p: "Zamówienia realizujemy w ciągu 1-3 dni roboczych. Wysyłka na terenie Polski zajmuje 2-5 dni roboczych (kurier DPD/InPost). Koszty dostawy są widoczne przed finalizacją zamówienia." },
  { h: "§6. Prawo odstąpienia od umowy", p: "Zgodnie z ustawą o prawach konsumenta, Kupujący będący konsumentem ma prawo odstąpić od umowy w terminie 14 dni bez podania przyczyny. W tym celu należy skontaktować się ze sklepem. Zwracany produkt musi być kompletny i nieużywany." },
  { h: "§7. Reklamacje", p: "W przypadku wady produktu należy skontaktować się ze sklepem w ciągu 14 dni od otrzymania towaru. Reklamacje rozpatrujemy w terminie 14 dni. W przypadku uzasadnionej reklamacji produkt zostanie wymieniony lub zwrócona zostanie cena zakupu." },
  { h: "§8. Ochrona danych osobowych", p: "Zasady przetwarzania danych osobowych określa Polityka Prywatności. Dane Kupującego są przetwarzane zgodnie z RODO wyłącznie w celach realizacji zamówienia oraz – za zgodą – w celach marketingowych." },
  { h: "§9. Własność intelektualna", p: "Wszystkie treści, zdjęcia, nazwy i znaki graficzne zamieszczone na stronie sklepu są własnością Sprzedawcy lub są używane na podstawie licencji. Kopiowanie bez zgody jest zabronione." },
  { h: "§10. Postanowienia końcowe", p: "W sprawach nieuregulowanych niniejszym Regulaminem zastosowanie mają przepisy Kodeksu cywilnego oraz ustawy o prawach konsumenta. Ewentualne spory rozstrzygane są przez sąd właściwy dla siedziby Sprzedawcy." },
];

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-stone-100 bg-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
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
          Regulamin sklepu
        </h1>
        <p className="text-stone-500 mt-4">Obowiązuje od: {new Date().toLocaleDateString("pl-PL")}</p>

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
