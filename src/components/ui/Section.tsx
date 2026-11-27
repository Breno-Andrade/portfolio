type SectionProps = {
  id: string;
  /** Numeral romano exibido antes do título, ex.: "II." */
  number: string;
  title: string;
  /** Rótulo literal da seção (ex.: "Experiência"), para quem não entra no tema. */
  kicker?: string;
  /**
   * A seção fica com a altura exata da tela (md+) e o filho recebe o espaço
   * restante (flex-1). Usado pelas Expedições para o carrossel caber na tela.
   */
  scrollable?: boolean;
  children: React.ReactNode;
};

/** Seção de tela cheia com scroll snap; o conteúdo entra/sai com fade (ver .snap-reveal). */
export function Section({ id, number, title, kicker, scrollable, children }: SectionProps) {
  return (
    <section id={id} className={`snap-section ${scrollable ? "md:h-svh" : ""}`}>
      <div className={`snap-reveal w-full ${scrollable ? "md:flex md:h-full md:flex-col" : ""}`}>
        <div className="mb-8 flex shrink-0 items-baseline gap-5 md:mb-10">
          <span className="label-mono text-sunset">{number}</span>
          <div>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">{title}</h2>
            {kicker && <p className="label-mono mt-2 text-muted">{kicker}</p>}
          </div>
          <span className="scale-rule hidden flex-1 self-center sm:block" />
        </div>
        {scrollable ? <div className="md:min-h-0 md:flex-1">{children}</div> : children}
      </div>
    </section>
  );
}
