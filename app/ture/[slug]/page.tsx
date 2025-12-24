import Image from "next/image";
import { notFound } from "next/navigation";
import { adventures } from "../../data/adventures";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function AdventureDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const adventure = adventures.find((a) => a.slug === slug);

  if (!adventure) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        <div className="absolute inset-0">
          <Image
            src={adventure.image}
            alt={adventure.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        </div>
        <div className="relative h-full flex items-end">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {adventure.title}
            </h1>
            <p className="mt-2 text-lg text-slate-300">{adventure.location}</p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Key Info */}
              <div className="rounded-2xl bg-slate-800/50 p-6 backdrop-blur-sm">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Datum</div>
                    <div className="text-lg font-semibold text-white">
                      {adventure.date}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Trajanje</div>
                    <div className="text-lg font-semibold text-white">
                      {adventure.duration}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Težina</div>
                    <div className="text-lg font-semibold text-white">
                      {adventure.difficulty}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">O turi</h2>
                <p className="text-slate-300 leading-relaxed">
                  {adventure.description}
                </p>
              </div>

              {/* Highlights */}
              {adventure.highlights && adventure.highlights.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Glavne atrakcije
                  </h2>
                  <ul className="space-y-2">
                    {adventure.highlights.map((highlight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-slate-300"
                      >
                        <svg
                          className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Plan ture */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-6">
                  Plan ture
                </h2>
                <div className="space-y-3">
                  {adventure.itinerary.map((day, index) => (
                    <details
                      key={index}
                      className="group rounded-xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 overflow-hidden transition-all duration-200 hover:border-slate-600/50"
                    >
                      <summary className="flex items-center justify-between p-5 cursor-pointer list-none text-white font-semibold hover:text-emerald-400 transition-colors">
                        <div className="flex items-center gap-3">
                          <span className="text-emerald-400 font-bold">
                            {day.day}
                          </span>
                          <span>{day.title}</span>
                        </div>
                        <svg
                          className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform duration-200"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </summary>
                      <div className="px-5 pb-5 pt-2 border-t border-slate-700/50">
                        <ul className="space-y-2 mt-3">
                          {day.items.map((item, itemIndex) => (
                            <li
                              key={itemIndex}
                              className="flex items-start gap-3 text-slate-300"
                            >
                              <svg
                                className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  ))}
                </div>
              </div>

              {/* Included */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">
                  Šta je uključeno
                </h2>
                <ul className="space-y-2">
                  {adventure.included.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-slate-300"
                    >
                      <svg
                        className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Price Card */}
                <div className="rounded-2xl bg-slate-800/50 p-6 backdrop-blur-sm border border-slate-700">
                  <div className="mb-4">
                    <div className="text-sm text-slate-400 mb-2">Cijena</div>
                    <div className="text-3xl font-bold text-emerald-400">
                      {adventure.priceKM
                        ? `${adventure.priceKM} KM`
                        : "Na upit"}
                    </div>
                  </div>
                  <button className="w-full rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-all duration-200 hover:bg-emerald-500 hover:brightness-110 hover:shadow-md hover:shadow-emerald-500/30 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800">
                    Rezerviši
                  </button>
                </div>

                {/* Details Card */}
                <div className="rounded-2xl bg-slate-800/50 p-6 backdrop-blur-sm border border-slate-700 space-y-4">
                  <div>
                    <div className="text-sm text-slate-400 mb-1">
                      Smještaj
                    </div>
                    <div className="text-white font-medium">
                      {adventure.accommodation}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">
                      Transport iz Sarajeva
                    </div>
                    <div className="text-white font-medium">
                      {adventure.transportSarajevo.included
                        ? `Uključen${
                            adventure.transportSarajevo.note
                              ? ` (${adventure.transportSarajevo.note})`
                              : ""
                          }`
                        : "Nije uključen"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

