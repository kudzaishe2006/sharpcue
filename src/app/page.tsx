import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 sm:px-10 lg:px-16">
      <header className="flex items-center justify-between border-b border-border pb-6">
        <Link aria-label="SharpCue home" className="flex items-center gap-3" href="/">
          <span className="grid size-10 place-items-center rounded-2xl bg-foreground text-sm font-bold text-background">
            SC
          </span>
          <span className="text-lg font-semibold tracking-tight">SharpCue</span>
        </Link>
        <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted">
          Project foundation
        </span>
      </header>

      <section className="grid flex-1 content-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            Built for the next visit
          </p>
          <h1 className="max-w-xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl">
            Keep good clients coming back.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
            Digital loyalty passes and thoughtful reminders for the shops people
            come back to.
          </p>
        </div>

        <aside className="rounded-[2rem] border border-border bg-surface p-6 shadow-[0_24px_80px_-56px_rgba(25,27,24,0.35)] sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-muted">SharpCue workspace</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                The foundation is ready.
              </h2>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-xl" aria-hidden="true">
              ↗
            </span>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            The next milestone connects shops and staff to a secure workspace.
          </p>
          <div className="mt-7 border-t border-border pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Coming into focus
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="grid size-5 place-items-center rounded-full bg-accent text-[11px] font-bold">1</span>
                Shop setup and permissions
              </li>
              <li className="flex items-center gap-3">
                <span className="grid size-5 place-items-center rounded-full border border-border text-[11px] font-semibold text-muted">2</span>
                A loyalty card clients can save
              </li>
              <li className="flex items-center gap-3">
                <span className="grid size-5 place-items-center rounded-full border border-border text-[11px] font-semibold text-muted">3</span>
                Quick check-ins at the counter
              </li>
            </ul>
          </div>
        </aside>
      </section>

      <footer className="flex flex-col gap-2 border-t border-border py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Client retention for independent service businesses.</p>
        <p>Harare · Built to work on the phones your team already uses.</p>
      </footer>
    </main>
  );
}
