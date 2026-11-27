import { CompassRose } from "@/components/ui/CompassRose";
import { Portrait } from "@/components/ui/Portrait";
import { profile } from "@/data/profile";
import { whatsappLink } from "@/lib/contact";

export function Hero() {
  const [firstName, ...rest] = profile.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section className="snap-section">
      <div className="snap-reveal grid w-full items-center gap-16 md:grid-cols-[1.25fr_1fr]">
      <div>
        {profile.available && (
          <p className="label-mono mb-6 inline-flex items-center gap-2.5 border border-accent-soft bg-surface/60 px-3 py-1.5 text-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sunset opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-sunset" />
            </span>
            Disponível para projetos e vagas
          </p>
        )}
        <p className="label-mono text-accent">
          Porto de origem — {profile.location}
          {profile.workMode && <span className="text-muted"> · {profile.workMode}</span>}
        </p>
        <h1 className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:whitespace-nowrap sm:text-6xl lg:text-7xl">
          {firstName}
          {lastName && (
            <>
              {" "}
              <em className="bg-gradient-to-r from-accent to-sunset bg-clip-text pr-[0.08em] font-medium text-transparent">{lastName}</em>
            </>
          )}
        </h1>
        <p className="mt-6 font-display text-2xl font-medium italic text-muted sm:text-3xl">{profile.role}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.summary}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={whatsappLink() ?? "#contato"}
            target={whatsappLink() ? "_blank" : undefined}
            rel="noreferrer"
            className="label-mono border border-sunset bg-sunset px-6 py-3.5 text-accent-foreground transition-colors hover:border-foreground hover:bg-foreground"
          >
            Chamar no WhatsApp →
          </a>
          {profile.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              className="label-mono border border-accent px-6 py-3.5 text-foreground transition-colors hover:bg-accent-soft"
            >
              Baixar currículo
            </a>
          ) : (
            <a
              href="#experiencia"
              className="label-mono border border-accent px-6 py-3.5 text-foreground transition-colors hover:bg-accent-soft"
            >
              Diário de bordo
            </a>
          )}
        </div>
      </div>

      {profile.photo && (
        <figure className="relative mx-auto w-full max-w-sm md:mx-0 md:justify-self-end">
          {/* rosa dos ventos atrás do retrato */}
          <CompassRose className="rose-spin pointer-events-none absolute -right-24 -top-24 -z-0 size-[22rem] text-accent opacity-40 sm:-right-28 sm:-top-28 sm:size-[26rem]" />

          <div className="chart-corners relative border border-accent-soft bg-surface p-2.5">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Portrait src={profile.photo} alt={`Retrato de ${profile.name}`} />
              {/* leve banho de azul-marinho para integrar a foto à paleta */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent mix-blend-multiply" />
            </div>
          </div>

          <figcaption className="label-mono relative mt-3 flex justify-between text-muted">
            <span>Fig. 1 — {profile.name}</span>
            <span className="text-accent">N ↑</span>
          </figcaption>
        </figure>
      )}
      </div>
    </section>
  );
}
