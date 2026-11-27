import { CompassRose } from "@/components/ui/CompassRose";
import { profile } from "@/data/profile";

const navItems = [
  { href: "#sobre", label: "Sobre" },
  { href: "#experiencia", label: "Diário de bordo" },
  { href: "#projetos", label: "Expedições" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-[calc(var(--header-h)-1px)] max-w-5xl items-center justify-between px-6">
        <a href="#" className="label-mono flex items-center gap-2.5 text-foreground">
          <CompassRose className="size-5 text-accent" />
          {profile.name}
        </a>
        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="label-mono flex gap-6 text-muted">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-sunset">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
