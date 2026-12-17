import { portfolioData } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.22),transparent)]"
      />
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-36">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 text-xs font-medium text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {portfolioData.availability}
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            {portfolioData.name}
          </h1>
          <p className="mt-3 text-xl font-medium text-indigo-400 sm:text-2xl">
            {portfolioData.role}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {portfolioData.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-400"
            >
              View Projects
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900/60 px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900 hover:text-white"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
