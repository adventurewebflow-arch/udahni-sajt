import Image from "next/image";
import { Sora, Montserrat } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdventureCard from "./components/AdventureCard";
import GallerySection from "./components/GallerySection";
import { adventures } from "./data/adventures";
import { benefits } from "./data/mockData";

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
});

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen w-full">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero.jpg"
            alt="Outdoor adventure hero image"
            fill
            className="object-cover"
            priority
          />
          {/* Black gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/10" />
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className={`${montserrat.className} mb-3 text-sm uppercase tracking-widest text-white/60 sm:text-base`}>
                OUTDOOR ADVENTURES IN BOSNIA
              </h2>
              <h1 className={`${sora.className} text-5xl font-semibold tracking-tight leading-tight text-white lg:text-6xl`}>
                <span className="block">Otkrij prirodu</span>
                <span className="block mt-2 text-emerald-400">
                  Udahni avanturu
                </span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
                Vodič kroz najlepše planinske staze, šumske puteve i skrivene
                dragulje prirode. Doživite nezaboravne trenutke u srcu Balkana.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button className="rounded-lg bg-emerald-600 px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-emerald-500 hover:brightness-110 hover:shadow-md hover:shadow-emerald-500/30 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black/60">
                  Rezerviši turu
                </button>
                <button className="rounded-lg border-2 border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-white/15 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black/60">
                  Saznaj više
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popularne Ture Section */}
      <section id="ture" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Popularne ture
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Izaberite svoju sledeću avanturu iz naših najtraženijih tura
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {adventures
              .filter((a) => a.category === "popular")
              .map((adventure) => (
                <AdventureCard key={adventure.id} adventure={adventure} />
              ))}
          </div>
        </div>
      </section>

      {/* Premium Ture Section */}
      <section className="py-24 sm:py-32 bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Premium ture
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Ekskluzivne ture sa kompletnim paketom usluga
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {adventures
              .filter((a) => a.category === "premium")
              .slice(0, 3)
              .map((adventure) => (
                <AdventureCard key={adventure.id} adventure={adventure} />
              ))}
          </div>
        </div>
      </section>

      {/* Family Ture Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Porodične ture
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Sigurne i zabavne ture pogodne za sve uzraste
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {adventures
              .filter((a) => a.category === "family")
              .slice(0, 3)
              .map((adventure) => (
                <AdventureCard key={adventure.id} adventure={adventure} />
              ))}
          </div>
        </div>
      </section>

      {/* Galerija Section */}
      <GallerySection />

      {/* Zašto s nama Section */}
      <section id="o-nama" className="py-24 sm:py-32 bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Zašto s nama
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Ono što nas čini vašim idealnim partnerom za avanture
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl bg-slate-800/50 p-8 backdrop-blur-sm transition-all hover:bg-slate-800 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-emerald-600/20">
                  {benefit.icon === "shield" && (
                    <svg
                      className="h-8 w-8 text-emerald-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  )}
                  {benefit.icon === "star" && (
                    <svg
                      className="h-8 w-8 text-emerald-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                      />
                    </svg>
                  )}
                  {benefit.icon === "heart" && (
                    <svg
                      className="h-8 w-8 text-emerald-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section id="kontakt" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-slate-800 to-slate-900 p-12 text-center shadow-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Spremni za avanturu?
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Kontaktirajte nas danas i rezervišite svoje mesto
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <button className="rounded-lg bg-emerald-600 px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-emerald-500 hover:brightness-110 hover:shadow-md hover:shadow-emerald-500/30 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
                Rezerviši sada
              </button>
              <button className="rounded-lg border-2 border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-white/15 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900">
                Kontaktiraj nas
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
