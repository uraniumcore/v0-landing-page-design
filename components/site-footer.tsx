import { Sparkles } from 'lucide-react'

const groups = [
  {
    title: 'Product',
    links: ['How it Works', 'Examples', 'For Who', 'FAQ'],
  },
  {
    title: 'Build',
    links: ['Websites', 'Mobile Apps', 'AI Assistants', 'Telegram Bots'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Contact', 'Careers'],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="size-5" />
              </span>
              <span className="text-[15px] font-semibold leading-tight tracking-tight text-foreground">
                AlemPlus
                <span className="block text-[11px] font-medium text-muted-foreground">
                  Vibe Coding Studio
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              Where ideas become applications.
            </p>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-sm font-semibold text-foreground">
                {g.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} AlemPlus Vibe Coding Studio.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
