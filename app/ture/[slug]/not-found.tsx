import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Tura nije pronađena
          </h1>
          <p className="text-slate-400 mb-8">
            Tura koju tražite ne postoji ili je uklonjena.
          </p>
          <Link
            href="/"
            className="inline-block rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-all duration-200 hover:bg-emerald-500 hover:brightness-110 hover:shadow-md hover:shadow-emerald-500/30 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Nazad na početnu
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}


