import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-zinc-500 sm:flex-row">
        <p>
          &copy; 2026 {portfolioData.name}. Built with Next.js &amp; Tailwind
          CSS.
        </p>
        <ul className="flex items-center gap-6">
          {portfolioData.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-zinc-200"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
