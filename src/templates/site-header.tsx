/* The top of a site, for the blog post and the gallery. */
import { Logo } from "./logo"

const LINKS = ["Work", "Blog", "Photos", "About"]

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-5 md:px-7">
      <a href="#" className="rounded-md">
        <Logo app="cuellar.fr" />
      </a>
      <nav aria-label="Main">
        <ul className="flex gap-5 text-sm">
          {LINKS.map((link) => (
            <li key={link}>
              <a
                href="#"
                aria-current={link === current ? "page" : undefined}
                className="underline-offset-6 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-marker aria-[current=page]:decoration-2"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
