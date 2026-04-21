export const Footer = () => {
  return (
    <footer className="bg-white border-t border-stone-100 py-10" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-orange-600 flex items-center justify-center">
            <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 6c0-1.5-1-3-2-3S4 4.5 4 6c0 1.2.8 2 2 2" />
              <path d="M16 6c0-1.5 1-3 2-3s2 1.5 2 3c0 1.2-.8 2-2 2" />
              <path d="M6 8c-1 2-1 4-1 6 0 3 2 6 7 6s7-3 7-6c0-2 0-4-1-6" />
            </svg>
          </div>
          <span className="font-heading font-extrabold text-stone-900">
            Psia<span className="text-orange-600">Piłka</span>
          </span>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-stone-500">
          <a href="#polityka" className="hover:text-orange-600 transition-colors" data-testid="footer-privacy">
            Polityka prywatności
          </a>
          <a href="#regulamin" className="hover:text-orange-600 transition-colors" data-testid="footer-terms">
            Regulamin
          </a>
          <a href="#kontakt" className="hover:text-orange-600 transition-colors" data-testid="footer-contact">
            Kontakt
          </a>
        </nav>

        <div className="text-xs text-stone-400">
          © {new Date().getFullYear()} Psia Piłka. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
