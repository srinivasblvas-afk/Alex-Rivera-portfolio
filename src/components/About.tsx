import { portfolioData } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
              About Me
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Crafting thoughtful software from concept to production.
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {portfolioData.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-zinc-400 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            <dl className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              {portfolioData.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
                >
                  <dt className="text-xs font-medium text-zinc-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
