import { Link } from "react-router-dom";
import { LOGO_URL } from "@/lib/brand";

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-stone-100 py-10" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <img src={LOGO_URL} alt="Psia Piłka logo" className="h-10 w-10 object-contain" data-testid="footer-logo" />
          <span className="font-heading font-extrabold text-stone-900">
            Psia<span className="text-orange-600">Piłka</span>
          </span>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-stone-500">
          <Link to="/polityka-prywatnosci" className="hover:text-orange-600 transition-colors" data-testid="footer-privacy">
            Polityka prywatności
          </Link>
          <Link to="/regulamin" className="hover:text-orange-600 transition-colors" data-testid="footer-terms">
            Regulamin
          </Link>
        </nav>

        <div className="text-xs text-stone-400">
          © {new Date().getFullYear()} Psia Piłka. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
