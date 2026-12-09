import Image from "next/image";
import { localSite, siteCategories } from "../data/sites";
import ThemeToggle from "./theme-toggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-background px-5 text-foreground sm:px-0">
      <div className="mx-auto min-h-screen w-full max-w-250 border-x border-border bg-surface">
        <header className="flex items-start justify-between gap-5 border-b border-border px-5 py-8 sm:px-7 sm:py-10">
          <div>
            <h1 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Toolfolio<span className="text-accent">.</span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-7 text-muted">
              My everyday tools for making, learning, and getting things done.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <section
          aria-label="Local app"
          className="border-b border-border px-5 py-4 sm:px-7"
        >
          <a
            href={localSite.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full max-w-62.5 items-center gap-3 border border-accent/25 bg-accent/5 px-3 py-2.5 transition-colors hover:bg-accent/10"
          >
            <Image
              src={getFaviconUrl(localSite.url)}
              alt=""
              width={20}
              height={20}
              unoptimized
              className="size-5 shrink-0 object-contain"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">
                {localSite.name}
              </span>
              <span className="block truncate text-xs text-muted">
                localhost:3000
              </span>
            </span>
            <ArrowUpRight className="size-3.5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </section>

        <section aria-labelledby="collections-heading">
          <h2
            id="collections-heading"
            className="border-b border-border px-5 py-3 text-sm font-medium sm:px-7"
          >
            My collections
          </h2>

          <div className="grid grid-cols-1 gap-px border-b border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {siteCategories.map((category, index) => (
              <section
                key={category.name}
                aria-labelledby={`category-${index}`}
                className={`bg-surface px-4 py-4 sm:px-5 sm:py-5 ${
                  category.name === "Components & UI" ||
                  category.name === "Inspiration"
                    ? "lg:row-span-2"
                    : ""
                }`}
              >
                <h3
                  id={`category-${index}`}
                  className="mb-3 text-sm font-medium"
                >
                  {category.name}
                </h3>

                <ul>
                  {category.sites.map((site) => (
                    <li key={site.name}>
                      <a
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2.5 py-2 text-sm transition-colors hover:text-accent"
                      >
                        <Image
                          src={getFaviconUrl(site.url)}
                          alt=""
                          width={18}
                          height={18}
                          unoptimized
                          className="size-4.5 shrink-0 object-contain"
                        />
                        <span className="min-w-0 flex-1 truncate">
                          {site.name}
                        </span>
                        <ArrowUpRight className="size-3 shrink-0 text-muted opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <footer className="flex items-center justify-between gap-4 px-5 py-5 text-xs text-muted sm:px-7">
          <span>Toolfolio</span>
          <a
            href="https://takshpatel.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            Created by Taksh Patel
            <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </footer>
      </div>
    </main>
  );
}

function getFaviconUrl(url: string) {
  const parsedUrl = new URL(url);

  if (parsedUrl.hostname === "localhost") {
    return new URL("/favicon.ico", parsedUrl.origin).toString();
  }

  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(parsedUrl.hostname)}&sz=64`;
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 16 16"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4.5 11.5 11 5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 5h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
