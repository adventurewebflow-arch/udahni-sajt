export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
              Udahni Avanturu
            </h3>
            <p className="text-slate-400 max-w-md">
              Vaša vrata ka nezaboravnim avanturama u prirodi. Otkrijte lepotu
              Srbije sa nama.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Brzi linkovi
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#ture"
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Ture
                </a>
              </li>
              <li>
                <a
                  href="#o-nama"
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  O nama
                </a>
              </li>
              <li>
                <a
                  href="#kontakt"
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Kontakt
            </h4>
            <ul className="space-y-3 text-slate-400">
              <li>info@udahniavanturu.rs</li>
              <li>+381 60 123 4567</li>
              <li>Beograd, Srbija</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-8">
          <p className="text-center text-sm text-slate-400">
            © {new Date().getFullYear()} Udahni Avanturu. Sva prava zadržana.
          </p>
        </div>
      </div>
    </footer>
  );
}


