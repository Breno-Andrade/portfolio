/**
 * Esqueleto exibido enquanto a página carrega (Suspense do Next).
 * Hoje a página é estática e chega pronta, então isto só aparece em conexões
 * muito lentas ou se, no futuro, a página passar a buscar dados no servidor.
 * Imita o cabeçalho e o hero para a troca para o conteúdo real não "pular".
 */
export default function Loading() {
  return (
    <div role="status" aria-label="Carregando" className="flex-1">
      {/* cabeçalho */}
      <div className="fixed inset-x-0 top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-[calc(var(--header-h)-1px)] max-w-5xl items-center justify-between px-6">
          <div className="skeleton h-4 w-40" />
          <div className="hidden gap-6 md:flex">
            {[88, 120, 96, 72].map((w) => (
              <div key={w} className="skeleton h-3" style={{ width: w }} />
            ))}
          </div>
        </div>
      </div>

      {/* hero */}
      <main className="mx-auto w-full max-w-5xl px-6">
        <section className="snap-section">
          <div className="grid w-full items-center gap-16 md:grid-cols-[1.25fr_1fr]">
            <div>
              <div className="skeleton mb-6 h-8 w-64" />
              <div className="skeleton h-3 w-56" />
              <div className="skeleton mt-6 h-16 w-full max-w-md sm:h-20" />
              <div className="skeleton mt-6 h-7 w-80 max-w-full" />
              <div className="mt-6 space-y-3">
                <div className="skeleton h-4 w-full max-w-xl" />
                <div className="skeleton h-4 w-11/12 max-w-xl" />
                <div className="skeleton h-4 w-2/3 max-w-xl" />
              </div>
              <div className="mt-10 flex gap-4">
                <div className="skeleton h-12 w-56" />
                <div className="skeleton h-12 w-40" />
              </div>
            </div>

            <div className="mx-auto w-full max-w-sm md:mx-0 md:justify-self-end">
              <div className="border border-accent-soft bg-surface p-2.5">
                <div className="skeleton aspect-[3/4]" />
              </div>
              <div className="skeleton mt-3 h-3 w-40" />
            </div>
          </div>
        </section>
      </main>
      <span className="sr-only">Carregando o portfólio…</span>
    </div>
  );
}
