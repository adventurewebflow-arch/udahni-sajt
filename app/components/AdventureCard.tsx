import Link from "next/link";
import Image from "next/image";
import type { Adventure } from "../data/adventures";

interface AdventureCardProps {
  adventure: Adventure;
}

export default function AdventureCard({ adventure }: AdventureCardProps) {
  return (
    <Link href={`/ture/${adventure.slug}`}>
      <div className="group relative overflow-hidden rounded-2xl bg-slate-800 shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl cursor-pointer">
        {/* Image */}
        <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900">
          <Image
            src={adventure.image}
            alt={adventure.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors mb-4">
            {adventure.title}
          </h3>

          {/* Details Grid */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-slate-300">
              <svg
                className="h-4 w-4 text-emerald-500 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{adventure.date}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <svg
                className="h-4 w-4 text-emerald-500 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{adventure.duration}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <svg
                className="h-4 w-4 text-emerald-500 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <span>{adventure.difficulty}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
