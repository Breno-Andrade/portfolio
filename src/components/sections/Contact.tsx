import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { whatsappLink } from "@/lib/contact";

/** Duas rotas de contato: quem precisa de um serviço pontual e quem busca alguém para o time. */
const ROUTES = [
  {
    tag: "Rota 01",
    title: "Projeto pontual",
    text: "Um sistema sob medida, uma integração (WhatsApp, pagamentos, IA) ou uma consultoria para destravar um problema específico — do levantamento ao produto no ar.",
    cta: "Orçar projeto",
    message: "Olá, Breno! Vi seu portfólio e tenho um projeto para orçar: ",
  },
  {
    tag: "Rota 02",
    title: "Atuação contínua",
    text: "Uma vaga ou alocação de longo prazo para reforçar o time como engenheiro full stack, 100% remoto.",
    cta: "Falar sobre a vaga",
    message: "Olá, Breno! Vi seu portfólio e gostaria de conversar sobre uma oportunidade para o nosso time.",
  },
];

export function Contact() {
  const linkedin = profile.socials.find((s) => s.label === "LinkedIn");

  return (
    <Section id="contato" number="IV." title="Sinalizar" kicker="Contato">
      <p className="max-w-2xl text-lg leading-relaxed text-muted">
        Seja para um projeto pontual ou para somar ao seu time, vamos conversar. Respondo mais rápido pelo
        WhatsApp.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
        {ROUTES.map((route) => {
          const href = whatsappLink(route.message);
          return (
            <div key={route.title} className="chart-corners flex flex-col border border-border bg-surface/50 p-6 sm:p-8">
              <span className="label-mono text-accent">{route.tag}</span>
              <h3 className="mt-2 font-display text-3xl font-semibold">{route.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{route.text}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="label-mono border border-sunset bg-sunset px-5 py-3 text-accent-foreground transition-colors hover:border-foreground hover:bg-foreground"
                  >
                    {route.cta} no WhatsApp →
                  </a>
                )}
                {route.tag === "Rota 02" && linkedin && (
                  <a
                    href={linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                    className="label-mono border-b border-accent-soft pb-0.5 text-foreground transition-colors hover:border-sunset hover:text-sunset"
                  >
                    Ver LinkedIn ↗
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="label-mono mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-muted">
        {profile.phone && (
          <span>
            WhatsApp · <span className="text-foreground">{profile.phone}</span>
          </span>
        )}
        {profile.socials.map((social) => (
          <a key={social.href} href={social.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-sunset">
            {social.label} ↗
          </a>
        ))}
      </div>
    </Section>
  );
}
